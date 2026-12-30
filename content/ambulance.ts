/**
 * The ambulance fleet, as the operator stated it on 2026-12-31: ten vehicles,
 * leaving from two bases (central Casablanca and Dar Bouazza), and long
 * trips (other cities, the airport) taken as well.
 *
 * Not stated, so never shown: whether a vehicle is medicalised, who rides on
 * board, what equipment it carries, and any price. A life-threatening
 * emergency still goes to 141/15 first.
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
} as const;
