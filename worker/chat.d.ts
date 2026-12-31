/** The parts of chat.js that scripts/validate-assistant.ts checks (see chat-path.d.ts for why this file exists). */
export const FACTS: Record<
  "dayPrice" | "nightPrice" | "ambulancePrice" | "nurseVisit" | "stayInDay" | "stayInNight",
  string
>;
export function hasRedFlag(text: string): boolean;
export function isNumberQuestion(text: string): boolean;
export function asksForAPrice(text: string): boolean;
export function visibleText(content: string | null | undefined): string;
export function languageOf(text: string, locale: string): string;
