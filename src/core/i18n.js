export const SUPPORTED_LOCALES = ['ru', 'en', 'de', 'fa'];
export const RTL_LOCALES = new Set(['fa']);

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

export function isRtl(locale) {
  return RTL_LOCALES.has(locale);
}

export function getDirection(locale) {
  return isRtl(locale) ? 'rtl' : 'ltr';
}

export function normalizeDigits(value) {
  return String(value ?? '')
    .replace(/[۰-۹]/g, ch => String(PERSIAN_DIGITS.indexOf(ch)))
    .replace(/[٠-٩]/g, ch => String(ARABIC_DIGITS.indexOf(ch)))
    .replace(/٫/g, '.')
    .replace(/٬/g, '');
}

export function formatDigits(value, locale = 'ru') {
  const str = String(value ?? '');
  if (locale === 'fa') {
    return str.replace(/\d/g, d => PERSIAN_DIGITS[Number(d)]);
  }
  return str;
}

export function resolveLocale(requested, fallback = 'ru') {
  if (SUPPORTED_LOCALES.includes(requested)) return requested;
  return SUPPORTED_LOCALES.includes(fallback) ? fallback : 'ru';
}

export function createTranslator(dictionaries = {}) {
  return function t(key, locale = 'ru', params = null) {
    const lang = resolveLocale(locale);
    let text = (dictionaries[lang] && dictionaries[lang][key]) ||
      (dictionaries.ru && dictionaries.ru[key]) ||
      key;
    if (params && typeof params === 'object') {
      for (const [k, v] of Object.entries(params)) {
        text = text.replaceAll(`{${k}}`, String(v));
      }
    }
    return text;
  };
}
