import { ambulanceFleet } from "../content/ambulance";
import { nurseVisit } from "../content/nurse-visit";
import { pricing } from "../content/pricing";
import { stayInNurse } from "../content/stay-in-nurse";
import { FACTS, asksForAPrice, hasRedFlag, isNumberQuestion, languageOf, visibleText } from "../worker/chat.js";

/**
 * The assistant's fixed replies and its prices, checked before every build.
 *
 * Two kinds of message never reach the model (worker/chat.js): a serious
 * sign, and someone asking for the number of an ambulance, the fire brigade
 * or the police. A change to the word lists that stops one of them being
 * recognised would show nowhere until a visitor in trouble met it, so the
 * messages below fail the build instead. Add the real ones that went wrong.
 *
 * When no model answers, someone who asked for a price gets our prices, and
 * anyone else an invitation to call. PRICE and NOT_A_PRICE check that choice.
 *
 * The prices are typed a second time in the Worker, which cannot read the
 * content files. An amount changed on the pages and forgotten there would have
 * the assistant quote the old one, so a difference fails the build too.
 */
const SERIOUS = [
  "mon père ne respire plus",
  "mon pere respire lontement",
  "ma mère a une douleur dans la poitrine",
  "my father has chest pain",
  "أبي لا يتنفس",
  "ألم في الصدر",
];
const ASKS_FOR_A_NUMBER = [
  "C'est quoi le numéro de l'ambulance au Maroc ?",
  "numero ambulance casablanca",
  "Quel numéro pour les pompiers ?",
  "Comment appeler une ambulance ?",
  "c'est quoi le numéro du samu",
  "numéro d'urgence maroc",
  "le numéro de la police svp",
  "What number do I dial for an ambulance?",
  "how do i call the fire brigade",
  "ما هو رقم الإسعاف؟",
  "رقم الاسعاف الدار البيضاء",
  "رقم الوقاية المدنية",
  "شنو هو رقم الشرطة",
];
/** These go to the model: it has the facts to answer them. */
const ORDINARY = [
  "Quel est votre numéro ?",
  "Quel est le numéro de téléphone d'Urgence Médicale ?",
  "Une ambulance dans Casablanca, c'est combien ?",
  "Je cherche une ambulance pour ramener mon père de l'hôpital demain",
  "Vous venez en urgence la nuit ?",
  "mon fils a de la fièvre et il vomit",
  "Garde-malade la nuit à Rabat, quel prix ?",
  "C'est combien une piqûre à domicile ?",
  "بغيت شي ممرض يدير ليا إبرة فالدار، بشحال؟",
  "كم ثمن سيارة الإسعاف داخل الدار البيضاء؟",
  "How much is a doctor at night?",
];
const PRICE = [
  "C'est combien une piqûre à domicile ?",
  "Garde-malade la nuit à Rabat, quel prix ?",
  "Combien coûte une ambulance ?",
  "vos tarifs svp",
  "How much is a doctor at night?",
  "what are your fees",
  "بشحال تبديل الضماد في الدار؟",
  "شحال الثمن ديال الممرض باش يبدل الضماد لبابا؟",
  "كم سعر حقنة في المنزل بالدار البيضاء؟",
  "Bch7al l'infirmier l dar ?",
];
const NOT_A_PRICE = [
  "Dans combien de temps le médecin arrive ?",
  "I feel sick and I have a fever",
  "mon fils a de la fièvre et il vomit",
  "بغيت نتصل بكم",
];
const LANGUAGE: [text: string, page: string, expected: string][] = [
  ["بغيت طبيب يجي للدار", "fr", "ar"],
  ["Je voudrais un médecin ce soir", "ar", "fr"],
  ["SAMU", "ar", "ar"],
  ["How much is a doctor?", "en", "en"],
  ["bonjour", "fr", "fr"],
];

/** What a model sent, and what the visitor may see of it. */
const VISIBLE: [sent: string | null, shown: string][] = [
  ["Appelez le **06 04 22 77 30**.", "Appelez le 06 04 22 77 30."],
  ["The user asks for a price.</think>From 200 MAD.", "From 200 MAD."],
  ["<think>The user asks for a price.</think>\n\nFrom 200 MAD.", "From 200 MAD."],
  ["<think>The user asks for a", ""],
  [null, ""],
];

const tier = (slug: string) => pricing.tiers.find((t) => t.slug === slug)?.amountMad;
const PRICES: [name: keyof typeof FACTS, onThePages: string | undefined][] = [
  ["dayPrice", tier("jour-weekend")],
  ["nightPrice", tier("nuit-ferie")],
  ["ambulancePrice", ambulanceFleet.fromPrice.amountMad],
  ["nurseVisit", nurseVisit.amountMad],
  ["stayInDay", stayInNurse.day.amountMad],
  ["stayInNight", stayInNurse.night.amountMad],
];

const errors: string[] = [];
for (const [name, amount] of PRICES) {
  const expected = `${amount} ${pricing.currency}`;
  if (FACTS[name] !== expected) errors.push(`worker/chat.js says ${name} is "${FACTS[name]}", the pages say "${expected}"`);
}
for (const m of SERIOUS) if (!hasRedFlag(m)) errors.push(`serious sign not recognised: "${m}"`);
for (const m of ASKS_FOR_A_NUMBER) {
  if (hasRedFlag(m)) errors.push(`taken for a serious sign: "${m}"`);
  if (!isNumberQuestion(m)) errors.push(`question about an emergency number not recognised: "${m}"`);
}
for (const m of ORDINARY) {
  if (hasRedFlag(m)) errors.push(`taken for a serious sign: "${m}"`);
  if (isNumberQuestion(m)) errors.push(`taken for a question about an emergency number: "${m}"`);
}
for (const m of PRICE) if (!asksForAPrice(m)) errors.push(`question about a price not recognised: "${m}"`);
for (const m of NOT_A_PRICE) if (asksForAPrice(m)) errors.push(`taken for a question about a price: "${m}"`);
for (const [text, page, expected] of LANGUAGE) {
  const got = languageOf(text, page);
  if (got !== expected) errors.push(`language of "${text}" on the ${page} page: got ${got}, expected ${expected}`);
}

for (const [sent, shown] of VISIBLE) {
  const got = visibleText(sent);
  if (got !== shown) errors.push(`the visitor would read "${got}" instead of "${shown}"`);
}

if (errors.length > 0) {
  console.error(`assistant: FAILED\n  - ${errors.join("\n  - ")}`);
  process.exit(1);
}
console.log(
  `assistant: OK — ${SERIOUS.length + ASKS_FOR_A_NUMBER.length + ORDINARY.length + PRICE.length + NOT_A_PRICE.length} messages sorted as expected, ${LANGUAGE.length} languages, ${PRICES.length} prices match the pages.`
);
