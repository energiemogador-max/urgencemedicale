import { nurseVisit } from "@content/nurse-visit";
import { stayInNurse } from "@content/stay-in-nurse";
import type { HeroFact } from "@/components/PageHero";
import { dict } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

/** What a visit costs, first: the hero of the nursing pages and of the guides about them. */
export function nurseVisitHeroFacts(locale: Locale, city?: string): HeroFact[] {
  const t = dict(locale);
  return [
    { label: t.facts.injectionOrDressing, value: t.facts.fromPrice(nurseVisit.amountMad, t.currency) },
    { label: t.facts.availability, value: t.hours247 },
    city ? { label: t.facts.zone, value: city } : { label: t.facts.request, value: t.facts.byPhone },
  ];
}

/** Who stays, and the two starting prices: the hero of the garde-malade page and of the guide on its price. */
export function stayInNurseHeroFacts(locale: Locale): HeroFact[] {
  const t = dict(locale);
  const { day, night } = stayInNurse;
  return [
    { label: t.facts.presence, value: t.facts.nurseStays },
    { label: t.facts.dayInCasablanca(day.hours), value: t.facts.fromPrice(day.amountMad, t.currency) },
    { label: t.facts.nightInCasablanca(night.hours), value: t.facts.fromPrice(night.amountMad, t.currency) },
  ];
}
