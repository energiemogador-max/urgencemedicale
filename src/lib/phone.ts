/**
 * Turns `content.business.whatsappNumber` (e.g. "+212600000000") into a
 * wa.me click-to-chat link. WhatsApp is its own field in content/business.ts,
 * separate from phoneHref — the operator may route it to a different line
 * than the call number.
 */
export function toWhatsAppHref(whatsappNumber: string): string {
  return `https://wa.me/${whatsappNumber.replace(/\D/g, "")}`;
}

/**
 * A phone number written inside an Arabic sentence, title or description.
 *
 * Right-to-left text lays the groups of "06 04 22 77 30" out one by one from
 * the right, so people read "30 77 22 04 06". Found on 2026-12-31 in the
 * answers, the page titles and the poison centre's number of the Arabic pages.
 * A no-break space or a dot counts as part of the number (Unicode bidi class
 * CS) and keeps it in one piece, left to right. The dot is for text that
 * leaves our pages (titles, descriptions): a search engine may turn the
 * no-break space back into a plain one.
 *
 * An element that holds nothing but a number uses dir="ltr" instead.
 * scripts/validate-rtl-numbers.ts fails the build if one slips through.
 */
export function phoneInArabic(display: string, joiner: "\u00a0" | "." = "\u00a0"): string {
  return display.replace(/ /g, joiner);
}
