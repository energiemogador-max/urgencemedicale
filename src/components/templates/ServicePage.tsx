import { RelatedGuides } from "@/components/RelatedGuides";
import type { City, Service, ServiceSlug } from "@content/schema";
import { TrustBlock } from "@/components/TrustBlock";
import { toWhatsAppHref } from "@/lib/phone";
import { CallBanner } from "@/components/CallBanner";
import { JsonLd } from "@/components/JsonLd";
import { Prose } from "@/components/Prose";
import { FaqBlock } from "@/components/FaqBlock";
import { Breadcrumbs, CardLink, Section } from "@/components/ui";
import { PageHero, type HeroFact } from "@/components/PageHero";
import { AmbulanceVisuals } from "@/components/AmbulanceVisuals";
import { AmbulanceFleet, ambulanceHeroFacts } from "@/components/AmbulanceFleet";
import { nurseVisitHeroFacts, stayInNurseHeroFacts } from "@/lib/nurse-facts";
import { api } from "@/lib/locale-content";
import { paths } from "@/lib/urls";
import { faqs } from "@/lib/faqs";
import { localizedPath, type Locale } from "@/lib/i18n";
import { dict } from "@/lib/dictionaries";
import { buildService } from "@/lib/schema-org/service";
import { buildBreadcrumbList } from "@/lib/schema-org/breadcrumbs";

/** A service with a starting price of its own shows it first. The others are quoted on the phone. */
function heroFacts(slug: ServiceSlug, locale: Locale): HeroFact[] {
  const t = dict(locale);
  switch (slug) {
    case "ambulance":
      return ambulanceHeroFacts(locale, true);
    case "soins-infirmiers-a-domicile":
      return nurseVisitHeroFacts(locale);
    case "garde-malade-a-domicile":
      return stayInNurseHeroFacts(locale);
    default:
      return [
        { label: t.facts.availability, value: t.hours247 },
        { label: t.facts.request, value: t.facts.byPhone },
        { label: t.facts.fee, value: t.facts.feeBeforeIntervention },
      ];
  }
}

export function ServicePage({
  service,
  cities,
  otherServices,
  locale = "fr",
}: {
  service: Service;
  cities: City[];
  otherServices: Service[];
  locale?: Locale;
}) {
  const { content, getTrustBlockProps } = api(locale);
  const t = dict(locale);
  const L = (p: string) => localizedPath(p, locale);
  const isAmbulance = service.slug === "ambulance";

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <JsonLd
        data={[
          buildService(service),
          buildBreadcrumbList([
            { name: t.nav.home, path: L(paths.home()) },
            { name: service.name, path: L(paths.service(service.slug)) },
          ]),
        ]}
      />
      <Breadcrumbs locale={locale} trail={[{ href: L(paths.home()), label: t.nav.home }, { label: service.name }]} />
      <PageHero
        locale={locale}
        title={t.meta.serviceHero[service.slug] ?? service.name}
        lead={service.intro}
        phoneDisplay={content.business.phoneDisplay}
        phoneHref={content.business.phoneHref}
        whatsappHref={toWhatsAppHref(content.business.whatsappNumber)}
        facts={heroFacts(service.slug, locale)}
      />
      {/* No response time here: that is the doctor's commitment, not this service's. */}
      <TrustBlock locale={locale} {...getTrustBlockProps()} responseTimeMinutes={undefined} />
      {/* Medical transport and evacuation use the same vehicles as the ambulance. */}
      {(isAmbulance || service.slug === "transport-medicalise" || service.slug === "evacuation-sanitaire") && (
        <AmbulanceFleet locale={locale} heroShows={isAmbulance ? "price-crew-fleet" : "none"} />
      )}
      {isAmbulance && <AmbulanceVisuals locale={locale} />}

      <div className="mt-8">
        <Prose text={service.body} />
      </div>

      <CallBanner locale={locale} label={t.banner.serviceLabel} text={t.banner.serviceText} />

      {cities.length > 0 && (
        <Section title={t.service.byCity(service.name)}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((c) => (
              <CardLink
                key={c.slug}
                href={L(paths.serviceCity(service.slug, c.slug))}
                title={c.name}
                description={t.inCity(service.name, c.name)}
              />
            ))}
          </div>
        </Section>
      )}

      {otherServices.length > 0 && (
        <Section title={t.service.others}>
          <div className="grid gap-3 sm:grid-cols-2">
            {otherServices.map((s) => (
              <CardLink key={s.slug} href={L(paths.service(s.slug))} title={s.name} description={s.shortDescription} />
            ))}
          </div>
        </Section>
      )}

      <RelatedGuides locale={locale} path={paths.service(service.slug)} />

      <FaqBlock locale={locale} entries={faqs(locale).serviceFaqs(service)} />
    </main>
  );
}
