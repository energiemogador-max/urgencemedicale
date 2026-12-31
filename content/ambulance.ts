/**
 * The ambulance fleet, as the operator stated it on 2026-12-31: ten vehicles,
 * leaving from two bases (central Casablanca and Dar Bouazza), and long
 * trips (other cities, the airport) taken as well.
 *
 * The same day the operator set the starting price of a trip inside
 * Casablanca (400 MAD, chosen against competitors' published 300-600 DH) and
 * said who can be on board: a trained ambulance crew, a nurse, a doctor on
 * request. Long trips and other cities: the fee is given on the phone.
 *
 * Still the same day, the medicalised ambulance's equipment, item by item
 * (`medicalised`). Nothing beyond that list is shown.
 *
 * Not stated, so never shown: any price outside Casablanca, any price for a
 * medicalised transport. A life-threatening emergency still goes to 141/15
 * first, whatever the vehicle carries: the site never presents the ambulance
 * as a substitute for the public emergency services.
 */
export const ambulanceFleet = {
  vehicles: 10,
  /** Where the vehicles leave from, in display order. */
  bases: {
    fr: ["centre-ville de Casablanca", "Dar Bouazza"],
    en: ["central Casablanca", "Dar Bouazza"],
    ar: ["وسط الدار البيضاء", "دار بوعزة"],
  },
  /** Long trips the operator confirmed: other cities and the airport. */
  longDistance: {
    fr: ["Rabat", "Marrakech", "Agadir", "aéroport Mohammed V"],
    en: ["Rabat", "Marrakech", "Agadir", "Mohammed V airport"],
    ar: ["الرباط", "مراكش", "أكادير", "مطار محمد الخامس"],
  },
  /** Starting price of a trip inside this one city. Anywhere else: given on the phone. */
  fromPrice: { citySlug: "casablanca", amountMad: "400" },
  /** On board the medicalised ambulance, as the operator listed it. */
  medicalised: {
    fr: ["oxygène", "défibrillateur", "moniteur cardiaque", "aspirateur de mucosités", "matériel de perfusion", "brancard", "matelas coquille"],
    en: ["oxygen", "defibrillator", "cardiac monitor", "suction unit", "IV equipment", "stretcher", "vacuum mattress"],
    ar: ["الأكسجين", "جهاز إزالة الرجفان", "جهاز مراقبة القلب", "جهاز الشفط", "معدات التسريب الوريدي", "نقالة", "فراش مفرغ من الهواء"],
  },
  /** Who can ride with the patient. */
  crew: {
    fr: "ambulancier formé, infirmier, médecin sur demande",
    en: "trained crew, nurse, doctor on request",
    ar: "مسعف مدرب، ممرض، وطبيب عند الطلب",
  },
} as const;

/** The same list for running text in English ("a, b and c") and Arabic ("a، b وc"). */
export function enList(items: readonly string[]): string {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
export function arList(items: readonly string[]): string {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join("، ")} و${items[items.length - 1]}`;
}

/** "a, b et c": a French list for running text. */
export function frList(items: readonly string[]): string {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} et ${items[items.length - 1]}`;
}
