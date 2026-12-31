import { EMERGENCY_NUMBERS } from "@/lib/emergency";
import Link from "next/link";
import type { City, Service, Specialty, Situation } from "@content/schema";
import { CrescentMark } from "@/components/CrescentMark";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { toWhatsAppHref } from "@/lib/phone";
import { paths } from "@/lib/urls";
import { localizedPath, type Locale } from "@/lib/i18n";
import { dict } from "@/lib/dictionaries";
import { business } from "@content/business";

/**
 * Navy footer, bookending the hero so the page closes deliberately.
 *
 * Two things were wrong with the previous version, recorded so they don't
 * come back:
 *
 * 1. It tiled the crescent as a 72px background texture. That path was
 *    malformed (see the crescent block in globals.css), so what actually
 *    tiled was a lopsided blob, repeated a few hundred times. The crescent
 *    now appears exactly twice — once in the brand lockup, once as a single
 *    large watermark bleeding off the right edge — at sizes where the shape
 *    is legible.
 * 2. Every colour was white-at-N%. Alpha text over a dark ground is fragile:
 *    if the declaration doesn't apply, links fall back to the base
 *    `a { color: var(--color-primary) }` — navy on navy — and body text to
 *    `--color-ink`, near-black on navy. Both vanish. Everything here now uses
 *    the solid `--color-on-primary*` tokens, which cannot fail that way and
 *    are pinned at 15.2:1 / 7.9:1 / 5.8:1 against the navy ground.
 *
 * `shrink-0` is load-bearing, not decoration. As a flex item of the body
 * column, this footer's `overflow-hidden` sets its automatic minimum height
 * to 0 (the flexbox `min-height: auto` floor applies only to items with
 * `overflow: visible`). Without `shrink-0` — or without body sizing to its
 * content, which globals.css now also fixes — the footer collapses to zero
 * height and disappears entirely. Both guards stay: either alone is enough,
 * and the failure they prevent is silent.
 *
 * It also carries the site's internal-link graph (Phase 8) — every city,
 * specialty, situation and service page is reachable from any page, which is
 * what lets the deeper spoke pages accumulate links.
 */
export function SiteFooter({
  locale = "fr",
  legalName,
  address,
  phoneDisplay,
  phoneHref,
  whatsappNumber,
  cities,
  specialties,
  situations,
  services,
  cityLinks,
}: {
  locale?: Locale;
  legalName: string;
  address: { street: string; city: string; postalCode: string; region: string };
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  hoursOpen?: string;
  cities: City[];
  specialties: Specialty[];
  situations: Situation[];
  services: Service[];
  /** The main city's service pages (see SiteChrome), already localized. */
  cityLinks?: { title: string; links: { href: string; label: string }[] };
}) {
  const t = dict(locale);
  const L = (p: string) => localizedPath(p, locale);
  const linkClass = "text-on-primary-muted no-underline transition-colors hover:text-on-primary hover:underline";
  const headingClass = "text-sm font-bold uppercase tracking-[0.1em] text-primary-bright";

  return (
    <footer className="defer-render relative mt-20 shrink-0 overflow-hidden bg-primary text-on-primary">
      {/* Brand red hairline — the one place the accent appears down here. */}
      <div aria-hidden="true" className="h-1 w-full bg-call" />

      {/* One large crescent instead of a repeating tile. Sits behind the
          content, clipped by the footer, hidden from assistive tech. */}
      <CrescentMark className="pointer-events-none absolute -end-16 -top-10 h-72 w-72 text-white/[0.04] sm:-end-8 sm:h-96 sm:w-96" />

      <div className="relative mx-auto max-w-5xl px-4 py-14">
        {/* --- Brand + direct actions -------------------------------------- */}
        <div className="flex flex-col gap-6 border-b border-white/15 pb-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <CrescentMark className="h-8 w-8 shrink-0 text-primary-bright" />
              <span className="brand-latin text-xl font-black uppercase tracking-tight text-on-primary" dir="ltr">
                {legalName}
              </span>
            </div>
            <p className="mt-3 max-w-md text-on-primary-muted">{t.footer.tagline(t.hoursProse)}</p>
          </div>

          {/* The footer is the last chance to convert on a long page — on an
              emergency service the number belongs here as an action, not as a
              line of text. */}
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            <a
              href={`tel:${phoneHref}`}
              data-tap="pied"
              className="flex items-center gap-3 rounded-xl bg-call px-5 py-3 no-underline transition-colors hover:bg-call-dark"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4 text-call">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1L6.6 10.8z" />
                </svg>
              </span>
              <span className="leading-tight">
                <span className="block text-[0.65rem] font-bold uppercase tracking-[0.12em] text-white">
                  {t.call.callNow}
                </span>
                <span className="block text-lg font-black tabular-nums text-white" dir="ltr">
                  {phoneDisplay}
                </span>
              </span>
            </a>
            <WhatsAppButton
              href={toWhatsAppHref(whatsappNumber)}
              tap="pied"
              locale={locale}
              className="justify-center rounded-xl"
            />
          </div>
        </div>

        {/* --- Link graph --------------------------------------------------- */}
        {cityLinks && (
          <section className="mt-12">
            <h2 className={headingClass}>{cityLinks.title}</h2>
            <ul className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
              {cityLinks.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} prefetch={false} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {/*
            Specialties and services share a column rather than the footer
            going to five: five columns at max-w-5xl leaves each too narrow
            for names like "Ambulance et transport médicalisé".
          */}
          <div className="space-y-8">
            <section>
              <h2 className={headingClass}>{t.nav.specialties}</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {specialties.map((s) => (
                  <li key={s.slug}>
                    <Link href={L(paths.specialtyHub(s.slug))} prefetch={false} className={linkClass}>
                      {t.specialtyAtHome(s.name)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className={headingClass}>{t.nav.services}</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={L(paths.service(s.slug))} prefetch={false} className={linkClass}>
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section>
            <h2 className={headingClass}>{t.nav.cities}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link href={L(paths.cityHub(c.slug))} prefetch={false} className={linkClass}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={headingClass}>{t.nav.situations}</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {situations.map((s) => (
                <li key={s.slug}>
                  <Link href={L(paths.situation(s.slug))} prefetch={false} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={headingClass}>{t.footer.office}</h2>
            <address className="mt-4 text-sm not-italic leading-relaxed text-on-primary-muted">
              {address.street}
              <br />
              {address.postalCode} {address.city}
              <br />
              {address.region}
            </address>
            {/* The Google listing, next to the address it describes: visible on
                every page, and the same name, address and phone as the profile. */}
            {(business.profiles[0] || business.reviewUrl) && (
              <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                {business.profiles[0] && (
                  <a href={business.profiles[0]} target="_blank" rel="noopener noreferrer" className="font-semibold text-on-primary underline">
                    {t.reviews.googleListing}
                  </a>
                )}
                {business.reviewUrl && (
                  <a href={business.reviewUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-on-primary underline">
                    {t.reviews.leaveReview}
                  </a>
                )}
              </p>
            )}
            {business.otherLocations.map((l) => (
              <div key={l.id} className="mt-5 text-sm">
                <p className="font-bold text-on-primary">{t.footer.otherLocation}</p>
                <p className="mt-1 text-on-primary-muted">{l.area[locale]}</p>
                <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                  <a href={l.profileUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-on-primary underline">
                    {t.reviews.googleListing}
                  </a>
                  {l.reviewUrl && (
                    <a href={l.reviewUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-on-primary underline">
                      {t.reviews.leaveReview}
                    </a>
                  )}
                </p>
              </div>
            ))}
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { href: paths.aPropos(), label: t.nav.about },
                { href: paths.nosMedecins(), label: t.nav.doctors },
                { href: paths.tarifs(), label: t.nav.prices },
                { href: paths.contact(), label: t.nav.contact },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={L(l.href)} prefetch={false} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* --- Disclaimer bar ------------------------------------------------- */}
      <div className="relative border-t border-white/15 bg-primary-dark">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-5 text-xs text-on-primary-faint sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl">
            {t.footer.disclaimerStart}{" "}
            <a
              href={`tel:${EMERGENCY_NUMBERS.samu.number}`}
              data-tap="secours"
              className="font-bold text-on-primary underline"
            >
              {EMERGENCY_NUMBERS.samu.number}
            </a>{" "}
            ({t.footer.samu}) {t.footer.or}{" "}
            <a
              href={`tel:${EMERGENCY_NUMBERS.protectionCivile.number}`}
              data-tap="secours"
              className="font-bold text-on-primary underline"
            >
              {EMERGENCY_NUMBERS.protectionCivile.number}
            </a>{" "}
            ({t.footer.civil}).{" "}
            <Link href={L(paths.numerosUrgence())} prefetch={false} className="text-on-primary underline">
              {t.footer.allNumbers}
            </Link>{" · "}
            <Link href={L(paths.pharmacieGarde())} prefetch={false} className="text-on-primary underline">
              {t.footer.pharmacieGarde}
            </Link>{" · "}
            <Link href={L(paths.assistantIa())} prefetch={false} className="text-on-primary underline">
              {t.footer.assistantIa}
            </Link>
            {locale === "fr" && (
              <>
                {" · "}
                <Link href={paths.blogIndex()} prefetch={false} className="text-on-primary underline">
                  Conseils pratiques
                </Link>
              </>
            )}
          </p>
          <p className="shrink-0">
            © {new Date().getFullYear()} <span dir="ltr">{legalName}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
