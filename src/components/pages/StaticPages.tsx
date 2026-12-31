import { RelatedGuides } from "@/components/RelatedGuides";
import type { Metadata } from "next";
import Link from "next/link";
import { isUnconfirmed } from "@content/schema";
import { api } from "@/lib/locale-content";
import { paths } from "@/lib/urls";
import { localizedPath, type Locale } from "@/lib/i18n";
import { dict } from "@/lib/dictionaries";
import { TrustBlock } from "@/components/TrustBlock";
import { PriceBoard } from "@/components/PriceBoard";
import { CallBanner } from "@/components/CallBanner";
import { CallButton } from "@/components/CallButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/JsonLd";
import { Prose } from "@/components/Prose";
import { FaqBlock } from "@/components/FaqBlock";
import { Breadcrumbs, CardLink, FactPill, Lead, Section } from "@/components/ui";
import { phoneInArabic, toWhatsAppHref } from "@/lib/phone";
import { inlineList } from "@/lib/lists";
import { frenchSpacing } from "@/components/Prose";
import { ambulanceFleet } from "@content/ambulance";
import { business as businessFacts } from "@content/business";
import { nurseVisit } from "@content/nurse-visit";
import { stayInNurse } from "@content/stay-in-nurse";
import { faqs } from "@/lib/faqs";
import { EMERGENCY_NUMBERS, EMERGENCY_SOURCES } from "@/lib/emergency";
import { buildOffers } from "@/lib/schema-org/offers";
import { buildPhysician } from "@/lib/schema-org/physician";
import { buildBreadcrumbList } from "@/lib/schema-org/breadcrumbs";
import { pageMetadata } from "@/lib/seo";

/**
 * The six standalone pages — tarifs, nos-médecins, à propos, contact,
 * réserver, numéros d'urgence — in every locale. Each French route folder
 * renders its page with locale "fr"; /en and /ar go through the dispatcher.
 *
 * Only the wording changes between languages. Prices, numbers, doctors and
 * the structure of each page are the same data everywhere.
 */

function common(locale: Locale) {
  const a = api(locale);
  return { ...a, t: dict(locale), L: (p: string) => localizedPath(p, locale) };
}

function Crumbs({ locale, label, path }: { locale: Locale; label: string; path: string }) {
  const { t, L } = common(locale);
  return (
    <>
      <JsonLd
        data={buildBreadcrumbList([
          { name: t.nav.home, path: L(paths.home()) },
          { name: label, path: L(path) },
        ])}
      />
      <Breadcrumbs locale={locale} trail={[{ href: L(paths.home()), label: t.nav.home }, { label }]} />
    </>
  );
}

// ---------------------------------------------------------------------------
// Tarifs
// ---------------------------------------------------------------------------

/*
 * Search Console (3 months to 2026-12-28): /tarifs drew 507 impressions at
 * position 7.7 under the bare title "Tarifs", and the searches that bring
 * people here say "prix" with the city ("médecin à domicile casablanca prix").
 * The result now answers in the title itself: both prices, from the pricing
 * data, so they can never disagree with the page.
 *
 * `others`: the starting prices published elsewhere on the site (ambulance,
 * garde-malade, a nurse's visit), which this page did not mention until
 * 2026-12-31. Each amount comes from its own content file.
 */
type FromPrice = (mad: string) => string;

const TARIFS = {
  fr: {
    title: "Tarifs",
    heading: "Tarifs du médecin à domicile",
    metaTitle: (day: string, night: string) => `Prix médecin à domicile Casablanca : ${day} à ${night} MAD`,
    description: (day: string, night: string) =>
      `Médecin à domicile : ${day} MAD le jour (7h-20h) et le week-end, ${night} MAD la nuit et les jours fériés, déplacement et feuille de soins compris.`,
    lead: "Le tarif applicable vous est annoncé au téléphone avant que vous ne confirmiez la visite, et ne change pas à l'arrivée du médecin.",
    includedTitle: "Ce que comprend la consultation",
    included: [
      "Le déplacement du médecin jusqu'à votre domicile",
      "L'examen clinique complet sur place",
      "L'ordonnance si le médecin la juge nécessaire",
      "Le compte-rendu de la consultation",
      "Une feuille de soins signée, pour votre mutuelle ou votre caisse (AMO)",
    ],
    available: (h: string) => `Service disponible ${h}, week-ends et jours fériés compris.`,
    othersTitle: "Ambulance, garde-malade, infirmier : nos prix de départ",
    othersLead: "Prix de départ à Casablanca. Le montant exact vous est donné au téléphone, avant de commencer.",
    others: (from: FromPrice) => [
      {
        path: paths.serviceCity("ambulance", "casablanca"),
        title: `Ambulance dans Casablanca : ${from(ambulanceFleet.fromPrice.amountMad)}`,
        text: `24h/24, y compris en urgence. À bord : ${ambulanceFleet.crew.fr}.`,
      },
      {
        path: paths.service("garde-malade-a-domicile"),
        title: `Garde-malade, journée de ${stayInNurse.day.hours} h : ${from(stayInNurse.day.amountMad)}`,
        text: "Un infirmier reste auprès de votre proche, chez vous.",
      },
      {
        path: paths.service("garde-malade-a-domicile"),
        title: `Garde-malade, nuit de ${stayInNurse.night.hours} h : ${from(stayInNurse.night.amountMad)}`,
        text: "Un infirmier veille pendant que la maison dort.",
      },
      {
        path: paths.serviceCity("soins-infirmiers-a-domicile", "casablanca"),
        title: `Infirmier, injection ou pansement : ${from(nurseVisit.amountMad)}`,
        text: "Il passe chez vous, sur ordonnance. Perfusion ou plusieurs passages : montant donné au téléphone.",
      },
    ],
    banner: "Ce tarif vous convient ?",
  },
  en: {
    title: "Fees",
    heading: "Doctor home visit fees",
    metaTitle: (day: string, night: string) => `Doctor home visit fees, Casablanca: ${day} to ${night} MAD`,
    description: (day: string, night: string) =>
      `Doctor at home: ${day} MAD by day (7am-8pm) and at weekends, ${night} MAD at night and on public holidays, travel included. Fee quoted before the visit.`,
    lead: "The fee that applies is quoted on the phone before you confirm the visit, and does not change when the doctor arrives.",
    includedTitle: "What the consultation includes",
    included: [
      "The doctor's journey to your home",
      "A full clinical examination on the spot",
      "A prescription if the doctor considers one necessary",
      "A written report of the consultation",
      "A signed feuille de soins, the claim form for your health insurer",
    ],
    available: (h: string) => `Service available ${h}, weekends and public holidays included.`,
    othersTitle: "Ambulance, stay-in nurse, home nurse: our starting fees",
    othersLead: "Starting fees in Casablanca. The exact amount is given on the phone, before anything starts.",
    others: (from: FromPrice) => [
      {
        path: paths.serviceCity("ambulance", "casablanca"),
        title: `Ambulance within Casablanca: ${from(ambulanceFleet.fromPrice.amountMad)}`,
        text: `24/7, urgent calls included. On board: ${ambulanceFleet.crew.en}.`,
      },
      {
        path: paths.service("garde-malade-a-domicile"),
        title: `Stay-in nurse, ${stayInNurse.day.hours}-hour day: ${from(stayInNurse.day.amountMad)}`,
        text: "A nurse stays with your relative, at home.",
      },
      {
        path: paths.service("garde-malade-a-domicile"),
        title: `Stay-in nurse, ${stayInNurse.night.hours}-hour night: ${from(stayInNurse.night.amountMad)}`,
        text: "A nurse keeps watch while the house sleeps.",
      },
      {
        path: paths.serviceCity("soins-infirmiers-a-domicile", "casablanca"),
        title: `Home nurse, injection or wound dressing: ${from(nurseVisit.amountMad)}`,
        text: "At your home, on prescription. Infusion or several visits: amount given on the phone.",
      },
    ],
    banner: "Does this fee work for you?",
  },
  ar: {
    title: "الأسعار",
    heading: "أسعار الطبيب في المنزل",
    metaTitle: (day: string, night: string) => `سعر الطبيب في المنزل بالدار البيضاء: ${day} إلى ${night} درهم`,
    description: (day: string, night: string) =>
      `طبيب في المنزل: ${day} درهم نهارًا (من 7 صباحًا إلى 8 مساءً) وفي نهاية الأسبوع، و${night} درهم ليلًا وأيام العطل، مع التنقل. يُعلن السعر قبل الزيارة.`,
    lead: "نخبرك بالسعر المطبق عبر الهاتف قبل أن تؤكد الزيارة، ولا يتغير عند وصول الطبيب.",
    includedTitle: "ما تشمله الاستشارة",
    included: [
      "تنقل الطبيب إلى منزلك",
      "فحص سريري كامل على عين المكان",
      "وصفة طبية إذا رأى الطبيب ضرورتها",
      "تقرير مكتوب عن الاستشارة",
      "ورقة علاجات موقّعة، للتعاضدية أو لصندوق التأمين الصحي (AMO)",
    ],
    available: (h: string) => `الخدمة متاحة ${h}، بما في ذلك نهاية الأسبوع وأيام العطل.`,
    othersTitle: "الإسعاف، ومرافقة المريض، والممرض: أسعارنا الابتدائية",
    othersLead: "أسعار ابتدائية في الدار البيضاء. يُعطى لك المبلغ الدقيق عبر الهاتف، قبل البدء.",
    others: (from: FromPrice) => [
      {
        path: paths.serviceCity("ambulance", "casablanca"),
        title: `سيارة إسعاف داخل الدار البيضاء: ${from(ambulanceFleet.fromPrice.amountMad)}`,
        text: `على مدار الساعة، وحتى في الحالات المستعجلة. على متنها: ${ambulanceFleet.crew.ar}.`,
      },
      {
        path: paths.service("garde-malade-a-domicile"),
        title: `مرافقة المريض، نهار من ${stayInNurse.day.hours} ساعات: ${from(stayInNurse.day.amountMad)}`,
        text: "ممرض يبقى بجانب قريبك، في منزلك.",
      },
      {
        path: paths.service("garde-malade-a-domicile"),
        title: `مرافقة المريض، ليلة من ${stayInNurse.night.hours} ساعة: ${from(stayInNurse.night.amountMad)}`,
        text: "ممرض يسهر بينما ينام أهل البيت.",
      },
      {
        path: paths.serviceCity("soins-infirmiers-a-domicile", "casablanca"),
        title: `ممرض، حقنة أو تغيير ضماد: ${from(nurseVisit.amountMad)}`,
        text: "يأتي إلى منزلك بناءً على وصفة. محلول وريدي أو عدة زيارات: يُعطى لك المبلغ عبر الهاتف.",
      },
    ],
    banner: "هل يناسبك هذا السعر؟",
  },
};

export function tarifsMetadata(locale: Locale = "fr"): Metadata {
  const x = TARIFS[locale];
  const [day, night] = api(locale).content.pricing.tiers.map((tier) => tier.amountMad);
  if (!day || !night) throw new Error("Tarifs title needs the day and the night price (content/pricing.ts)");
  return pageMetadata({ title: x.metaTitle(day, night), description: x.description(day, night), path: paths.tarifs(), locale });
}

export function TarifsPage({ locale = "fr" }: { locale?: Locale }) {
  const { content, getTrustBlockProps, t } = common(locale);
  const x = TARIFS[locale];
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <JsonLd data={buildOffers()} />
      <Crumbs locale={locale} label={x.title} path={paths.tarifs()} />
      <h1 className="mt-2 text-3xl font-bold text-ink">{x.heading}</h1>
      <Lead>{x.lead}</Lead>
      <TrustBlock locale={locale} {...getTrustBlockProps()} />

      <div className="mt-8">
        <PriceBoard
          locale={locale}
          pricing={content.pricing}
          phoneDisplay={content.business.phoneDisplay}
          phoneHref={content.business.phoneHref}
          tap="page-tarifs"
        />
      </div>

      <Section title={x.includedTitle}>
        <ul className="grid gap-2 sm:grid-cols-2">
          {x.included.map((item) => (
            <li key={item} className="rounded-lg border border-border bg-surface px-4 py-3 text-ink-muted">
              <span className="crescent-marker block">{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-muted">{x.available(t.hoursProse)}</p>
      </Section>

      <Section title={x.othersTitle} lead={x.othersLead}>
        <div className="grid gap-3 sm:grid-cols-2">
          {/* No-break spaces: the price stays in one piece when the title wraps. */}
          {x.others((mad) => t.facts.fromPrice(mad, t.currency).replace(/ /g, "\u00a0")).map((o) => (
            <CardLink key={o.title} href={localizedPath(o.path, locale)} title={o.title} description={o.text} />
          ))}
        </div>
      </Section>

      <RelatedGuides locale={locale} path={paths.tarifs()} />

      <FaqBlock locale={locale} entries={faqs(locale).generalFaqs()} />
      <CallBanner locale={locale} label={x.banner} />
    </main>
  );
}

// ---------------------------------------------------------------------------
// Nos médecins
// ---------------------------------------------------------------------------

const DOCTORS = {
  fr: {
    title: "Nos médecins",
    metaTitle: "Nos médecins à domicile, inscrits à l'Ordre",
    description: "Les médecins qui interviennent à domicile, avec leur numéro d'inscription à l'Ordre National des Médecins.",
    lead: "Chaque médecin qui se déplace chez vous est nommément identifié et inscrit à l'Ordre National des Médecins. Son numéro d'inscription est public et vérifiable.",
    team: "L'équipe",
    banner: "Un de nos médecins peut venir chez vous",
  },
  en: {
    title: "Our doctors",
    metaTitle: "Our home-visit doctors, registered with the Ordre",
    description: "The doctors who make home visits, with their registration number at the Ordre National des Médecins.",
    lead: "Every doctor who comes to your home is identified by name and registered with the Ordre National des Médecins, Morocco's medical council. Their registration number is public and can be checked.",
    team: "The team",
    banner: "One of our doctors can come to you",
  },
  ar: {
    title: "أطباؤنا",
    metaTitle: "أطباؤنا في المنزل، مسجلون في هيئة الأطباء",
    description: "الأطباء الذين يقومون بالزيارات المنزلية، مع أرقام تسجيلهم في الهيئة الوطنية للطبيبات والأطباء.",
    lead: "كل طبيب يتنقل إلى منزلك معروف باسمه ومسجل في الهيئة الوطنية للطبيبات والأطباء. ورقم تسجيله عمومي ويمكن التحقق منه.",
    team: "الفريق",
    banner: "يمكن لأحد أطبائنا أن يأتي إليك",
  },
};

export function nosMedecinsMetadata(locale: Locale = "fr"): Metadata {
  const x = DOCTORS[locale];
  return pageMetadata({ title: x.metaTitle, description: x.description, path: paths.nosMedecins(), locale });
}

export function NosMedecinsPage({ locale = "fr" }: { locale?: Locale }) {
  const { content, getTrustBlockProps, t } = common(locale);
  const x = DOCTORS[locale];
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      {/* Physician nodes always use the French record: one doctor, one entity. */}
      <JsonLd data={api("fr").content.doctors.map(buildPhysician)} />
      <Crumbs locale={locale} label={x.title} path={paths.nosMedecins()} />
      <h1 className="mt-2 text-3xl font-bold text-ink">{x.title}</h1>
      <Lead>{x.lead}</Lead>
      <TrustBlock locale={locale} {...getTrustBlockProps()} />

      <Section title={x.team}>
        <ul className="grid gap-4">
          {content.doctors.map((d) => (
            <li key={d.slug} className="rounded-lg border border-border bg-surface p-5">
              <h3 className="text-xl font-bold text-ink">{d.name}</h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <span className="rounded-full bg-primary-tint px-2.5 py-0.5 font-semibold text-primary">
                  {content.specialties.find((s) => s.slug === d.specialtySlug)?.name}
                </span>
                {!isUnconfirmed(d.ordreNumber) && <span className="text-ink-muted">{t.trust.ordreNumber(d.ordreNumber)}</span>}
              </div>
              <p className="mt-3 max-w-[68ch] text-ink-muted">{d.bio}</p>
              <p className="mt-2 text-sm text-ink-muted">
                <span className="font-semibold text-ink">{t.specialty.languages}</span>{" "}
                {d.languages.join(locale === "ar" ? "، " : ", ")}
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <CallBanner locale={locale} label={x.banner} />
    </main>
  );
}

// ---------------------------------------------------------------------------
// À propos
// ---------------------------------------------------------------------------

const ABOUT = {
  fr: { title: "À propos", metaTitle: "À propos : médecins à domicile 24h/24", heading: (b: string) => `À propos de ${b}`, minutes: "minutes" },
  en: { title: "About us", metaTitle: "About us: doctors at home, 24/7", heading: (b: string) => `About ${b}`, minutes: "minutes" },
  ar: { title: "من نحن", metaTitle: "من نحن: أطباء في المنزل على مدار الساعة", heading: (b: string) => `عن ${b}`, minutes: "دقيقة" },
};

export function aProposMetadata(locale: Locale = "fr"): Metadata {
  const { content } = api(locale);
  return pageMetadata({ title: ABOUT[locale].metaTitle, description: content.aboutPage.intro, path: paths.aPropos(), locale });
}

export function AProposPage({ locale = "fr" }: { locale?: Locale }) {
  const { content, getTrustBlockProps, t } = common(locale);
  const x = ABOUT[locale];
  const { business, aboutPage, pricing } = content;
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Crumbs locale={locale} label={x.title} path={paths.aPropos()} />
      <h1 className="mt-2 text-3xl font-bold text-ink">{x.heading(business.legalName)}</h1>
      <Lead>{aboutPage.intro}</Lead>
      <TrustBlock locale={locale} {...getTrustBlockProps()} />

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <FactPill label={t.facts.availability} value={t.hours247} />
        <FactPill label={t.facts.intervention} value={`${t.range(business.defaultResponseTimeMinutes)} ${x.minutes}`} />
        <FactPill label={t.facts.consultation} value={`${pricing.tiers[0]?.amountMad} ${t.currency}`} />
      </div>

      <div className="mt-8">
        <Prose text={aboutPage.body} />
      </div>

      <FaqBlock locale={locale} entries={faqs(locale).generalFaqs()} />
      <CallBanner locale={locale} />
    </main>
  );
}

// ---------------------------------------------------------------------------
// Contact
// ---------------------------------------------------------------------------

const CONTACT = {
  fr: {
    title: "Contact",
    metaTitle: "Contact : médecin à domicile 24h/24",
    description: (p: string, r: string) =>
      `Appelez le ${p} ou écrivez-nous sur WhatsApp : un médecin vient chez vous à Casablanca ou Rabat en ${r} min, 24h/24.`,
    lead: "Le téléphone est le moyen le plus rapide de faire venir un médecin. Le délai et le tarif vous sont annoncés pendant l'appel.",
    address: "Adresse",
    minutes: "minutes",
  },
  en: {
    title: "Contact",
    metaTitle: "Contact us: doctor at home, 24/7",
    description: (p: string, r: string) =>
      `Call ${p} or message us on WhatsApp: a doctor comes to your home in Casablanca or Rabat within ${r} min, 24/7.`,
    lead: "The phone is the fastest way to get a doctor to you. The expected delay and the fee are given during the call.",
    address: "Address",
    minutes: "minutes",
  },
  ar: {
    title: "اتصل بنا",
    metaTitle: "اتصل بنا: طبيب في المنزل على مدار الساعة",
    description: (p: string, r: string) =>
      `اتصل على ${p} أو راسلنا عبر واتساب: يأتي طبيب إلى منزلك في الدار البيضاء أو الرباط خلال ${r} دقيقة، على مدار الساعة.`,
    lead: "الهاتف هو أسرع وسيلة لطلب طبيب. ونخبرك بالمدة المتوقعة والسعر أثناء المكالمة.",
    address: "العنوان",
    minutes: "دقيقة",
  },
};

export function contactMetadata(locale: Locale = "fr"): Metadata {
  const { content } = api(locale);
  const x = CONTACT[locale];
  return pageMetadata({
    title: x.metaTitle,
    description: x.description(
      locale === "ar" ? phoneInArabic(content.business.phoneDisplay, ".") : content.business.phoneDisplay,
      dict(locale).range(content.business.defaultResponseTimeMinutes)
    ),
    path: paths.contact(),
    locale,
  });
}

export function ContactPage({ locale = "fr" }: { locale?: Locale }) {
  const { content, getTrustBlockProps, t } = common(locale);
  const x = CONTACT[locale];
  const { business } = content;
  const { address } = business;
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Crumbs locale={locale} label={x.title} path={paths.contact()} />
      <h1 className="mt-2 text-3xl font-bold text-ink">{x.title}</h1>
      <Lead>{x.lead}</Lead>
      <TrustBlock locale={locale} {...getTrustBlockProps()} />

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <CallButton locale={locale} phoneDisplay={business.phoneDisplay} phoneHref={business.phoneHref} tap="contact" />
        <WhatsAppButton locale={locale} href={toWhatsAppHref(business.whatsappNumber)} tap="contact" />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <FactPill label={t.facts.availability} value={t.hours247} />
        <FactPill label={t.facts.intervention} value={`${t.range(business.defaultResponseTimeMinutes)} ${x.minutes}`} />
      </div>

      <Section title={x.address}>
        <address className="rounded-lg border border-border bg-surface p-5 not-italic">
          <span className="block font-bold text-ink" dir="ltr">
            {business.legalName}
          </span>
          <span className="mt-1 block text-ink-muted">
            {address.street}
            <br />
            {address.postalCode} {address.city}
            <br />
            {address.region}
          </span>
          {business.profiles[0] && (
            <a href={business.profiles[0]} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold">
              {t.reviews.googleListing}
            </a>
          )}
        </address>
        {business.otherLocations.map((l) => (
          <address key={l.id} className="mt-3 rounded-lg border border-border bg-surface p-5 not-italic">
            <span className="block font-bold text-ink">{t.footer.otherLocation}</span>
            <span className="mt-1 block text-ink-muted">{l.area[locale]}</span>
            <a href={l.profileUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold">
              {t.reviews.googleListing}
            </a>
          </address>
        ))}
      </Section>
    </main>
  );
}

// ---------------------------------------------------------------------------
// Réserver
// ---------------------------------------------------------------------------

/*
 * Booking is by phone or WhatsApp. "No database" (repo-wide constraint) rules
 * out a self-hosted booking store, so the page routes to the one channel
 * known to work.
 */
const BOOKING = {
  fr: {
    crumb: "Réserver",
    title: "Réserver un médecin à domicile",
    description:
      "Réservez un médecin à domicile par téléphone ou WhatsApp : l'adresse, l'âge du patient et le motif suffisent. Délai et tarif confirmés pendant l'appel.",
    lead: "Pour une prise en charge immédiate, appelez directement — c'est le moyen le plus rapide de faire venir un médecin, et le délai vous est confirmé pendant l'appel.",
    asked: "Ce qu'on vous demandera",
    items: [
      "L'adresse complète, avec l'étage et le code d'accès s'il y en a un",
      "L'âge de la personne à examiner",
      "Le motif général de la consultation",
      "Un numéro joignable pendant le trajet du médecin",
    ],
  },
  en: {
    crumb: "Book",
    title: "Book a doctor at home",
    description:
      "Book a doctor at home by phone or WhatsApp: the address, the patient's age and the reason are all we need. Delay and fee confirmed during the call.",
    lead: "For immediate care, call directly — it is the fastest way to get a doctor to you, and the expected delay is confirmed during the call.",
    asked: "What we will ask you",
    items: [
      "The full address, with the floor and the door code if there is one",
      "The age of the person to be seen",
      "The general reason for the consultation",
      "A number where you can be reached while the doctor is on the way",
    ],
  },
  ar: {
    crumb: "الحجز",
    title: "احجز طبيبًا في المنزل",
    description:
      "احجز طبيبًا في المنزل عبر الهاتف أو واتساب: يكفي العنوان وعمر المريض وسبب الاستشارة. نؤكد لك المدة والسعر أثناء المكالمة.",
    lead: "للتكفل الفوري، اتصل مباشرة — فهي أسرع وسيلة لطلب طبيب، ونؤكد لك المدة أثناء المكالمة.",
    asked: "ما الذي سنطلبه منك",
    items: [
      "العنوان الكامل، مع الطابق ورمز الدخول إن وُجد",
      "عمر الشخص المراد فحصه",
      "السبب العام للاستشارة",
      "رقم هاتف يمكن الاتصال بك عليه أثناء تنقل الطبيب",
    ],
  },
};

export function reserverMetadata(locale: Locale = "fr"): Metadata {
  const x = BOOKING[locale];
  return pageMetadata({ title: x.title, description: x.description, path: paths.reserver(), locale });
}

export function ReserverPage({ locale = "fr" }: { locale?: Locale }) {
  const { content, getTrustBlockProps } = common(locale);
  const x = BOOKING[locale];
  const { business } = content;
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Crumbs locale={locale} label={x.crumb} path={paths.reserver()} />
      <h1 className="mt-2 text-3xl font-bold text-ink">{x.title}</h1>
      <Lead>{x.lead}</Lead>
      <TrustBlock locale={locale} {...getTrustBlockProps()} />

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <CallButton locale={locale} phoneDisplay={business.phoneDisplay} phoneHref={business.phoneHref} tap="reserver" />
        <WhatsAppButton locale={locale} href={toWhatsAppHref(business.whatsappNumber)} tap="reserver" />
      </div>

      <Section title={x.asked}>
        <ol className="grid gap-3 sm:grid-cols-2">
          {x.items.map((item, i) => (
            <li key={item} className="flex gap-3 rounded-lg border border-border bg-surface px-4 py-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-tint text-sm font-bold text-primary">
                {i + 1}
              </span>
              <span className="text-ink-muted">{item}</span>
            </li>
          ))}
        </ol>
      </Section>

      <FaqBlock locale={locale} entries={faqs(locale).generalFaqs()} />
    </main>
  );
}

// ---------------------------------------------------------------------------
// Numéros d'urgence au Maroc
// ---------------------------------------------------------------------------

/*
 * WHY THIS PAGE EXISTS: people search for these numbers, and a medical site
 * is exactly where someone looks. Its first job is to send a reader in a
 * life-threatening situation somewhere else.
 *
 * DESIGN RULES: the large tappable tiles are the PUBLIC numbers, not ours;
 * our number appears only in separate sections below them. Every tile
 * carries data-tap="secours", which the visitor tracker ignores. No medical
 * advice: the only symptoms named are the ones that route to the emergency
 * services. Every number comes from src/lib/emergency.ts, sources listed.
 *
 * AMBULANCE (2026-12-31): many of the searches that show this page ask for an
 * ambulance number ("numéro ambulance maroc", "رقم الإسعاف"), and the page never
 * said that we run ambulances. The `ambulance` section does, right after the
 * tiles, and always in this order: a life in danger goes to 15 or 141, and
 * only the rest to a private ambulance. `numbers` answers the other common
 * searches one number at a time ("112 maroc", "141 maroc").
 */
const n = EMERGENCY_NUMBERS;
const PHONE = businessFacts.phoneDisplay;
const AMBULANCE_FROM = ambulanceFleet.fromPrice.amountMad;

interface EmergencyText {
  crumb: string;
  title: string;
  /** Google's title: 60 characters at most, with "ambulance" and "police" in it. */
  metaTitle: string;
  description: string;
  lead: string;
  ambulance: {
    title: string;
    /** A life in danger: the public numbers, always first. */
    publicFirst: { strong: string; text: string };
    privateCase: { strong: string; text: string };
    ours: (cities: string) => string;
    link: string;
  };
  numbersTitle: string;
  numbers: { title: string; text: string }[];
  labels: { samu: string; civil: string; police: string; gendarmerie: string; antiPoison: string };
  roles: [string, string, string, string, string, string];
  whichTitle: string;
  which: { strong: string; text: string }[];
  sayTitle: string;
  say: string[];
  restTitle: string;
  rest: (brand: string, cities: string, hours: string, day: string, night: string, currency: string) => string;
  seePrices: string;
  garde: string;
  faq: { question: string; answer: string }[];
  sourcesLead: string;
}

const EMERGENCY: Record<Locale, EmergencyText> = {
  fr: {
    crumb: "Numéros d'urgence au Maroc",
    title: "Numéros d'urgence au Maroc : ambulance, police, pompiers",
    metaTitle: `Numéros d'urgence Maroc : ambulance ${n.protectionCivile.number}, ${n.samu.number}, police ${n.police.number}, ${n.police112.number}`,
    description: `Ambulance et urgence vitale : ${n.protectionCivile.number} ou ${n.samu.number}. Police : ${n.police.number} ou ${n.police112.number}. Gendarmerie : ${n.gendarmerie.number}. Ambulance privée à Casablanca 24h/24, dès ${AMBULANCE_FROM} MAD : ${PHONE}.`,
    lead: `Malade ou blessé : ${n.samu.number} (SAMU) ou ${n.protectionCivile.number} (Protection civile, pompiers et ambulances). Police : ${n.police.number} ou ${n.police112.number}. Hors des villes : ${n.gendarmerie.number} (Gendarmerie royale). Ces numéros publics répondent à toute heure. Ce site est un service privé, il ne les remplace pas.`,
    ambulance: {
      title: "Numéro d'ambulance au Maroc : publique ou privée ?",
      publicFirst: {
        strong: "La vie de quelqu'un est en danger",
        text: ` : composez tout de suite le ${n.protectionCivile.number} (Protection civile) ou le ${n.samu.number} (SAMU). Ce sont les secours publics.`,
      },
      privateCase: {
        strong: "Un malade à transporter, même en urgence, sans danger immédiat pour sa vie",
        text: " : une ambulance privée peut venir le chercher, pour l'hôpital ou la clinique, entre deux établissements ou pour rentrer à la maison.",
      },
      ours: (c) =>
        `Nos ${ambulanceFleet.vehicles} ambulances se déplacent 24h/24 à ${c}. Dans Casablanca, un transport commence à ${AMBULANCE_FROM} MAD. À bord : ${ambulanceFleet.crew.fr}. Appelez : on vous donne le délai et le prix avant le départ.`,
      link: "Ambulance à Casablanca : prix, équipage, équipement",
    },
    numbersTitle: "À quoi sert chaque numéro",
    numbers: [
      {
        title: `Le ${n.police112.number} au Maroc : la police`,
        text: `En Europe, le 112 sert à toutes les urgences. Au Maroc, chaque service a son numéro, et le ${n.police112.number} est indiqué pour la police, comme le ${n.police.number}. Pour un malade ou un blessé, composez le ${n.samu.number} ou le ${n.protectionCivile.number}.`,
      },
      {
        title: `Le ${n.samu.number} : le SAMU`,
        text: "Le numéro national et gratuit des urgences médicales, mis en service à partir de 2013. C'est celui d'une personne qui respire mal, qui a perdu connaissance ou qui a une douleur violente dans la poitrine.",
      },
      {
        title: `Le ${n.protectionCivile.number} : la Protection civile`,
        text: `Les pompiers et leurs ambulances, pour un accident, un incendie ou un blessé. Les gouvernements britannique et canadien indiquent le ${n.protectionCivile.alternate} : essayez-le si le ${n.protectionCivile.number} ne passe pas depuis votre téléphone.`,
      },
      {
        title: `Le ${n.police.number} : la police, en ville`,
        text: `Pour un vol, une agression ou un danger. Les gouvernements britannique et canadien indiquent le ${n.police.alternate} : essayez-le si le ${n.police.number} ne passe pas.`,
      },
      {
        title: `Le ${n.gendarmerie.number} : la Gendarmerie royale, hors des villes`,
        text: "Sur la route, dans un village ou à la campagne, c'est elle qu'il faut appeler.",
      },
    ],
    labels: {
      samu: "SAMU",
      civil: "Protection civile",
      police: "Police",
      gendarmerie: "Gendarmerie royale",
      antiPoison: "Centre Anti-Poison et de Pharmacovigilance du Maroc",
    },
    roles: [
      "Urgences médicales",
      `Pompiers, ambulance (aussi indiqué\u00a0:\u00a0${n.protectionCivile.alternate})`,
      `En ville (aussi indiqué\u00a0:\u00a0${n.police.alternate})`,
      `Autre numéro de la police, avec le ${n.police.number}`,
      "Hors des villes",
      "Intoxications — un médecin répond 24h/24, 7j/7",
    ],
    whichTitle: "Lequel appeler ?",
    which: [
      {
        strong:
          "Une personne ne respire plus normalement, a perdu connaissance, saigne abondamment ou se plaint d'une douleur violente dans la poitrine",
        text: ` : appelez le ${n.samu.number} (SAMU) ou le ${n.protectionCivile.number} (Protection civile), sans attendre. Ce sont les services publics prévus pour l'urgence vitale ; un service privé de médecin à domicile ne les remplace pas.`,
      },
      {
        strong: "Un incendie, un accident, une personne en danger",
        text: ` : le ${n.protectionCivile.number} pour la Protection civile, qui regroupe pompiers et ambulances ; le ${n.police.number} ou le ${n.police112.number} pour la police ; le ${n.gendarmerie.number} pour la Gendarmerie royale.`,
      },
      {
        strong: "Une intoxication",
        text: ` — un produit ménager, un médicament, une plante, une émanation de gaz : le Centre Anti-Poison et de Pharmacovigilance du Maroc répond au ${n.antiPoison.display} et au ${n.antiPoison.alternate.display}, vingt-quatre heures sur vingt-quatre et sept jours sur sept, avec un médecin au bout du fil. Si la personne a perdu connaissance ou respire mal, ce sont d'abord les secours qu'il faut appeler.`,
      },
      {
        strong: "Tout ce qui ne peut pas attendre le lendemain sans relever de l'urgence vitale",
        text: " — une fièvre qui monte la nuit, une douleur qui empêche de dormir, une personne âgée qui ne peut pas se déplacer jusqu'à un cabinet : c'est le rôle d'un médecin à domicile. Il se déplace, examine la personne et décide sur place de la suite, y compris d'une orientation vers l'hôpital si l'examen le justifie.",
      },
    ],
    sayTitle: "Ce qu'il faut dire au téléphone",
    say: [
      "Quel que soit le numéro composé, les mêmes informations font gagner du temps : l'adresse exacte avec un repère visible — une mosquée, une école, une pharmacie —, l'étage et le code d'entrée, ce qui s'est passé et depuis quand, l'âge approximatif de la personne, et un numéro sur lequel on peut vous rappeler.",
      "Restez joignable après l'appel et, si possible, envoyez quelqu'un attendre à l'entrée de l'immeuble ou de la résidence. De nuit, quand les numéros de rue se lisent mal, c'est souvent ce qui fait gagner le plus de temps.",
      "Enregistrez ces numéros dans votre téléphone et notez-les près de la porte, en particulier si vous vivez avec une personne âgée ou de jeunes enfants, ou si quelqu'un d'autre les garde : un papier affiché évite une recherche au pire moment.",
    ],
    restTitle: "Pour tout le reste : un médecin à domicile",
    rest: (b, c, h, d, ni, cur) =>
      `${b} envoie un médecin chez vous à ${c}, ${h}. La consultation coûte ${d} ${cur} en journée et le week-end, ${ni} ${cur} la nuit et les jours fériés ; le tarif applicable est confirmé au téléphone avant la visite.`,
    seePrices: "Voir les tarifs",
    garde: "Médecin de garde à domicile",
    faq: [
      {
        question: "Quel est le numéro d'une ambulance au Maroc ?",
        answer: `Si la vie de la personne est en danger, le ${n.protectionCivile.number} (Protection civile) ou le ${n.samu.number} (SAMU). Pour une ambulance privée à Casablanca et dans les villes voisines, le ${PHONE}, 24h/24, à partir de ${AMBULANCE_FROM} MAD dans Casablanca.`,
      },
      {
        question: "Le 112 fonctionne-t-il au Maroc ?",
        answer: `Oui, il est indiqué pour joindre la police, comme le ${n.police.number}. Mais ce n'est pas un numéro unique comme en Europe : pour un malade ou un blessé, composez le ${n.samu.number} ou le ${n.protectionCivile.number}.`,
      },
      {
        question: "Quel est le numéro des pompiers au Maroc ?",
        answer: `Le ${n.protectionCivile.number}, celui de la Protection civile. Les gouvernements britannique et canadien indiquent aussi le ${n.protectionCivile.alternate}.`,
      },
      {
        question: "Quel est le numéro du SAMU au Maroc ?",
        answer: `Le ${n.samu.number}. La Protection civile, qui regroupe pompiers et ambulances, répond au ${n.protectionCivile.number}.`,
      },
      {
        question: "Quel est le numéro de la police au Maroc ?",
        answer: `Le ${n.police.number} ou le ${n.police112.number} ; le ${n.police.alternate} est aussi indiqué. Hors des villes, la Gendarmerie royale répond au ${n.gendarmerie.number}.`,
      },
      {
        question: "Un médecin à domicile peut-il remplacer le SAMU ?",
        answer: `Non. Devant une urgence vitale, appelez le ${n.samu.number} ou le ${n.protectionCivile.number} : un service privé de médecin à domicile ne les remplace pas.`,
      },
      {
        question: "Qui appeler en cas d'intoxication ?",
        answer: `Le Centre Anti-Poison et de Pharmacovigilance du Maroc, au ${n.antiPoison.display} ou au ${n.antiPoison.alternate.display}, joignable vingt-quatre heures sur vingt-quatre et sept jours sur sept. Si la personne a perdu connaissance ou respire mal, appelez d'abord le ${n.samu.number} ou le ${n.protectionCivile.number}.`,
      },
    ],
    sourcesLead: "Numéros vérifiés le 31 décembre 2026 auprès des sources suivantes :",
  },
  en: {
    crumb: "Emergency numbers in Morocco",
    title: "Emergency numbers in Morocco: ambulance, police, fire",
    metaTitle: `Morocco emergency numbers: ambulance ${n.protectionCivile.number}, ${n.samu.number}, police ${n.police.number}, ${n.police112.number}`,
    description: `Ambulance and life-threatening emergencies: ${n.protectionCivile.number} or ${n.samu.number}. Police: ${n.police.number} or ${n.police112.number}. Gendarmerie: ${n.gendarmerie.number}. Private ambulance in Casablanca, from ${AMBULANCE_FROM} MAD: ${PHONE}.`,
    lead: `Ill or injured: ${n.samu.number} (SAMU) or ${n.protectionCivile.number} (Civil Protection, fire brigade and ambulances). Police: ${n.police.number} or ${n.police112.number}. Outside towns: ${n.gendarmerie.number} (Royal Gendarmerie). These public numbers are answered at any hour. This site is a private service and does not replace them.`,
    ambulance: {
      title: "Ambulance number in Morocco: public or private?",
      publicFirst: {
        strong: "Someone's life is in danger",
        text: `: call ${n.protectionCivile.number} (Civil Protection) or ${n.samu.number} (SAMU) straight away. These are the public emergency services.`,
      },
      privateCase: {
        strong: "A patient who has to be moved, even urgently, with no immediate danger to life",
        text: ": a private ambulance can come for them, to a hospital or clinic, between two facilities, or back home.",
      },
      ours: (c) =>
        `Our ${ambulanceFleet.vehicles} ambulances run 24/7 in ${c}. Within Casablanca, a trip starts at ${AMBULANCE_FROM} MAD. On board: ${ambulanceFleet.crew.en}. Call us: you get the waiting time and the fee before departure.`,
      link: "Ambulance in Casablanca: fee, crew, equipment",
    },
    numbersTitle: "What each number is for",
    numbers: [
      {
        title: `${n.police112.number} in Morocco: the police`,
        text: `In Europe, 112 covers every emergency. In Morocco each service has its own number, and ${n.police112.number} is given for the police, like ${n.police.number}. For someone ill or injured, call ${n.samu.number} or ${n.protectionCivile.number}.`,
      },
      {
        title: `${n.samu.number}: the SAMU`,
        text: "The free national number for medical emergencies, brought into service from 2013. It is the one for a person who is breathing badly, has lost consciousness or has severe chest pain.",
      },
      {
        title: `${n.protectionCivile.number}: the Civil Protection`,
        text: `The fire brigade and its ambulances, for an accident, a fire or an injury. The British and Canadian governments give ${n.protectionCivile.alternate}: try it if ${n.protectionCivile.number} does not connect from your phone.`,
      },
      {
        title: `${n.police.number}: the police, in towns`,
        text: `For a theft, an assault or a danger. The British and Canadian governments give ${n.police.alternate}: try it if ${n.police.number} does not connect.`,
      },
      {
        title: `${n.gendarmerie.number}: the Royal Gendarmerie, outside towns`,
        text: "On the road, in a village or in the countryside, this is the one to call.",
      },
    ],
    labels: {
      samu: "SAMU",
      civil: "Civil Protection",
      police: "Police",
      gendarmerie: "Royal Gendarmerie",
      antiPoison: "Moroccan Poison Control and Pharmacovigilance Centre",
    },
    roles: [
      "Medical emergencies",
      `Fire brigade, ambulance (also given: ${n.protectionCivile.alternate})`,
      `In towns (also given: ${n.police.alternate})`,
      `The other police number, with ${n.police.number}`,
      "Outside towns",
      "Poisoning — a doctor answers 24/7",
    ],
    whichTitle: "Which one to call?",
    which: [
      {
        strong:
          "Someone is no longer breathing normally, has lost consciousness, is bleeding heavily or has severe chest pain",
        text: `: call ${n.samu.number} (SAMU) or ${n.protectionCivile.number} (Civil Protection) without waiting. These are the public services set up for life-threatening emergencies; a private home-doctor service does not replace them.`,
      },
      {
        strong: "A fire, an accident, someone in danger",
        text: `: ${n.protectionCivile.number} for the Civil Protection, which runs the fire brigade and ambulances; ${n.police.number} or ${n.police112.number} for the police; ${n.gendarmerie.number} for the Royal Gendarmerie.`,
      },
      {
        strong: "Poisoning",
        text: ` — a household product, a medicine, a plant, gas fumes: the Moroccan Poison Control and Pharmacovigilance Centre answers on ${n.antiPoison.display} and ${n.antiPoison.alternate.display}, 24 hours a day, 7 days a week, with a doctor on the line. If the person has lost consciousness or is breathing badly, call the emergency services first.`,
      },
      {
        strong: "Anything that cannot wait until tomorrow but is not life-threatening",
        text: " — a temperature climbing at night, pain that keeps someone awake, an older person who cannot get to a practice: that is what a home doctor is for. The doctor comes to you, examines the person and decides on the spot what happens next, including referral to hospital if the examination calls for it.",
      },
    ],
    sayTitle: "What to say on the phone",
    say: [
      "Whichever number you dial, the same details save time: the exact address with a visible landmark — a mosque, a school, a pharmacy — the floor and the entry code, what happened and since when, the person's approximate age, and a number you can be called back on.",
      "Stay reachable after the call and, if you can, send someone to wait at the entrance of the building or residence. At night, when street numbers are hard to read, that is often what saves the most time.",
      "Save these numbers in your phone and write them down near the door, especially if you live with an older person or young children, or if someone else looks after them: a note on the wall avoids a search at the worst moment.",
    ],
    restTitle: "For everything else: a doctor at home",
    rest: (b, c, h, d, ni, cur) =>
      `${b} sends a doctor to your home in ${c}, ${h}. A consultation costs ${d} ${cur} during the day and at weekends, and ${ni} ${cur} at night and on public holidays; the fee that applies is confirmed on the phone before the visit.`,
    seePrices: "See our fees",
    garde: "On-call doctor at home",
    faq: [
      {
        question: "What is the ambulance number in Morocco?",
        answer: `If the person's life is in danger, ${n.protectionCivile.number} (Civil Protection) or ${n.samu.number} (SAMU). For a private ambulance in Casablanca and the nearby cities, ${PHONE}, 24/7, from ${AMBULANCE_FROM} MAD within Casablanca.`,
      },
      {
        question: "Does 112 work in Morocco?",
        answer: `Yes, it is given for the police, like ${n.police.number}. But it is not a single number for everything, as it is in Europe: for someone ill or injured, call ${n.samu.number} or ${n.protectionCivile.number}.`,
      },
      {
        question: "What is the fire brigade number in Morocco?",
        answer: `${n.protectionCivile.number}, the Civil Protection. The British and Canadian governments also give ${n.protectionCivile.alternate}.`,
      },
      {
        question: "What is the SAMU number in Morocco?",
        answer: `${n.samu.number}. The Civil Protection, which runs the fire brigade and ambulances, answers on ${n.protectionCivile.number}.`,
      },
      {
        question: "What is the police number in Morocco?",
        answer: `${n.police.number} or ${n.police112.number}; ${n.police.alternate} is also given. Outside towns, the Royal Gendarmerie answers on ${n.gendarmerie.number}.`,
      },
      {
        question: "Can a home doctor replace the SAMU?",
        answer: `No. In a life-threatening emergency, call ${n.samu.number} or ${n.protectionCivile.number}: a private home-doctor service does not replace them.`,
      },
      {
        question: "Who should I call for poisoning?",
        answer: `The Moroccan Poison Control and Pharmacovigilance Centre, on ${n.antiPoison.display} or ${n.antiPoison.alternate.display}, 24 hours a day, 7 days a week. If the person has lost consciousness or is breathing badly, call ${n.samu.number} or ${n.protectionCivile.number} first.`,
      },
    ],
    sourcesLead: "Numbers checked on 31 December 2026 against the following sources:",
  },
  ar: {
    crumb: "أرقام الطوارئ في المغرب",
    title: "أرقام الطوارئ في المغرب: رقم الإسعاف والشرطة والوقاية المدنية",
    metaTitle: `أرقام الطوارئ بالمغرب: رقم الإسعاف ${n.protectionCivile.number} و${n.samu.number}، الشرطة ${n.police.number} و${n.police112.number}`,
    description: `رقم الإسعاف في المغرب: ${n.protectionCivile.number} أو ${n.samu.number} إذا كانت الحياة في خطر. الشرطة: ${n.police.number} أو ${n.police112.number}. الدرك: ${n.gendarmerie.number}. إسعاف خاص في الدار البيضاء ابتداءً من ${AMBULANCE_FROM} درهم: ${phoneInArabic(PHONE, ".")}.`,
    lead: `مريض أو مصاب: ${n.samu.number} (الإسعاف الطبي SAMU) أو ${n.protectionCivile.number} (الوقاية المدنية، الإطفاء والإسعاف). الشرطة: ${n.police.number} أو ${n.police112.number}. خارج المدن: ${n.gendarmerie.number} (الدرك الملكي). هذه الأرقام العمومية متاحة في أي ساعة. هذا الموقع خدمة خاصة ولا يعوضها.`,
    ambulance: {
      title: "رقم الإسعاف في المغرب: العمومي أم الخاص؟",
      publicFirst: {
        strong: "حياة شخص في خطر",
        text: `: اتصل فورًا بالرقم ${n.protectionCivile.number} (الوقاية المدنية) أو ${n.samu.number} (الإسعاف الطبي SAMU). فهذه هي مصالح الإسعاف العمومية.`,
      },
      privateCase: {
        strong: "مريض يحتاج إلى نقل، ولو بشكل مستعجل، دون خطر مباشر على حياته",
        text: ": يمكن لسيارة إسعاف خاصة أن تأتي إليه، نحو المستشفى أو المصحة، أو بين مؤسستين، أو للعودة إلى المنزل.",
      },
      ours: (c) =>
        `تتنقل سيارات الإسعاف لدينا، وعددها ${ambulanceFleet.vehicles}، على مدار الساعة في ${c}. وداخل الدار البيضاء، يبدأ النقل من ${AMBULANCE_FROM} درهم. وعلى متنها: ${ambulanceFleet.crew.ar}. اتصل بنا: نخبرك بالمدة والسعر قبل الانطلاق.`,
      link: "سيارة إسعاف في الدار البيضاء: السعر والطاقم والتجهيزات",
    },
    numbersTitle: "متى تتصل بكل رقم",
    numbers: [
      {
        title: `الرقم ${n.police112.number} في المغرب: الشرطة`,
        text: `في أوروبا، يُستعمل الرقم 112 لكل حالات الطوارئ. أما في المغرب فلكل مصلحة رقمها، ويُذكر الرقم ${n.police112.number} للشرطة، مثل ${n.police.number}. ولمريض أو مصاب، اتصل بالرقم ${n.samu.number} أو ${n.protectionCivile.number}.`,
      },
      {
        title: `الرقم ${n.samu.number}: الإسعاف الطبي SAMU`,
        text: "هو الرقم الوطني والمجاني للمستعجلات الطبية، وقد بدأ العمل به سنة 2013. وهو رقم من يتنفس بصعوبة، أو فقد وعيه، أو يشكو من ألم شديد في الصدر.",
      },
      {
        title: `الرقم ${n.protectionCivile.number}: الوقاية المدنية`,
        text: `رجال الإطفاء وسيارات إسعافهم، في حالة حادث أو حريق أو إصابة. وتذكر الحكومتان البريطانية والكندية الرقم ${n.protectionCivile.alternate}: جرّبه إذا لم يشتغل الرقم ${n.protectionCivile.number} من هاتفك.`,
      },
      {
        title: `الرقم ${n.police.number}: الشرطة، داخل المدن`,
        text: `في حالة سرقة أو اعتداء أو خطر. وتذكر الحكومتان البريطانية والكندية الرقم ${n.police.alternate}: جرّبه إذا لم يشتغل الرقم ${n.police.number}.`,
      },
      {
        title: `الرقم ${n.gendarmerie.number}: الدرك الملكي، خارج المدن`,
        text: "على الطريق، أو في قرية، أو في البادية، فالدرك هو من يجب الاتصال به.",
      },
    ],
    labels: {
      samu: "الإسعاف الطبي SAMU",
      civil: "الوقاية المدنية",
      police: "الشرطة",
      gendarmerie: "الدرك الملكي",
      antiPoison: "المركز المغربي لمحاربة التسمم واليقظة الدوائية",
    },
    roles: [
      "المستعجلات الطبية",
      `الإطفاء، الإسعاف (يُذكر أيضًا: ${n.protectionCivile.alternate})`,
      `داخل المدن (يُذكر أيضًا: ${n.police.alternate})`,
      `الرقم الآخر للشرطة، إلى جانب ${n.police.number}`,
      "خارج المدن",
      "حالات التسمم — يجيب طبيب على مدار الساعة",
    ],
    whichTitle: "بأي رقم تتصل؟",
    which: [
      {
        strong: "شخص لم يعد يتنفس بشكل طبيعي، أو فقد وعيه، أو ينزف بغزارة، أو يشكو من ألم شديد في الصدر",
        text: `: اتصل بالرقم ${n.samu.number} (الإسعاف الطبي SAMU) أو ${n.protectionCivile.number} (الوقاية المدنية) دون انتظار. فهذه هي المصالح العمومية المخصصة للحالات التي تهدد الحياة، ولا تعوضها خدمة خاصة للطبيب في المنزل.`,
      },
      {
        strong: "حريق، أو حادث، أو شخص في خطر",
        text: `: الرقم ${n.protectionCivile.number} للوقاية المدنية، التي تضم الإطفاء والإسعاف؛ والرقم ${n.police.number} أو ${n.police112.number} للشرطة؛ والرقم ${n.gendarmerie.number} للدرك الملكي.`,
      },
      {
        strong: "حالة تسمم",
        text: ` — مادة منزلية، أو دواء، أو نبتة، أو استنشاق غاز: يجيب المركز المغربي لمحاربة التسمم واليقظة الدوائية على الرقمين ${phoneInArabic(n.antiPoison.display)} و${phoneInArabic(n.antiPoison.alternate.display)}، على مدار الساعة وطوال أيام الأسبوع، مع طبيب على الخط. وإذا فقد الشخص وعيه أو كان يتنفس بصعوبة، فيجب الاتصال بمصالح الإسعاف أولًا.`,
      },
      {
        strong: "كل ما لا يمكنه الانتظار إلى الغد دون أن يهدد الحياة",
        text: " — حرارة ترتفع ليلًا، أو ألم يمنع من النوم، أو شخص مسن لا يستطيع التنقل إلى العيادة: هذا هو دور الطبيب في المنزل. يتنقل إليك، ويفحص الشخص، ويقرر على عين المكان ما يلي، بما في ذلك التوجيه إلى المستشفى إذا استدعى الفحص ذلك.",
      },
    ],
    sayTitle: "ما الذي تقوله عبر الهاتف",
    say: [
      "أيًا كان الرقم الذي تتصل به، فإن المعلومات نفسها توفر الوقت: العنوان بالضبط مع معلم ظاهر — مسجد، أو مدرسة، أو صيدلية — والطابق ورمز الدخول، وما الذي حدث ومنذ متى، والعمر التقريبي للشخص، ورقم يمكن الاتصال بك عليه.",
      "ابقَ متاحًا بعد المكالمة، وإن أمكن، أرسل شخصًا لينتظر عند مدخل العمارة أو الإقامة. ففي الليل، حين تصعب قراءة أرقام الشوارع، غالبًا ما يكون هذا هو ما يوفر أكبر قدر من الوقت.",
      "احفظ هذه الأرقام في هاتفك ودوّنها قرب الباب، خاصة إذا كنت تعيش مع شخص مسن أو أطفال صغار، أو إذا كان شخص آخر يعتني بهم: فورقة معلقة تغني عن البحث في أسوأ لحظة.",
    ],
    restTitle: "لكل ما عدا ذلك: طبيب في المنزل",
    rest: (b, c, h, d, ni, cur) =>
      `ترسل ${b} طبيبًا إلى منزلك في ${c}، ${h}. تكلف الاستشارة ${d} ${cur} في النهار ونهاية الأسبوع، و${ni} ${cur} في الليل وأيام العطل؛ ونؤكد السعر المطبق عبر الهاتف قبل الزيارة.`,
    seePrices: "الاطلاع على الأسعار",
    garde: "طبيب المداومة في المنزل",
    faq: [
      {
        question: "ما هو رقم الإسعاف في المغرب؟",
        answer: `إذا كانت حياة الشخص في خطر، فالرقم ${n.protectionCivile.number} (الوقاية المدنية) أو ${n.samu.number} (الإسعاف الطبي SAMU). ولسيارة إسعاف خاصة في الدار البيضاء والمدن المجاورة، الرقم ${phoneInArabic(PHONE)}، على مدار الساعة، ابتداءً من ${AMBULANCE_FROM} درهم داخل الدار البيضاء.`,
      },
      {
        question: "هل يشتغل الرقم 112 في المغرب؟",
        answer: `نعم، ويُذكر للاتصال بالشرطة، مثل ${n.police.number}. لكنه ليس رقمًا موحدًا لكل الحالات كما في أوروبا: لمريض أو مصاب، اتصل بالرقم ${n.samu.number} أو ${n.protectionCivile.number}.`,
      },
      {
        question: "ما هو رقم المطافئ في المغرب؟",
        answer: `الرقم ${n.protectionCivile.number}، وهو رقم الوقاية المدنية. وتذكر الحكومتان البريطانية والكندية أيضًا الرقم ${n.protectionCivile.alternate}.`,
      },
      {
        question: "ما هو رقم الإسعاف الطبي SAMU في المغرب؟",
        answer: `الرقم ${n.samu.number}. وتجيب الوقاية المدنية، التي تضم الإطفاء والإسعاف، على الرقم ${n.protectionCivile.number}.`,
      },
      {
        question: "ما هو رقم الشرطة في المغرب؟",
        answer: `الرقم ${n.police.number} أو ${n.police112.number}، ويُذكر أيضًا الرقم ${n.police.alternate}. وخارج المدن، يجيب الدرك الملكي على الرقم ${n.gendarmerie.number}.`,
      },
      {
        question: "هل يمكن للطبيب في المنزل أن يعوض الإسعاف الطبي SAMU؟",
        answer: `لا. في حالة تهدد الحياة، اتصل بالرقم ${n.samu.number} أو ${n.protectionCivile.number}: فخدمة الطبيب في المنزل الخاصة لا تعوضها.`,
      },
      {
        question: "بمن أتصل في حالة التسمم؟",
        answer: `بالمركز المغربي لمحاربة التسمم واليقظة الدوائية، على الرقم ${phoneInArabic(n.antiPoison.display)} أو ${phoneInArabic(n.antiPoison.alternate.display)}، على مدار الساعة وطوال أيام الأسبوع. وإذا فقد الشخص وعيه أو كان يتنفس بصعوبة، فاتصل أولًا بالرقم ${n.samu.number} أو ${n.protectionCivile.number}.`,
      },
    ],
    sourcesLead: "تم التحقق من الأرقام بتاريخ 31 دجنبر 2026 لدى المصادر التالية:",
  },
};

export function numerosUrgenceMetadata(locale: Locale = "fr"): Metadata {
  const x = EMERGENCY[locale];
  return pageMetadata({
    title: x.metaTitle,
    description: x.description,
    path: paths.numerosUrgence(),
    locale,
  });
}

export function NumerosUrgencePage({ locale = "fr" }: { locale?: Locale }) {
  const { content, t, L } = common(locale);
  const x = EMERGENCY[locale];
  const { business, cities, pricing } = content;
  const cityNames = inlineList[locale](cities.map((c) => c.name));
  const linkClass = "font-semibold text-primary underline underline-offset-2";
  const tiles = [
    { entry: n.samu, label: x.labels.samu },
    { entry: n.protectionCivile, label: x.labels.civil },
    { entry: n.police, label: x.labels.police },
    { entry: n.police112, label: x.labels.police },
    { entry: n.gendarmerie, label: x.labels.gendarmerie },
    { entry: n.antiPoison, label: x.labels.antiPoison },
  ].map((tile, i) => ({ ...tile, role: x.roles[i] }));

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Crumbs locale={locale} label={x.crumb} path={paths.numerosUrgence()} />
      <h1 className="mt-2 text-3xl font-bold text-ink">{x.title}</h1>
      <Lead>{locale === "fr" ? frenchSpacing(x.lead) : x.lead}</Lead>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map(({ entry, label, role }) => (
          <li key={entry.number}>
            <a
              href={`tel:${entry.number}`}
              data-tap="secours"
              className="flex h-full flex-col rounded-xl border-2 border-primary bg-surface px-5 py-4 no-underline transition-colors hover:bg-primary-tint"
            >
              <span className="self-start text-4xl font-black tabular-nums tracking-tight text-primary" dir="ltr">
                {entry.display}
              </span>
              <span className="mt-1 font-bold text-ink">{label}</span>
              <span className="mt-0.5 text-sm text-ink-muted">{role}</span>
            </a>
          </li>
        ))}
      </ul>

      <Section title={x.ambulance.title} tone="panel">
        <div className="grid max-w-[68ch] gap-4 text-ink">
          {[x.ambulance.publicFirst, x.ambulance.privateCase].map((c) => (
            <p key={c.strong}>
              <strong>{c.strong}</strong>
              {c.text}
            </p>
          ))}
          <p>{x.ambulance.ours(cityNames)}</p>
        </div>
        <div className="mt-4 max-w-sm">
          <CallButton
            locale={locale}
            phoneDisplay={business.phoneDisplay}
            phoneHref={business.phoneHref}
            tap="numeros-urgence-ambulance"
          />
        </div>
        <p className="mt-4 text-sm">
          <Link href={L(paths.serviceCity("ambulance", "casablanca"))} prefetch={false} className={linkClass}>
            {x.ambulance.link}
          </Link>
        </p>
      </Section>

      <Section title={x.numbersTitle}>
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {x.numbers.map((entry) => (
            <div key={entry.title}>
              <h3 className="text-lg font-bold text-ink">{entry.title}</h3>
              <p className="mt-1 text-ink-muted">{entry.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={x.whichTitle}>
        <div className="grid max-w-[68ch] gap-4 text-ink">
          {x.which.map((w) => (
            <p key={w.strong}>
              <strong>{w.strong}</strong>
              {w.text}
            </p>
          ))}
        </div>
      </Section>

      <Section title={x.sayTitle}>
        <div className="grid max-w-[68ch] gap-4 text-ink">
          {x.say.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section title={x.restTitle} tone="panel">
        <p className="max-w-[68ch] text-ink">
          {x.rest(
            business.legalName,
            cityNames,
            t.hoursProse,
            pricing.tiers[0]?.amountMad ?? "",
            pricing.tiers[1]?.amountMad ?? "",
            t.currency
          )}
        </p>
        <div className="mt-4 max-w-sm">
          <CallButton locale={locale} phoneDisplay={business.phoneDisplay} phoneHref={business.phoneHref} tap="numeros-urgence" />
        </div>
        <p className="mt-4 text-sm">
          <Link href={L(paths.tarifs())} prefetch={false} className={linkClass}>
            {x.seePrices}
          </Link>{" "}
          ·{" "}
          <Link href={L(paths.situation("medecin-de-garde"))} prefetch={false} className={linkClass}>
            {x.garde}
          </Link>
        </p>
      </Section>

      <RelatedGuides locale={locale} path={paths.numerosUrgence()} />

      <FaqBlock locale={locale} entries={x.faq} />

      <Section title={locale === "ar" ? "المصادر" : "Sources"}>
        <p className="text-sm text-ink-muted">{x.sourcesLead}</p>
        <ul className="mt-2 grid gap-1 text-sm" dir="auto">
          {EMERGENCY_SOURCES.map((s) => (
            <li key={s.url} lang={s.lang ?? "fr"}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
