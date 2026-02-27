import majors from '../content/data/majors_index.json';

export type MajorRecord = (typeof majors)[number];

export type MajorSearchFilters = {
  text?: string; // ngành hoặc tên trường (vi/en)
  level?: string; // bachelor | master | phd
  language?: string; // en | zh | both (we treat 'both' as en+zh)
  region?: string; // mien-bac | mien-trung | ...
};

export function getMajors() {
  return majors as MajorRecord[];
}

export function searchMajors(filters: MajorSearchFilters = {}) {
  const { text, level, language, region } = filters;
  const q = text?.trim().toLowerCase();

  return getMajors().filter((m) => {
    if (level && m.level !== level) return false;
    if (region && m.region !== region) return false;

    if (language) {
      const langs = (m.instruction_lang || []) as string[];
      if (language === 'both') {
        if (!(langs.includes('en') && langs.includes('zh'))) return false;
      } else if (!langs.includes(language)) {
        return false;
      }
    }

    if (q) {
      const haystack = [
        m.major_vi,
        m.major_en,
        m.school_name_vi,
      ]
        .filter(Boolean)
        .join(' ') // combine
        .toLowerCase();

      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}
