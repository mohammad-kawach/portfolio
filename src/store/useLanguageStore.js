import { create } from "zustand";

const useLanguageStore = create((set) => {
  const storedLanguage = localStorage.getItem("language") || "en";

  return {
    language: storedLanguage,
    toggleLanguage: (lang) => {
      localStorage.setItem("language", lang);
      set({ language: lang });
    },
  };
});

export default useLanguageStore;
