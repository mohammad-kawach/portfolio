import english from "./locales/en/translation.json";
import german from "./locales/de/translation.json";

export type TranslationKey = keyof typeof english;
export type Language = "en" | "de" | "ar";

export const defaultLanguage = "en";
export const selectableLanguages = [
  { code: "en", label: "SwitchToEnglish" },
  { code: "de", label: "SwitchToGerman" },
] as const satisfies readonly { code: Language; label: TranslationKey }[];

const germanMessages: Partial<Record<TranslationKey, string>> = german;

export function isTranslationKey(key: string): key is TranslationKey {
  return Object.hasOwn(english, key);
}

export function getLanguage(value: string | null): Language {
  return value === "de" || value === "ar" ? value : defaultLanguage;
}

export function translate(
  key: TranslationKey,
  language: Language = defaultLanguage,
): string {
  return (language === "de" ? germanMessages[key] : undefined) ?? english[key];
}

export const translatedAttributes = [
  "alt",
  "aria-label",
  "placeholder",
  "title",
] as const;

export function translatedAttribute(
  attribute: (typeof translatedAttributes)[number],
  key: TranslationKey,
) {
  return { [attribute]: translate(key), [`data-i18n-${attribute}`]: key };
}
