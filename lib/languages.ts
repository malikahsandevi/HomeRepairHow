/**
 * Languages offered in the header picker.
 *
 * Translation is machine translation by Google (website translate
 * element, loaded lazily — see components/LanguagePicker.tsx).
 * English is the original and the canonical version for SEO; the
 * translated views are a reading aid only, so there is deliberately
 * no hreflang for machine-translated variants.
 *
 * `code` is the Google Translate language code used in the googtrans
 * cookie and the translate element. `htmlLang` is the BCP-47 tag set
 * on <html lang> (differs only where Google uses a legacy code).
 */
export interface SiteLanguage {
  code: string;
  htmlLang: string;
  /** Name in English (search + fallback label). */
  name: string;
  /** Name in the language itself (what the picker shows). */
  native: string;
  rtl?: boolean;
}

export const LANGUAGES: SiteLanguage[] = [
  { code: 'en', htmlLang: 'en', name: 'English', native: 'English' },
  { code: 'ur', htmlLang: 'ur', name: 'Urdu', native: 'اردو', rtl: true },
  { code: 'hi', htmlLang: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'ar', htmlLang: 'ar', name: 'Arabic', native: 'العربية', rtl: true },
  { code: 'es', htmlLang: 'es', name: 'Spanish', native: 'Español' },
  { code: 'fr', htmlLang: 'fr', name: 'French', native: 'Français' },
  { code: 'de', htmlLang: 'de', name: 'German', native: 'Deutsch' },
  { code: 'pt', htmlLang: 'pt', name: 'Portuguese', native: 'Português' },
  { code: 'ru', htmlLang: 'ru', name: 'Russian', native: 'Русский' },
  { code: 'zh-CN', htmlLang: 'zh-CN', name: 'Chinese (Simplified)', native: '简体中文' },
  { code: 'zh-TW', htmlLang: 'zh-TW', name: 'Chinese (Traditional)', native: '繁體中文' },
  { code: 'ja', htmlLang: 'ja', name: 'Japanese', native: '日本語' },
  { code: 'ko', htmlLang: 'ko', name: 'Korean', native: '한국어' },
  { code: 'it', htmlLang: 'it', name: 'Italian', native: 'Italiano' },
  { code: 'nl', htmlLang: 'nl', name: 'Dutch', native: 'Nederlands' },
  { code: 'tr', htmlLang: 'tr', name: 'Turkish', native: 'Türkçe' },
  { code: 'fa', htmlLang: 'fa', name: 'Persian', native: 'فارسی', rtl: true },
  { code: 'bn', htmlLang: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'ta', htmlLang: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'te', htmlLang: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'mr', htmlLang: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'pa', htmlLang: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'ps', htmlLang: 'ps', name: 'Pashto', native: 'پښتو', rtl: true },
  { code: 'id', htmlLang: 'id', name: 'Indonesian', native: 'Bahasa Indonesia' },
  { code: 'ms', htmlLang: 'ms', name: 'Malay', native: 'Bahasa Melayu' },
  { code: 'th', htmlLang: 'th', name: 'Thai', native: 'ไทย' },
  { code: 'vi', htmlLang: 'vi', name: 'Vietnamese', native: 'Tiếng Việt' },
  { code: 'tl', htmlLang: 'tl', name: 'Filipino', native: 'Filipino' },
  { code: 'pl', htmlLang: 'pl', name: 'Polish', native: 'Polski' },
  { code: 'uk', htmlLang: 'uk', name: 'Ukrainian', native: 'Українська' },
  { code: 'ro', htmlLang: 'ro', name: 'Romanian', native: 'Română' },
  { code: 'el', htmlLang: 'el', name: 'Greek', native: 'Ελληνικά' },
  { code: 'cs', htmlLang: 'cs', name: 'Czech', native: 'Čeština' },
  { code: 'sv', htmlLang: 'sv', name: 'Swedish', native: 'Svenska' },
  { code: 'no', htmlLang: 'no', name: 'Norwegian', native: 'Norsk' },
  { code: 'da', htmlLang: 'da', name: 'Danish', native: 'Dansk' },
  { code: 'fi', htmlLang: 'fi', name: 'Finnish', native: 'Suomi' },
  { code: 'hu', htmlLang: 'hu', name: 'Hungarian', native: 'Magyar' },
  // Google Translate still uses the legacy code "iw" for Hebrew.
  { code: 'iw', htmlLang: 'he', name: 'Hebrew', native: 'עברית', rtl: true },
  { code: 'sw', htmlLang: 'sw', name: 'Swahili', native: 'Kiswahili' },
  { code: 'ha', htmlLang: 'ha', name: 'Hausa', native: 'Hausa' },
  { code: 'yo', htmlLang: 'yo', name: 'Yoruba', native: 'Yorùbá' },
  { code: 'am', htmlLang: 'am', name: 'Amharic', native: 'አማርኛ' },
  { code: 'ne', htmlLang: 'ne', name: 'Nepali', native: 'नेपाली' },
  { code: 'si', htmlLang: 'si', name: 'Sinhala', native: 'සිංහල' },
  { code: 'km', htmlLang: 'km', name: 'Khmer', native: 'ខ្មែរ' },
  { code: 'my', htmlLang: 'my', name: 'Burmese', native: 'မြန်မာ' },
  { code: 'lo', htmlLang: 'lo', name: 'Lao', native: 'ລາວ' },
  { code: 'ka', htmlLang: 'ka', name: 'Georgian', native: 'ქართული' },
  { code: 'az', htmlLang: 'az', name: 'Azerbaijani', native: 'Azərbaycan' },
  { code: 'kk', htmlLang: 'kk', name: 'Kazakh', native: 'Қазақша' },
  { code: 'uz', htmlLang: 'uz', name: 'Uzbek', native: "O'zbek" },
];

export function languageByCode(code: string | null | undefined): SiteLanguage {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}
