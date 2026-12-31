import { hasRedFlag, isNumberQuestion, languageOf } from "../worker/chat.js";

/**
 * The assistant's fixed replies, checked before every build.
 *
 * Two kinds of message never reach the model (worker/chat.js): a serious
 * sign, and someone asking for the number of an ambulance, the fire brigade
 * or the police. A change to the word lists that stops one of them being
 * recognised would show nowhere until a visitor in trouble met it, so the
 * messages below fail the build instead. Add the real ones that went wrong.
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
  "كم ثمن سيارة الإسعاف داخل الدار البيضاء؟",
  "How much is a doctor at night?",
];
const LANGUAGE: [text: string, page: string, expected: string][] = [
  ["بغيت طبيب يجي للدار", "fr", "ar"],
  ["Je voudrais un médecin ce soir", "ar", "fr"],
  ["SAMU", "ar", "ar"],
  ["How much is a doctor?", "en", "en"],
  ["bonjour", "fr", "fr"],
];

const errors: string[] = [];
for (const m of SERIOUS) if (!hasRedFlag(m)) errors.push(`serious sign not recognised: "${m}"`);
for (const m of ASKS_FOR_A_NUMBER) {
  if (hasRedFlag(m)) errors.push(`taken for a serious sign: "${m}"`);
  if (!isNumberQuestion(m)) errors.push(`question about an emergency number not recognised: "${m}"`);
}
for (const m of ORDINARY) {
  if (hasRedFlag(m)) errors.push(`taken for a serious sign: "${m}"`);
  if (isNumberQuestion(m)) errors.push(`taken for a question about an emergency number: "${m}"`);
}
for (const [text, page, expected] of LANGUAGE) {
  const got = languageOf(text, page);
  if (got !== expected) errors.push(`language of "${text}" on the ${page} page: got ${got}, expected ${expected}`);
}

if (errors.length > 0) {
  console.error(`assistant: FAILED\n  - ${errors.join("\n  - ")}`);
  process.exit(1);
}
console.log(
  `assistant: OK — ${SERIOUS.length + ASKS_FOR_A_NUMBER.length + ORDINARY.length} messages sorted as expected, ${LANGUAGE.length} languages.`
);
