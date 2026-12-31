/**
 * Garde-malade: a nurse who stays at the patient's home.
 *
 * The operator confirmed the service on 2026-12-31 and, the same day, left the
 * hours, the cities and the starting price to us. What was chosen:
 *  - a day of 8 hours, a night of 12 hours, or day and night with several
 *    nurses taking turns;
 *  - the five cities where our nurses already go;
 *  - 500 MAD a day and 700 MAD a night, inside Casablanca only. That sits above
 *    the 160-600 MAD published in Morocco for a helper who is not a nurse, and
 *    well below what a nurse paid by the hour comes to (150-180 MAD an hour).
 *
 * They happen to equal the two consultation fees (content/pricing.ts), which
 * makes them easy to give on the phone. The two are unrelated: changing one
 * must not change the other.
 *
 * Quoted on the phone, so never shown with an amount: day and night together,
 * several weeks, any city other than Casablanca. That a nurse is free at the
 * hours asked for is always confirmed on the phone. Not confirmed by the
 * operator, so never promised: washing, meals.
 *
 * worker/chat.js repeats these amounts, as it does the others: change both.
 */
export const stayInNurse = {
  day: { hours: 8, amountMad: "500" },
  night: { hours: 12, amountMad: "700" },
} as const;
