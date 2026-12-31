import { arList, enList, frList } from "@content/ambulance";
import type { Locale } from "@/lib/i18n";

/** A list inside a sentence, in the page's language: "a, b et c". */
export const inlineList: Record<Locale, (items: readonly string[]) => string> = { fr: frList, en: enList, ar: arList };
