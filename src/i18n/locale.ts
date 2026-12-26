export const locales = ['en', 'sv'] as const;
export type Locale = (typeof locales)[number];

/** A text in each language of the site. A missing language fails the type check. */
export type Localized = Record<Locale, string>;

/** The address of a page in a language. `path` starts and ends with a slash. */
export function localePath(locale: Locale, path: string): string {
  return locale === 'en' ? path : `/${locale}${path}`;
}

const tags: Record<Locale, string> = { en: 'en-GB', sv: 'sv-SE' };

export function formatDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(tags[locale], { dateStyle: 'medium', timeZone: 'UTC' }).format(
    new Date(date),
  );
}
