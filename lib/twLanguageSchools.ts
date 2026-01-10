import languageSchools from '../content/data/tw_language_schools.json';

export type LanguageSchool = (typeof languageSchools)[number];

export function getLanguageSchools() {
  return languageSchools as LanguageSchool[];
}

export function getLanguageSchoolBySlug(slug: string) {
  return getLanguageSchools().find((s) => s.slug === slug);
}
