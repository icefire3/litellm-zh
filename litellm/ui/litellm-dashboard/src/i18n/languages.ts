import { getLocalStorageItem, setLocalStorageItem } from "@/utils/localStorageUtils";

import { DEFAULT_LANGUAGE, INITIAL_LANGUAGE } from "./defaultLanguage";

export type Messages = { readonly [key: string]: string | Messages };
export type Locales = ReadonlyMap<string, () => Promise<Messages>>;
export type LanguageStore = { readonly read: () => string | null; readonly write: (language: string) => void };

export const LANGUAGE_STORAGE_KEY = "litellm_language";

export const LOCALES: Locales = new Map([
  ["zh-CN", () => import("./locales/zh-CN.json").then((module) => module.default)],
]);

export const browserLanguageStore: LanguageStore = {
  read: () => getLocalStorageItem(LANGUAGE_STORAGE_KEY),
  write: (language) => setLocalStorageItem(LANGUAGE_STORAGE_KEY, language),
};

export const resolveLanguage = (stored: string | null, locales: Locales, preferred: readonly string[] = []): string => {
  if (stored !== null && locales.has(stored)) return stored;
  const browserMatch = preferred.find((language) => locales.has(language));
  if (browserMatch) return browserMatch;
  return locales.has(INITIAL_LANGUAGE) ? INITIAL_LANGUAGE : DEFAULT_LANGUAGE;
};

export const browserLanguages = (): readonly string[] =>
  typeof navigator === "undefined"
    ? []
    : [...new Set([navigator.language, ...navigator.languages])].filter((language) => language !== "");

export const supportedLanguages = (locales: Locales): readonly string[] => [
  ...new Set([...(locales.has(INITIAL_LANGUAGE) ? [INITIAL_LANGUAGE] : []), DEFAULT_LANGUAGE, ...locales.keys()]),
];

const displayName = (language: string, displayLanguage: string): string =>
  new Intl.DisplayNames([displayLanguage], { type: "language" }).of(language) ?? language;

export const nativeName = (language: string): string => {
  const name = displayName(language, language);
  return name.charAt(0).toLocaleUpperCase(language) + name.slice(1);
};

export const englishName = (language: string): string => displayName(language, DEFAULT_LANGUAGE);
