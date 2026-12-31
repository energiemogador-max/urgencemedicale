import { ambulanceFleet } from "@content/ambulance";
import type { Locale } from "@/lib/i18n";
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

export function AmbulanceFleet({ locale = "fr" }: { locale?: Locale }) {
  const x = LABELS[locale];
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <FactPill label={x.price} value={x.from(ambulanceFleet.fromPrice.amountMad)} />
      <FactPill label={x.crew} value={ambulanceFleet.crew[locale]} />
      <FactPill label={x.fleet} value={x.vehicles(ambulanceFleet.vehicles)} />
      <FactPill label={x.bases} value={ambulanceFleet.bases[locale].join(locale === "ar" ? " و" : " · ")} />
      <FactPill label={x.long} value={ambulanceFleet.longDistance[locale].join(x.sep)} />
      <div className="sm:col-span-2 lg:col-span-3">
        <FactPill label={x.medicalised} value={ambulanceFleet.medicalised[locale].join(x.sep)} />
      </div>
    </div>
  );
}
