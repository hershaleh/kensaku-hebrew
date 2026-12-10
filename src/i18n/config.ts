import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import enCommon from "../locales/en/common.json";
import enSearch from "../locales/en/search.json";
import enHome from "../locales/en/home.json";
import enResults from "../locales/en/results.json";
import enDetails from "../locales/en/details.json";
import enHelp from "../locales/en/help.json";
import enSettings from "../locales/en/settings.json";
import enSetup from "../locales/en/setup.json";
import enErrors from "../locales/en/errors.json";
import enWhatsNew from "../locales/en/whatsNew.json";

import zhCommon from "../locales/zh/common.json";
import zhSearch from "../locales/zh/search.json";
import zhHome from "../locales/zh/home.json";
import zhResults from "../locales/zh/results.json";
import zhDetails from "../locales/zh/details.json";
import zhHelp from "../locales/zh/help.json";
import zhSettings from "../locales/zh/settings.json";
import zhSetup from "../locales/zh/setup.json";
import zhErrors from "../locales/zh/errors.json";
import zhWhatsNew from "../locales/zh/whatsNew.json";

import ruCommon from "../locales/ru/common.json";
import ruSearch from "../locales/ru/search.json";
import ruHome from "../locales/ru/home.json";
import ruResults from "../locales/ru/results.json";
import ruDetails from "../locales/ru/details.json";
import ruHelp from "../locales/ru/help.json";
import ruSettings from "../locales/ru/settings.json";
import ruSetup from "../locales/ru/setup.json";
import ruErrors from "../locales/ru/errors.json";
import ruWhatsNew from "../locales/ru/whatsNew.json";

import heCommon from "../locales/he/common.json";
import heSearch from "../locales/he/search.json";
import heHome from "../locales/he/home.json";
import heResults from "../locales/he/results.json";
import heDetails from "../locales/he/details.json";
import heHelp from "../locales/he/help.json";
import heSettings from "../locales/he/settings.json";
import heSetup from "../locales/he/setup.json";
import heErrors from "../locales/he/errors.json";
import heWhatsNew from "../locales/he/whatsNew.json";

export const SUPPORTED_LANGUAGES = {
  en: "English",
  zh: "中文",
  ru: "Русский",
  he: "עברית",
} as const;

export type SupportedLanguage = keyof typeof SUPPORTED_LANGUAGES;

const resources = {
  en: {
    common: enCommon,
    search: enSearch,
    home: enHome,
    results: enResults,
    details: enDetails,
    help: enHelp,
    settings: enSettings,
    setup: enSetup,
    errors: enErrors,
    whatsNew: enWhatsNew,
  },
  zh: {
    common: zhCommon,
    search: zhSearch,
    home: zhHome,
    results: zhResults,
    details: zhDetails,
    help: zhHelp,
    settings: zhSettings,
    setup: zhSetup,
    errors: zhErrors,
    whatsNew: zhWhatsNew,
  },
  ru: {
    common: ruCommon,
    search: ruSearch,
    home: ruHome,
    results: ruResults,
    details: ruDetails,
    help: ruHelp,
    settings: ruSettings,
    setup: ruSetup,
    errors: ruErrors,
    whatsNew: ruWhatsNew,
  },
  he: {
    common: heCommon,
    search: heSearch,
    home: heHome,
    results: heResults,
    details: heDetails,
    help: heHelp,
    settings: heSettings,
    setup: heSetup,
    errors: heErrors,
    whatsNew: heWhatsNew,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    supportedLngs: Object.keys(SUPPORTED_LANGUAGES),
    // Browsers report "zh-CN"/"zh-TW"; both should match the "zh" bundle.
    load: "languageOnly",
    defaultNS: "common",
    ns: [
      "common",
      "search",
      "home",
      "results",
      "details",
      "help",
      "settings",
      "setup",
      "errors",
      "whatsNew",
    ],
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      // The hook owns persistence: writing here too would turn "Auto" into a
      // frozen detected language on the next launch.
      caches: [],
      lookupLocalStorage: "kensaku.language",
    },
    react: { useSuspense: false },
  });

export default i18n;
