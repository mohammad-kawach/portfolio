import arabic from "./locales/ar/translation.json";
import english from "./locales/en/translation.json";
import german from "./locales/de/translation.json";

export type TranslationKey = keyof typeof english;
export type ContentLabel = string | { label: TranslationKey };

export const defaultLanguage = "en";
export const selectableLanguages = [
  { code: "en", label: "English", direction: "ltr" },
  { code: "de", label: "Deutsch", direction: "ltr" },
  { code: "ar", label: "العربية", direction: "rtl" },
] as const;

export type Language = (typeof selectableLanguages)[number]["code"];

const messages: Record<Language, Record<TranslationKey, string>> = {
  en: english,
  de: german,
  ar: arabic,
};

export function isTranslationKey(key: string): key is TranslationKey {
  return Object.hasOwn(english, key);
}

export function getLanguage(
  value: string | null | undefined,
): Language | undefined {
  const primaryTag = value?.toLowerCase().split("-")[0];
  return selectableLanguages.find(({ code }) => code === primaryTag)?.code;
}

export function getDirection(language: Language) {
  return (
    selectableLanguages.find(({ code }) => code === language)?.direction ??
    "ltr"
  );
}

export function translate(
  key: TranslationKey,
  language: Language = defaultLanguage,
): string {
  return messages[language][key];
}

export const translatedAttributes = [
  "alt",
  "aria-label",
  "placeholder",
  "title",
] as const;

export function translatedAttribute<
  A extends (typeof translatedAttributes)[number],
>(attribute: A, key: TranslationKey) {
  return {
    [attribute]: translate(key),
    [`data-i18n-${attribute}`]: key,
  } as Record<A | `data-i18n-${A}`, string>;
}
