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
 * Not stated, so never shown: oxygen or any other equipment, resuscitation
 * means, a price outside Casablanca. A life-threatening emergency still goes
 * to 141/15 first.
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
  /** Who can ride with the patient. */
  crew: {
    fr: "ambulancier formé, infirmier, médecin sur demande",
    en: "trained crew, nurse, doctor on request",
    ar: "مسعف مدرب، ممرض، وطبيب عند الطلب",
  },
} as const;
