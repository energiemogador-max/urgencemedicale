import { ambulanceFleet } from "@content/ambulance";
import type { Locale } from "@/lib/i18n";
import { FactPill } from "@/components/ui";

/**
 * The fleet facts the operator gave (content/ambulance.ts), on every ambulance
 * page: how many vehicles, where they leave from, how far they go. Shown apart
 * from the illustrations, which are not photographs of these vehicles.
 */
const LABELS = {
  fr: { fleet: "Flotte", vehicles: (n: number) => `${n} ambulances`, bases: "Départs", long: "Longues distances", sep: ", " },
  en: { fleet: "Fleet", vehicles: (n: number) => `${n} ambulances`, bases: "Leaving from", long: "Long trips", sep: ", " },
  ar: { fleet: "الأسطول", vehicles: (n: number) => `${n} سيارات إسعاف`, bases: "الانطلاق من", long: "المسافات الطويلة", sep: "، " },
};

export function AmbulanceFleet({ locale = "fr" }: { locale?: Locale }) {
  const x = LABELS[locale];
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-3">
      <FactPill label={x.fleet} value={x.vehicles(ambulanceFleet.vehicles)} />
      <FactPill label={x.bases} value={ambulanceFleet.bases[locale].join(locale === "ar" ? " و" : " · ")} />
      <FactPill label={x.long} value={ambulanceFleet.longDistance[locale].join(x.sep)} />
    </div>
  );
}
