/**
 * A nurse's visit: the starting price, for an injection or for a dressing, as
 * the operator gave it on 2026-12-31 (200 MAD, the same for both).
 *
 * No town was named with it, so it is shown in every town our nurses go to, as
 * the doctor's fee is.
 *
 * Quoted on the phone, so never shown with an amount: an infusion, a series of
 * visits, any other act. Not confirmed, so never claimed one way or the other:
 * whether the journey and the supplies are included, and any supplement at
 * night or at the weekend.
 *
 * worker/chat.js repeats this amount, as it does the others. The build fails
 * when they differ (scripts/validate-assistant.ts).
 */
export const nurseVisit = { amountMad: "200" } as const;
