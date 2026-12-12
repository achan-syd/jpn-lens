export const LANGUAGES = ['en', 'ja'] as const;

export type LanguageID = (typeof LANGUAGES)[number];

export const LANGUAGE_MAPPING: Record<LanguageID, string> = {
  en: 'English',
  ja: 'Japanese',
};

export const DEFAULT_NATIVE_LANGUAGE: LanguageID = 'en';
export const DEFAULT_TARGET_LANGUAGE: LanguageID = 'ja';
