import type { Pricing } from "./schema";

/**
 * Operator-supplied (2026-08-27): 500 MAD in the daytime and at the weekend,
 * 700 MAD at night and on public holidays.
 *
 * Note the grouping is not the obvious one — the weekend sits with the
 * daytime rate, not with the night rate, and public holidays sit with nights.
 * That is deliberate and comes from the operator; don't "tidy" it into a
 * day/night/weekend split, which is what an earlier draft assumed.
 *
 * `doctorShareMad` is the operator's split (2026-09-02): the doctor keeps 300
 * of the 500 daytime fee and 400 of the 700 night fee, so the company's share
 * is 200 and 300 respectively. It is internal — never rendered publicly — and
 * drives the cash ledger in the admin dashboard.
 *
 * These are consultation rates only: no page may reuse these figures for
 * another service. An ambulance, a nurse's visit and a garde-malade have
 * starting prices of their own (content/ambulance.ts, content/nurse-visit.ts,
 * content/stay-in-nurse.ts). Everything else is quoted on the phone.
 */
export const pricing: Pricing = {
  currency: "MAD",
  tiers: [
    {
      slug: "jour-weekend",
      label: "Consultation en journée et le week-end",
      window: "07h00 - 20h00, samedi et dimanche inclus",
      amountMad: "500",
      doctorShareMad: "300",
    },
    {
      slug: "nuit-ferie",
      label: "Consultation de nuit et jours fériés",
      window: "20h00 - 07h00, et jours fériés",
      amountMad: "700",
      doctorShareMad: "400",
    },
  ],
};

/** The day and weekend rate, the "from" price quoted inside texts. Fails the build rather than print a blank. */
export const dayPriceMad: string = (() => {
  const tier = pricing.tiers.find((t) => t.slug === "jour-weekend");
  if (!tier) throw new Error("content/pricing.ts: the day rate (jour-weekend) is missing");
  return tier.amountMad;
})();
