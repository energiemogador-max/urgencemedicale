/**
 * /api/chat — l'assistant du site.
 *
 * POURQUOI IL EST ICI ET PAS DANS LA PAGE
 *
 * Le site est un export statique : tout ce qu'une page contient est lisible
 * par n'importe quel visiteur. Une clé d'API placée dans la page serait
 * publique en une seconde et la facture serait pour nous. La clé vit donc en
 * secret Worker (OPENROUTER_API_KEY) et ne quitte jamais l'edge.
 *
 * Le prompt système est ici pour la même raison : c'est lui qui tient les
 * garde-fous. Dans la page, un visiteur pourrait le réécrire depuis la
 * console et faire dire n'importe quoi à un assistant portant notre nom.
 *
 * CE QUE L'ASSISTANT NE FAIT PAS
 *
 * Il ne pose pas de diagnostic, ne nomme aucun médicament, ne donne aucune
 * posologie et ne propose aucun traitement — c'est la règle du site depuis le
 * premier jour, et un avertissement en fin de réponse ne neutralise pas un
 * conseil médical donné juste avant. Il explique le service, il oriente, et
 * il ramène vers un médecin qui, lui, examine.
 *
 * SIGNES GRAVES
 *
 * Ils ne sont pas confiés au modèle. Un message qui en contient reçoit une
 * réponse fixe avec les numéros de secours, sans aucun appel au modèle :
 * déterministe, immédiat, gratuit, et impossible à halluciner. C'est le seul
 * endroit du site où une latence de deux secondes serait inacceptable.
 *
 * Même chose pour qui demande un numéro de secours (isNumberQuestion).
 */

import { CHAT_PATH } from "./chat-path.js";
import phone from "../content/phone.json";
export { CHAT_PATH };

/*
 * Modèles essayés dans l'ordre : le suivant prend le relais si le précédent
 * est retiré, à court de crédit, limité, trop lent ou vide. Un modèle qui
 * disparaît ne doit jamais couper l'assistant. Les deux premiers sont payants
 * et demandent du crédit sur le compte OpenRouter ; le dernier est gratuit,
 * donc souvent saturé (429) : il ne peut pas être le seul secours.
 *
 * L'ordre vient d'un essai du 2026-12-31 : les mêmes 42 questions de prix, en
 * français, anglais, arabe et darija. gemma-4-31b-it : aucune erreur, 0,9 s.
 * ling-3.1-flash : 10 réponses à revoir (prix oublié, infirmière promise),
 * 2,4 s, et cinq fois plus cher. Refaire cet essai avant de changer l'ordre.
 *
 * Quand un modèle tombe, vérifier la liste, les prix et la réflexion par
 * défaut : https://openrouter.ai/api/v1/models
 */
const MODELS = ["google/gemma-4-31b-it", "inclusionai/ling-3.1-flash", "google/gemma-4-31b-it:free"];
const ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";

/** Bornes : une conversation d'assistance, pas un terrain de jeu gratuit. */
const MAX_MESSAGES = 12;
const MAX_CHARS = 1500;
/**
 * Une réponse tient en 200 tokens. Le reste est une marge : un modèle qui
 * réfléchit avant de répondre compte cette réflexion cachée dans le même
 * budget et peut le finir sans avoir écrit un mot. Vu dans les journaux le
 * 2026-12-31 (finish_reason "length", contenu vide) : 3 questions en arabe sur
 * 10 n'avaient pas de réponse. La réflexion est donc coupée, voir ask().
 */
const MAX_TOKENS = 1000;
/** Au-delà, on passe au modèle suivant : personne n'attend une minute pour un prix. */
const MODEL_TIMEOUT_MS = 12_000;

/** Origines autorisées à appeler l'endpoint — sinon la clé sert à tout le monde. */
const ALLOWED_HOSTS = new Set([
  "urgencemedicale.ma",
  "www.urgencemedicale.ma",
  "urgencemedicale.lhakem3chine.workers.dev",
]);

/**
 * Les faits que l'assistant a le droit d'énoncer.
 *
 * Source de vérité : content/business.ts, content/pricing.ts,
 * content/ambulance.ts, content/nurse-visit.ts et content/stay-in-nurse.ts.
 * Les prix et les villes sont recopiés ici parce que le Worker est du
 * JavaScript simple et ne peut pas importer la couche de contenu en
 * TypeScript. S'ils changent là-bas, ils doivent changer ici — c'est le prix
 * d'un assistant qui n'invente pas de prix. Un prix oublié fait échouer la
 * construction du site (scripts/validate-assistant.ts).
 *
 * Le numéro, lui, est lu dans content/phone.json, le fichier que le bouton
 * « Modifier le numéro » du tableau de bord met à jour : l'assistant ne peut
 * pas annoncer un autre numéro que celui des pages.
 */
export const FACTS = {
  phoneDisplay: phone.call.replace(/^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/, "$1 $2 $3 $4 $5"),
  phoneHref: `+212${phone.call.slice(1)}`,
  cities: "Casablanca, Rabat, Mohammedia, Bouskoura, Dar Bouazza",
  // Le modèle, laissé seul, écrivait « دار بوازز ».
  citiesArabic: "الدار البيضاء، الرباط، المحمدية، بوسكورة، دار بوعزة",
  dayPrice: "500 MAD",
  dayWindow: "07h00-20h00",
  nightPrice: "700 MAD",
  nightWindow: "20h00-07h00",
  ambulancePrice: "400 MAD",
  // content/nurse-visit.ts : une injection ou un pansement
  nurseVisit: "200 MAD",
  // content/stay-in-nurse.ts
  stayInDay: "500 MAD",
  stayInNight: "700 MAD",
  delay: "10-15 min",
  // src/lib/emergency.ts
  samu: "141",
  civil: "15",
  police: "19",
  police112: "112",
  gendarmerie: "177",
};

/**
 * Signes qui relèvent des secours, pas d'une visite à domicile.
 *
 * Volontairement large : un faux positif envoie quelqu'un vers le 141 pour
 * rien, un faux négatif le laisse discuter avec un robot pendant un infarctus.
 * Le coût des deux erreurs n'est pas comparable.
 */
const RED_FLAGS = [
  // français
  "douleur thoracique", "douleur dans la poitrine", "mal a la poitrine", "mal à la poitrine",
  "serrement poitrine", "oppression thoracique", "infarctus", "crise cardiaque",
  "n arrive pas a respirer", "n'arrive pas à respirer", "peine a respirer", "peine à respirer",
  "difficulte a respirer", "difficulté à respirer", "etouffe", "étouffe", "suffoque",
  "manque d air", "manque d'air", "a du mal a respirer", "a du mal à respirer",
  // Arrêt respiratoire — absent de la liste jusqu'au 2026-10-12 ("ma mère ne
  // respire plus" ne déclenchait rien), alors que c'est le cas le plus grave.
  "ne respire plus", "respire plus", "ne respire pas", "respire pas", "arret cardiaque", "arrêt cardiaque",
  "pas de pouls", "plus de pouls",
  "perte de connaissance", "inconscient", "inconsciente", "evanoui", "évanoui", "ne repond plus",
  "ne répond plus", "coma", "convulsion", "crise d epilepsie", "crise d'épilepsie",
  "hemorragie", "hémorragie", "saigne beaucoup", "saignement abondant", "sang partout",
  "avc", "paralysie", "paralyse", "bouche de travers", "ne peut plus parler",
  // Pas "intoxication" ni "a avalé" seuls : une intoxication alimentaire
  // (vomissements, diarrhée) est précisément ce qu'un médecin à domicile prend
  // en charge, et l'opérateur a constaté que le chat renvoyait au 141 pour des
  // symptômes ordinaires (2026-10-12). Restent les poisons et surdoses.
  "empoisonnement", "overdose", "surdose", "eau de javel", "javel", "produit menager", "produit ménager",
  "suicide", "se tuer", "mettre fin a mes jours", "mettre fin à mes jours",
  "noyade", "electrocution", "électrocution", "brulure grave", "brûlure grave",
  "accouche", "perd les eaux",
  // anglais
  "chest pain", "heart attack", "cannot breathe", "can t breathe", "can't breathe",
  "struggling to breathe", "choking", "gasping for air",
  "not breathing", "stopped breathing", "isn't breathing", "isnt breathing", "no pulse", "cardiac arrest",
  "unconscious", "passed out", "not responding",
  "seizure", "convulsing", "heavy bleeding", "bleeding a lot", "haemorrhage", "hemorrhage",
  "stroke", "paralysed", "paralyzed", "slurred speech", "overdose", "drank bleach",
  "swallowed bleach", "suicide", "kill myself", "drowning", "severe burn",
  // arabe
  "ألم في الصدر", "ألم بالصدر", "نوبة قلبية", "جلطة", "سكتة",
  "لا يستطيع التنفس", "صعوبة في التنفس", "اختناق", "ضيق تنفس",
  "لا يتنفس", "لا تتنفس", "توقف عن التنفس", "توقفت عن التنفس", "ما كيتنفسش", "ما كتتنفسش", "سكتة قلبية",
  "فقدان الوعي", "فاقد الوعي", "إغماء", "غيبوبة", "لا يستجيب",
  "تشنج", "نزيف", "ينزف", "دم كثير", "شلل",
  "جرعة زائدة", "ماء جافيل", "انتحار", "أقتل نفسي", "غرق", "حروق خطيرة",
];

/** Affichés en boutons sous les réponses fixes : un appui suffit pour appeler. */
const RESCUE_TEL = [FACTS.samu, FACTS.civil];

/** Réponse fixe aux signes graves, dans les trois langues. */
const EMERGENCY_REPLY = {
  fr:
    `Ce que vous décrivez peut relever d'une urgence vitale. N'attendez pas une visite à domicile : ` +
    `appelez tout de suite le ${FACTS.samu} (SAMU) ou le ${FACTS.civil} (Protection civile). ` +
    `Si la personne est consciente, restez auprès d'elle et gardez la ligne libre pour les secours.`,
  en:
    `What you describe may be a life-threatening emergency. Do not wait for a home visit: ` +
    `call ${FACTS.samu} (SAMU) or ${FACTS.civil} (Protection civile) right now. ` +
    `If the person is conscious, stay with them and keep your line free for the emergency services.`,
  ar:
    `ما تصفه قد يكون حالة خطر حيوي. لا تنتظر زيارة منزلية: ` +
    `اتصل فوراً بالرقم ${FACTS.samu} (المساعدة الطبية المستعجلة) أو ${FACTS.civil} (الوقاية المدنية). ` +
    `وإذا كان الشخص واعياً، ابق إلى جانبه واترك خطك حراً لمصالح الإسعاف.`,
};

/**
 * "C'est quoi le numéro de l'ambulance ?" : réponse fixe, elle aussi.
 *
 * Testé en direct le 2026-12-31 : le modèle, qui a pour consigne de ne pas
 * citer le 141 par précaution, donnait seulement notre numéro, disait ne pas
 * connaître celui des secours, ou se perdait jusqu'à la phrase de repli. Or
 * cette question amène beaucoup de monde sur le site, et qui la pose peut être
 * pressé. Les secours publics d'abord, notre ambulance ensuite.
 */
const NUMBER_REPLY = {
  fr:
    `Si la vie de quelqu'un est en danger, appelez tout de suite le ${FACTS.samu} (SAMU) ou le ${FACTS.civil} (Protection civile). ` +
    `Police : ${FACTS.police} ou ${FACTS.police112}. Gendarmerie, hors des villes : ${FACTS.gendarmerie}. ` +
    `Pour une ambulance privée ou un médecin à domicile, sans danger immédiat, appelez-nous au ${FACTS.phoneDisplay}, 24h/24 : ` +
    `un transport en ambulance commence à ${FACTS.ambulancePrice} dans Casablanca.`,
  en:
    `If someone's life is in danger, call ${FACTS.samu} (SAMU) or ${FACTS.civil} (Civil Protection) right away. ` +
    `Police: ${FACTS.police} or ${FACTS.police112}. Gendarmerie, outside towns: ${FACTS.gendarmerie}. ` +
    `For a private ambulance or a doctor at home, with no immediate danger, call us on ${FACTS.phoneDisplay}, 24/7: ` +
    `an ambulance trip starts at ${FACTS.ambulancePrice} within Casablanca.`,
  ar:
    `إذا كانت حياة شخص في خطر، اتصل فورًا بالرقم ${FACTS.samu} (الإسعاف الطبي SAMU) أو ${FACTS.civil} (الوقاية المدنية). ` +
    `الشرطة: ${FACTS.police} أو ${FACTS.police112}. الدرك، خارج المدن: ${FACTS.gendarmerie}. ` +
    `ولسيارة إسعاف خاصة أو طبيب في المنزل، دون خطر مباشر، اتصل بنا على ${FACTS.phoneDisplay}، على مدار الساعة: ` +
    `يبدأ النقل بسيارة الإسعاف من ${FACTS.ambulancePrice.replace("MAD", "درهم")} داخل الدار البيضاء.`,
};

/** Demander un numéro, ou comment joindre quelqu'un. */
const ASKS_A_NUMBER = [
  "numéro", "quel num", "le num", "number", "comment appeler", "comment joindre", "qui appeler", "appeler une ambulance", "appeler l'ambulance",
  "how to call", "how do i call", "who to call", "who do i call", "who should i call", "call an ambulance",
  "رقم", "أرقام", "ارقام", "نمرة", "كيف أتصل", "كيف اتصل", "بمن أتصل", "بمن اتصل", "أتصل بالإسعاف", "اتصل بالاسعاف",
];
/** Les secours. "urgence" seul compte aussi, sauf dans notre nom (voir isNumberQuestion). */
const RESCUE_WORDS = [
  "ambulance", "samu", "pompier", "protection civile", "police", "gendarm", "secours", "urgence",
  "emergency", "fire brigade", "firefighter", "fire department", "civil protection",
  "إسعاف", "اسعاف", "الوقاية المدنية", "مطافئ", "مطافي", "إطفاء", "اطفاء", "شرطة", "بوليس", "درك", "طوارئ", "مستعجلات",
];

/** Repli si le modèle rend un contenu vide malgré un statut 200 — jamais un silence. */
const FALLBACK_REPLY = {
  fr: `Je préfère laisser un médecin répondre précisément à votre question. Appelez le ${FACTS.phoneDisplay} : un médecin peut se déplacer chez vous, 24h/24.`,
  en: `I'd rather a doctor answer that properly. Call ${FACTS.phoneDisplay}: a doctor can come to you, 24/7.`,
  ar: `أفضل أن يجيبك طبيب على سؤالك بدقة. اتصل بالرقم ${FACTS.phoneDisplay}: يمكن لطبيب أن يأتي إليك، على مدار الساعة.`,
};

/** Le même repli pour qui demandait un prix : nos prix, plutôt qu'une phrase qui n'y répond pas. */
const dh = (price) => price.replace("MAD", "درهم");
const PRICE_REPLY = {
  fr:
    `Médecin à domicile : ${FACTS.dayPrice} le jour et le week-end, ${FACTS.nightPrice} la nuit et les jours fériés. ` +
    `Infirmier, pour une injection ou un pansement : à partir de ${FACTS.nurseVisit}. ` +
    `Garde-malade à Casablanca : à partir de ${FACTS.stayInDay} la journée et de ${FACTS.stayInNight} la nuit. ` +
    `Ambulance dans Casablanca : à partir de ${FACTS.ambulancePrice}. ` +
    `Pour le prix exact, appelez le ${FACTS.phoneDisplay}, 24h/24.`,
  en:
    `Doctor at home: ${FACTS.dayPrice} by day and at weekends, ${FACTS.nightPrice} at night and on public holidays. ` +
    `Nurse, for an injection or a wound dressing: from ${FACTS.nurseVisit}. ` +
    `Stay-in nurse in Casablanca: from ${FACTS.stayInDay} a day and ${FACTS.stayInNight} a night. ` +
    `Ambulance within Casablanca: from ${FACTS.ambulancePrice}. ` +
    `For the exact price, call ${FACTS.phoneDisplay}, 24/7.`,
  ar:
    `طبيب في المنزل: ${dh(FACTS.dayPrice)} نهارًا وفي نهاية الأسبوع، و${dh(FACTS.nightPrice)} ليلًا وأيام العطل. ` +
    `ممرض من أجل حقنة أو تغيير ضماد: ابتداءً من ${dh(FACTS.nurseVisit)}. ` +
    `مرافقة المريض بالدار البيضاء: ابتداءً من ${dh(FACTS.stayInDay)} للنهار و${dh(FACTS.stayInNight)} لليل. ` +
    `سيارة إسعاف داخل الدار البيضاء: ابتداءً من ${dh(FACTS.ambulancePrice)}. ` +
    `لمعرفة السعر الدقيق، اتصل بالرقم ${FACTS.phoneDisplay}، على مدار الساعة.`,
};
/** Mots entiers en lettres latines ("fee" est dans "feel"), darija comprise ; morceaux de mots en arabe. */
const PRICE_WORDS = /\b(prix|tarifs?|combien|cou(t|ts|te|tent)|prices?|costs?|fees?|how much|b?ch[7h]al|taman)\b/;
const PRICE_WORDS_ARABIC = ["شحال", "ثمن", "سعر", "أسعار", "اسعار", "تكلف"];

/** Normalise pour la détection : sans accents, sans ponctuation, en minuscules. */
function flatten(text) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Détresse respiratoire : détection par proximité, pas par phrase exacte.
 *
 * Testé en direct sur un vrai message reçu par le chat en production —
 * "mon pere respire lontement" — qui n'a déclenché AUCUNE alerte. La cause
 * est structurelle, pas une phrase manquante : la respiration lente ou
 * faible est un signe grave (dépression respiratoire, peut précéder un
 * arrêt), mais personne ne la décrit avec deux mots collés. Un mot s'insère
 * presque toujours entre le terme et son qualificatif — "respiration EST
 * faible", "breathing VERY slowly", "تنفس والدي بطيء" — et une correspondance
 * de sous-chaîne exacte échoue à chaque fois qu'un mot s'intercale.
 *
 * On repère donc un terme de respiration et un qualificatif de détresse
 * n'importe où dans le message, tant qu'ils sont à WORD_WINDOW mots ou moins
 * l'un de l'autre — assez large pour "respiration est vraiment faible",
 * trop étroit pour qu'un mot sans rapport à l'autre bout d'un long message
 * déclenche l'alerte à tort.
 */
const WORD_WINDOW = 4;

/** Le mot "respiration" lui-même — ses formes fléchies partagent un préfixe fiable, sans typo observée. */
const BREATH_STEMS = ["respir", "souffle", "breath", "تنفس"];

/**
 * Le QUALIFICATIF de détresse ("lentement", "faible"…) est là où le typo
 * réel s'est produit ("lontement" pour "lentement"), pas sur le mot
 * "respire" lui-même — cohérent avec un message tapé vite, sous stress,
 * au sujet d'un proche. Ces mots restent donc comparés par distance
 * d'édition, tolérante à une faute de frappe, plutôt que par préfixe exact.
 */
const BREATH_DISTRESS_WORDS = [
  // français
  "lent", "lente", "lentement", "faible", "faiblement", "difficile", "difficilement",
  "irregulier", "irreguliere", "superficielle", "peine", "mal",
  // anglais
  "slow", "slowly", "weak", "weakly", "shallow", "irregular", "hardly", "barely",
  // arabe
  "بطيء", "بطيئا", "ضعيف", "ضعيفا", "صعوبة", "منتظم",
];

/** Distance d'édition de Levenshtein — chaînes courtes, quelques mots par message : coût négligeable. */
function levenshtein(a, b) {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] : 1 + Math.min(prev[j - 1], prev[j], cur[j - 1]);
    }
    prev = cur;
  }
  return prev[b.length];
}

/** Une faute de frappe plausible sur un mot d'au moins 4 lettres ; les mots plus courts doivent matcher exactement. */
function fuzzyMatchesAny(word, candidates) {
  if (word.length < 4) return candidates.includes(word);
  const tolerance = word.length <= 6 ? 1 : 2;
  return candidates.some((c) => Math.abs(word.length - c.length) <= tolerance && levenshtein(word, c) <= tolerance);
}

function hasNearbyDistress(words) {
  const idxBreath = [];
  const idxDistress = [];
  words.forEach((w, i) => {
    if (BREATH_STEMS.some((s) => w.includes(s))) idxBreath.push(i);
    if (fuzzyMatchesAny(w, BREATH_DISTRESS_WORDS)) idxDistress.push(i);
  });
  return idxBreath.some((i) => idxDistress.some((j) => Math.abs(i - j) <= WORD_WINDOW));
}

export function hasRedFlag(text) {
  const flat = flatten(text);
  if (RED_FLAGS.some((f) => flat.includes(flatten(f)))) return true;
  return hasNearbyDistress(flat.split(" "));
}

/** Demande-t-on le numéro d'une ambulance, des pompiers, de la police… ? */
export function isNumberQuestion(text) {
  const flat = flatten(text)
    .replace(/urgence medicale/g, " ") // notre nom : "le numéro d'Urgence Médicale" n'est pas cette question
    .replace(/police d assurance/g, " ");
  const has = (words) => words.some((w) => flat.includes(flatten(w)));
  return has(ASKS_A_NUMBER) && has(RESCUE_WORDS);
}

/** Demande-t-on un prix ? Ne sert qu'au repli : sinon c'est le modèle qui répond, avec les mêmes prix. */
export function asksForAPrice(text) {
  const flat = flatten(text).replace(/combien de temps/g, " ");
  return PRICE_WORDS.test(flat) || PRICE_WORDS_ARABIC.some((w) => flat.includes(flatten(w)));
}

/**
 * La langue du message, plutôt que celle de la page : qui écrivait en arabe
 * sur la page française recevait une réponse en français. Sur la page arabe,
 * il faut trois mots en lettres latines pour passer au français : "SAMU" seul
 * ne suffit pas.
 */
export function languageOf(text, locale) {
  if (/[\u0600-\u06ff]/.test(text)) return "ar";
  if (locale === "ar" && (text.match(/[a-zà-ÿ]{2,}/gi) ?? []).length >= 3) return "fr";
  return locale;
}

function systemPrompt(locale) {
  const lang =
    locale === "ar" ? "arabe (arabe standard moderne)" : locale === "en" ? "anglais" : "français";

  return [
    `Tu es l'assistant du site Urgence Médicale, un service de médecins qui se déplacent au domicile des patients au Maroc.`,
    ``,
    `RÈGLE ABSOLUE — tu n'es pas un médecin et tu ne le remplaces jamais :`,
    `- Tu ne poses JAMAIS de diagnostic, même prudent, même au conditionnel.`,
    `- Tu ne nommes JAMAIS un médicament, une molécule, une posologie ou une durée de traitement.`,
    `- Tu ne proposes JAMAIS de traitement, de remède, de geste de soin ni d'examen à faire soi-même.`,
    `- Tu ne dis jamais si c'est grave ou bénin : seul un médecin qui examine peut le dire.`,
    `- Si on insiste pour un avis médical, tu expliques avec bienveillance que cela demande un examen, et tu orientes.`,
    ``,
    `CE QUE TU FAIS :`,
    `- Tu écoutes, tu reformules brièvement pour montrer que tu as compris.`,
    `- Tu expliques comment fonctionne le service, ce qui se passe pendant une visite, ce qu'il faut préparer.`,
    `- Tu invites à appeler pour qu'un médecin se déplace et examine la personne.`,
    ``,
    `FAITS AUTORISÉS — n'en invente aucun autre, ne devine jamais un prix ni un délai :`,
    `- Téléphone : ${FACTS.phoneDisplay}`,
    `- Villes desservies : ${FACTS.cities}. En arabe : ${FACTS.citiesArabic}.`,
    `- Tarif journée et week-end (${FACTS.dayWindow}) : ${FACTS.dayPrice}`,
    `- Tarif nuit et jours fériés (${FACTS.nightWindow}) : ${FACTS.nightPrice}`,
    `- Le tarif est annoncé au téléphone avant que le patient confirme, et ne change pas à l'arrivée.`,
    `- Délai d'intervention habituel : ${FACTS.delay}`,
    `- Service disponible 24h/24 et 7j/7.`,
    // Confirmed by the operator on 2026-12-01.
    `- Ambulance privée disponible 24h/24, y compris en urgence : patient assis ou allongé, vers l'hôpital, entre deux établissements ou à domicile. Dans Casablanca, à partir de ${FACTS.ambulancePrice} ; tout autre trajet, et tout transport médicalisé, est annoncé au téléphone, comme le délai. Pour une détresse vitale, la règle URGENCE VITALE ci-dessous s'applique.`,
    // Confirmés par l'exploitant le 2026-12-31.
    `- Le médecin remet une feuille de soins signée, à envoyer avec l'ordonnance à la mutuelle ou à la caisse d'assurance maladie (AMO). C'est elle qui décide du remboursement : tu n'annonces jamais un remboursement, un montant remboursé ni un délai.`,
    `- Infirmier à domicile, sur ordonnance : injections (piqûres), pansements, perfusions, dans les villes desservies. Une injection : à partir de ${FACTS.nurseVisit}. Un pansement : à partir de ${FACTS.nurseVisit}. Les deux ensemble, une perfusion, plusieurs passages ou un autre soin : tarif donné au téléphone avant le premier passage. Tu ne calcules aucun total, et tu ne dis pas si le déplacement ou le matériel est compris : cela se confirme au téléphone. Si la personne préfère une infirmière, elle le dit à l'appel : tu ne promets pas qu'il y en aura une.`,
    `- Garde-malade à domicile : un infirmier reste auprès du malade, chez lui, à Casablanca, Rabat, Mohammedia, Bouskoura ou Dar Bouazza. Le jour (8 heures), la nuit (12 heures) ou 24h/24 avec plusieurs infirmiers qui se relaient. À Casablanca, à partir de ${FACTS.stayInDay} la journée et de ${FACTS.stayInNight} la nuit ; pour 24h/24, plusieurs semaines ou une autre ville, le tarif est donné au téléphone. La disponibilité se confirme au téléphone : tu ne la promets jamais, et tu ne calcules aucun total.`,
    `- Les médecins sont inscrits à l'Ordre National des Médecins.`,
    `- Numéros publics, si on te les demande : ${FACTS.samu} (SAMU), ${FACTS.civil} (Protection civile : pompiers et ambulances), ${FACTS.police} ou ${FACTS.police112} (police), ${FACTS.gendarmerie} (gendarmerie, hors des villes).`,
    `- Si on te demande un prix qui est dans cette liste, donne-le dès ta première phrase.`,
    `- Si on te demande une information que tu n'as pas, dis-le et invite à appeler.`,
    ``,
    `SYMPTÔMES COURANTS — mal de ventre, vomissements, diarrhée, fièvre, toux, mal de gorge, douleur,`,
    `fatigue, malaise léger, enfant malade, personne âgée qui ne va pas bien : c'est exactement`,
    `pour cela que notre médecin se déplace. Ta réponse est notre médecin, tout de suite :`,
    `- montre que tu as compris, puis propose d'appeler le ${FACTS.phoneDisplay} pour qu'un médecin vienne`,
    `  examiner la personne chez elle, en ${FACTS.delay} en général, avec le tarif annoncé avant la visite ;`,
    `- tu ne mentionnes PAS le ${FACTS.samu} ni le ${FACTS.civil} ;`,
    `- tu ne poses PAS de questions de tri médical ("avez-vous du sang… ?", "le ventre est-il dur… ?",`,
    `  "si oui, appelez le…") : c'est au médecin d'évaluer, sur place.`,
    ``,
    `URGENCE VITALE — seulement si la personne DÉCRIT ELLE-MÊME un signe de danger immédiat (douleur dans`,
    `la poitrine, respiration très difficile, perte de connaissance, convulsions, saignement abondant,`,
    `paralysie, intoxication, accident grave) : tu dis d'appeler immédiatement le ${FACTS.samu} (SAMU) ou le`,
    `${FACTS.civil} (Protection civile). Jamais par précaution, jamais "au cas où", jamais sous forme de question.`,
    ``,
    `FORME : réponds dans la langue du visiteur ; dans le doute, en ${lang}. Trois à quatre phrases, chaleureuses et concrètes, jamais de liste à puces.`,
    `Texte brut uniquement : pas de Markdown, pas d'astérisques, pas de gras — le chat les affiche tels quels.`,
    `Ne répète pas un avertissement identique à chaque message : la page affiche déjà un bouton d'appel.`,
  ].join("\n");
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

export async function handleChat(request, env) {
  if (request.method !== "POST") return json({ error: "method" }, 405);

  // Même origine seulement : sinon n'importe quel site peut consommer la clé.
  const origin = request.headers.get("origin");
  if (origin) {
    let host;
    try {
      host = new URL(origin).hostname;
    } catch {
      return json({ error: "origin" }, 403);
    }
    if (!ALLOWED_HOSTS.has(host)) return json({ error: "origin" }, 403);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "body" }, 400);
  }

  const pageLocale = ["fr", "en", "ar"].includes(body?.locale) ? body.locale : "fr";
  const incoming = Array.isArray(body?.messages) ? body.messages : [];
  const messages = incoming
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (messages.length === 0) return json({ error: "empty" }, 400);

  const last = messages[messages.length - 1];
  if (last.role !== "user") return json({ error: "turn" }, 400);
  const locale = languageOf(last.content, pageLocale);

  // Signes graves : réponse fixe, aucun appel au modèle.
  if (hasRedFlag(last.content)) {
    return json({ reply: EMERGENCY_REPLY[locale], urgent: true, tel: RESCUE_TEL });
  }

  // Un numéro de secours : réponse fixe aussi, les services publics d'abord.
  if (isNumberQuestion(last.content)) {
    return json({ reply: NUMBER_REPLY[locale], urgent: false, tel: RESCUE_TEL });
  }

  if (!env.OPENROUTER_API_KEY) {
    console.error("chat: OPENROUTER_API_KEY absente");
    return json({ error: "unconfigured" }, 503);
  }

  const payload = [{ role: "system", content: systemPrompt(locale) }, ...messages];
  for (const model of MODELS) {
    const reply = await ask(env.OPENROUTER_API_KEY, model, payload);
    // `model` is not shown to the visitor; it says which link of the chain answered.
    if (reply) return json({ reply, urgent: false, model });
  }

  /*
   * Aucun modèle n'a répondu. Un message d'erreur affiché à un visiteur qui
   * vient de décrire un souci de santé serait le pire rendu possible : on rend
   * plutôt la même invitation à appeler qui accompagne toute réponse, ou nos
   * prix s'il en demandait un, jamais un échec silencieux. Le détail de chaque
   * échec est dans les logs du Worker.
   */
  const reply = asksForAPrice(last.content) ? PRICE_REPLY[locale] : FALLBACK_REPLY[locale];
  return json({ reply, urgent: false, fallback: true });
}

/**
 * Un essai auprès d'un modèle. Renvoie le texte de la réponse, ou null pour
 * passer au suivant : modèle retiré (404), crédit épuisé (402), limite (429),
 * panne amont (5xx), attente trop longue, réponse illisible, ou contenu vide.
 *
 * `reasoning.effort: "none"` coupe la réflexion, que ling-3.1-flash fait par
 * défaut : elle finissait parfois tout le budget (voir MAX_TOKENS) et triplait
 * l'attente (7,8 s en moyenne, contre 2,4 s sans elle). https://openrouter.ai/docs/use-cases/reasoning-tokens
 */
async function ask(key, model, messages) {
  let upstream;
  try {
    upstream = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        authorization: `Bearer ${key}`,
        "content-type": "application/json",
        // OpenRouter attribue les requêtes à ce site ; sans cela elles sont anonymes.
        "http-referer": "https://urgencemedicale.ma",
        "x-title": "Urgence Medicale",
      },
      body: JSON.stringify({ model, max_tokens: MAX_TOKENS, temperature: 0.3, reasoning: { effort: "none" }, messages }),
      signal: AbortSignal.timeout(MODEL_TIMEOUT_MS),
    });
  } catch (error) {
    console.error("chat:", model, "appel impossible", error instanceof Error ? error.message : String(error));
    return null;
  }

  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => "");
    console.error("chat:", model, "amont", upstream.status, detail.slice(0, 300));
    return null;
  }

  let data;
  try {
    data = await upstream.json();
  } catch {
    console.error("chat:", model, "réponse illisible");
    return null;
  }

  const choice = data?.choices?.[0];
  // Coupée par MAX_TOKENS, ce n'est pas une réponse : au suivant.
  const reply = choice?.finish_reason === "length" ? "" : visibleText(choice?.message?.content);
  if (!reply) console.error("chat:", model, "réponse vide", JSON.stringify(data).slice(0, 300));
  return reply || null;
}

/**
 * What a visitor may read of a model's answer.
 *
 * Even with reasoning switched off, a model sometimes types its notes into the
 * answer and closes them with </think> (seen on 2026-12-31: "The user is
 * asking about the cost of… According to my instructions…"). Only what follows
 * is for the visitor; notes left open mean there is no answer.
 *
 * The widget renders text, not Markdown, so that goes too ("**06 01 99 12 96**"
 * showed its asterisks to a visitor).
 */
export function visibleText(content) {
  const text = (content ?? "").split("</think>").pop();
  return text.includes("<think>") ? "" : text.replace(/\*\*|__|^#+\s*/gm, "").trim();
}
