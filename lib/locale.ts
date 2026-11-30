import type { Lang } from "@/app/components/UIProvider";

// NB: "sr-Latn-RS", not "sr-RS" — plain sr-RS resolves to the Cyrillic CLDR
// default in full-ICU and would render Serbian dates in Cyrillic.
// ar-u-nu-latn: Arabic month/weekday names with LATIN digits (never ٠-٩ / ۰-۹) + Gregorian.
export const LOCALE_TAG: Record<Lang, string> = { sr: "sr-Latn-RS", en: "en", ru: "ru-RU", de: "de-DE", ar: "ar-u-nu-latn" };
const cap = (s: string) => s[0].toUpperCase() + s.slice(1); // lang-agnostic display caps
const f = (lang: Lang, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(LOCALE_TAG[lang], o);

// "Pon" / "Пн" / "Mo" / "Mon" — booking day-button strip.
export const dayBtn = (d: Date, lang: Lang) => cap(f(lang, { weekday: "short" }).format(d));
// "Pon 2. dec" / "Mon, Dec 2" / "Пн, 2 дек." / "Mo., 2. Dez." (= old dayShort).
export const dayShort = (d: Date, lang: Lang) => cap(f(lang, { weekday: "short", day: "numeric", month: "short" }).format(d));
// "Sreda, 2. decembar" / " среда, 2 декабря"… (= old dayLong, comma is ICU-native).
export const dayLong = (d: Date, lang: Lang) => cap(f(lang, { weekday: "long", day: "numeric", month: "long" }).format(d));
// "Sreda, 2. dec" — weekday + comma composed by hand: ICU's sr-Latn combo drops the comma (verified).
export const dayMid = (d: Date, lang: Lang) => `${cap(f(lang, { weekday: "long" }).format(d))}, ${f(lang, { day: "numeric", month: "short" }).format(d)}`;
// weekday word only, lowercase: "Vidimo se {sreda}." sentences.
export const weekdayWord = (d: Date, lang: Lang) => f(lang, { weekday: "long" }).format(d).toLowerCase();
