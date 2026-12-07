import {
  getLanguage,
  isTranslationKey,
  translate,
  translatedAttributes,
  type Language,
  type TranslationKey,
} from "../i18n";

function readPreference(key: "language" | "theme"): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key: "language" | "theme", value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The change still applies to the current page when storage is disabled.
  }
}

export function setMessage(element: HTMLElement, key: TranslationKey) {
  element.dataset.i18n = key;
  element.textContent = translate(
    key,
    getLanguage(document.documentElement.lang),
  );
}

function applyLanguage(language: Language) {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  for (const element of document.querySelectorAll<HTMLElement>("[data-i18n]")) {
    const key = element.dataset.i18n ?? "";
    if (isTranslationKey(key)) element.textContent = translate(key, language);
  }

  for (const attribute of translatedAttributes) {
    for (const element of document.querySelectorAll(
      `[data-i18n-${attribute}]`,
    )) {
      const key = element.getAttribute(`data-i18n-${attribute}`) ?? "";
      if (isTranslationKey(key))
        element.setAttribute(attribute, translate(key, language));
    }
  }

  for (const container of document.querySelectorAll<HTMLElement>(
    "[data-i18n-paragraphs]",
  )) {
    const key = container.dataset.i18nParagraphs ?? "";
    if (!isTranslationKey(key)) continue;
    const paragraphs = translate(key, language).split("\n\n");
    container.replaceChildren(
      ...paragraphs.map((text) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        return paragraph;
      }),
    );
  }
}

export function initPreferences() {
  const toggle = document.querySelector<HTMLInputElement>(
    "[data-theme-toggle]",
  );
  const themeLabel = document.querySelector("[data-theme-label]");
  const languageButton = document.querySelector<HTMLButtonElement>(
    '[aria-controls="language-options"]',
  );
  const menu = document.getElementById("language-options");
  const languageOptions =
    document.querySelectorAll<HTMLButtonElement>("[data-language]");

  const applyTheme = (dark: boolean) => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    const key = dark ? "SwitchToLightTheme" : "SwitchToDarkTheme";
    const label = translate(key, getLanguage(document.documentElement.lang));
    if (toggle) {
      toggle.checked = dark;
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("data-i18n-aria-label", key);
    }
    themeLabel?.setAttribute("title", label);
    themeLabel?.setAttribute("data-i18n-title", key);
  };

  const selectLanguage = (language: Language) => {
    applyLanguage(language);
    for (const option of languageOptions) {
      option.setAttribute(
        "aria-pressed",
        String(option.dataset.language === language),
      );
    }
  };

  selectLanguage(getLanguage(readPreference("language")));
  applyTheme(readPreference("theme") === "dark");
  toggle?.addEventListener("change", () => {
    applyTheme(toggle.checked);
    savePreference("theme", toggle.checked ? "dark" : "light");
  });

  if (!languageButton || !menu) return;
  const setMenuOpen = (open: boolean) => {
    menu.hidden = !open;
    languageButton.setAttribute("aria-expanded", String(open));
  };
  languageButton.addEventListener("click", () =>
    setMenuOpen(menu.hasAttribute("hidden")),
  );
  for (const option of languageOptions) {
    option.addEventListener("click", () => {
      const language = getLanguage(option.dataset.language ?? null);
      selectLanguage(language);
      savePreference("language", language);
      setMenuOpen(false);
      languageButton.focus();
    });
  }
  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
      languageButton.focus();
    }
  });
}
