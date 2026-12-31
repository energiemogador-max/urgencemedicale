/** The parts of chat.js that scripts/validate-assistant.ts checks (see chat-path.d.ts for why this file exists). */
export function hasRedFlag(text: string): boolean;
export function isNumberQuestion(text: string): boolean;
export function languageOf(text: string, locale: string): string;
