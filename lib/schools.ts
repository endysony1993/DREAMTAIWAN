import schools from '../content/schools.json';
export type School = typeof schools[number];
export function getSchools() { return schools as School[]; }
export function getSchoolBySlug(slug: string) { return getSchools().find(s => s.slug === slug); }
