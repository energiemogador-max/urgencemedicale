import { ambulanceFleet } from "@content/ambulance";
import type { Locale } from "@/lib/i18n";
import type { HeroFact } from "@/components/PageHero";
import { dict } from "@/lib/dictionaries";
import { FactPill } from "@/components/ui";

/**
 * The fleet facts the operator gave (content/ambulance.ts), on every ambulance
 * page and on the medical transport pages, which use the same vehicles: the
 * Casablanca starting price, who is on board, how many vehicles, where they
 * leave from, how far they go, what the medicalised ambulance carries. Shown apart
 * from the illustrations, which are not photographs of these vehicles.
 */
const LABELS = {
  fr: { medicalised: "Ambulance médicalisée", price: "Dans Casablanca", from: (p: string) => `dès ${p} MAD`, crew: "À bord", fleet: "Flotte", vehicles: (n: number) => `${n} ambulances`, bases: "Départs", long: "Longues distances", sep: ", " },
  en: { medicalised: "Medicalised ambulance", price: "Within Casablanca", from: (p: string) => `from ${p} MAD`, crew: "On board", fleet: "Fleet", vehicles: (n: number) => `${n} ambulances`, bases: "Leaving from", long: "Long trips", sep: ", " },
  ar: { medicalised: "سيارة الإسعاف المجهزة طبيًا", price: "داخل الدار البيضاء", from: (p: string) => `ابتداءً من ${p} درهم`, crew: "على متن السيارة", fleet: "الأسطول", vehicles: (n: number) => `${n} سيارات إسعاف`, bases: "الانطلاق من", long: "المسافات الطويلة", sep: "، " },
};

/**
 * What a caller asks first (how much, who is on board, how many vehicles), for
 * the hero of the ambulance pages. Google showed "dès 400 MAD" in the title
 * while the first phone screen of the page said "Annoncé avant l'intervention"
 * (2026-12-31). The price is only ever the one inside Casablanca and says so;
 * a page about another town gets the usual "given before departure" line.
 */
export function ambulanceHeroFacts(locale: Locale, withPrice: boolean): HeroFact[] {
  const x = LABELS[locale];
  const t = dict(locale);
  return [
    withPrice
      ? { label: x.price, value: x.from(ambulanceFleet.fromPrice.amountMad) }
      : { label: t.facts.fee, value: t.facts.feeBeforeIntervention },
    { label: x.crew, value: ambulanceFleet.crew[locale] },
    { label: x.fleet, value: x.vehicles(ambulanceFleet.vehicles) },
  ];
}

/**
 * `heroShows`: what the page's hero already carries (see ambulanceHeroFacts),
 * so the box below it never repeats a fact. "none" on the medical transport
 * pages, whose hero does not talk about the vehicles.
 */
export function AmbulanceFleet({
  locale = "fr",
  heroShows = "none",
}: {
  locale?: Locale;
  heroShows?: "none" | "crew-fleet" | "price-crew-fleet";
}) {
  const x = LABELS[locale];
  const showPrice = heroShows !== "price-crew-fleet";
  const showCrewAndFleet = heroShows === "none";
  return (
    <div className={`mt-6 grid gap-3 sm:grid-cols-2 ${showPrice ? "lg:grid-cols-3" : ""}`}>
      {showPrice && <FactPill label={x.price} value={x.from(ambulanceFleet.fromPrice.amountMad)} />}
      {showCrewAndFleet && (
        <>
          <FactPill label={x.crew} value={ambulanceFleet.crew[locale]} />
          <FactPill label={x.fleet} value={x.vehicles(ambulanceFleet.vehicles)} />
        </>
      )}
      <FactPill label={x.bases} value={ambulanceFleet.bases[locale].join(locale === "ar" ? " و" : " · ")} />
      <FactPill label={x.long} value={ambulanceFleet.longDistance[locale].join(x.sep)} />
      <div className={showPrice ? "sm:col-span-2 lg:col-span-3" : "sm:col-span-2"}>
        <FactPill label={x.medicalised} value={ambulanceFleet.medicalised[locale].join(x.sep)} />
      </div>
    </div>
  );
}
