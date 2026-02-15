"use client";

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLanguageSchools, type LanguageSchool } from '../../../../lib/twLanguageSchools';

const REGION_LABELS: Record<string, string> = {
  'mien-bac': 'Miền Bắc',
  'mien-trung': 'Miền Trung',
  'mien-nam': 'Miền Nam',
  'mien-dong': 'Miền Đông',
};

const CITY_LABELS: Record<string, string> = {
  'dai-bac': 'Đài Bắc',
  'tan-bac': 'Tân Bắc',
  'dao-vien': 'Đào Viên',
  'tiet-loan': 'Tiết Loan',
  'dai-trung': 'Đài Trung',
  'cao-hung': 'Cao Hùng',
  'dai-nam': 'Đài Nam',
  'binh-dong': 'Bình Đông',
  'hoa-lien': 'Hoa Liên',
  'trung-hoa': 'Trung Hòa',
};

const ALL_REGIONS = ['mien-bac', 'mien-trung', 'mien-nam', 'mien-dong'] as const;

const languageSchools = getLanguageSchools();

function getRegionLabel(value: string | undefined) {
  if (!value) return '';
  return REGION_LABELS[value] ?? value;
}

function getCityLabel(value: string | undefined) {
  if (!value) return '';
  return CITY_LABELS[value] ?? value;
}

function filterSchools(
  schools: LanguageSchool[],
  options: {
    keyword: string;
    region: string | null;
    city: string | null;
    schoolSlug: string | null;
    activeRegionTab: string | null;
  },
) {
  const keyword = options.keyword.trim().toLowerCase();

  return schools.filter((school) => {
    if (options.schoolSlug && school.slug !== options.schoolSlug) return false;

    const regionToMatch = options.region || options.activeRegionTab;
    if (regionToMatch && school.region !== regionToMatch) return false;

    if (options.city && school.city !== options.city) return false;

    if (!keyword) return true;

    const haystack = [
      school.name_vi,
      school.slug,
      school.city,
      getRegionLabel(school.region),
      getCityLabel(school.city),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(keyword);
  });
}

function LanguageSchoolCard({ school }: { school: LanguageSchool }) {
  const [primaryName, secondaryName] = String(school.name_vi ?? '').split('\n');

  return (
    <article className="flex flex-col sm:flex-row bg-white rounded-xl shadow p-4 md:p-6 border border-dt-purple/10 mb-4 gap-4">
      <div className="relative w-full sm:w-40 h-40 flex-shrink-0 rounded-lg overflow-hidden bg-neutral-100">
        {school.image && (
          <Image
            src={school.image}
            alt={school.name_vi}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 10rem, 100vw"
          />
        )}
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg md:text-xl font-bold text-dt-purple mb-2">
            {primaryName}
            {secondaryName && (
              <>
                <br />
                {secondaryName}
              </>
            )}
          </h3>

          <ul className="text-sm text-neutral-700 space-y-1 mb-3">
            <li>
              <span className="font-semibold">Khu vực:</span> {getRegionLabel(school.region)}
            </li>
            <li>
              <span className="font-semibold">Thành phố:</span> {getCityLabel(school.city)}
            </li>
            <li>
              <span className="font-semibold">Kỳ học:</span> Tháng {school.intakes.join(' / ')}
            </li>
          </ul>
        </div>

        <div className="mt-2 flex justify-end">
          <Link
            href={school.detail_path}
            className="inline-flex items-center px-6 py-2 rounded-full bg-gradient-to-r from-dt-purple to-dt-pink text-sm font-semibold text-white shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
          >
            Xem chi tiết
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function LanguageProgramListingPage() {
  const [keyword, setKeyword] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string | 'all'>('all');
  const [selectedCity, setSelectedCity] = useState<string | 'all'>('all');
  const [selectedSchoolSlug, setSelectedSchoolSlug] = useState<string | 'all'>('all');
  const [activeRegionTab, setActiveRegionTab] = useState<string | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleKeywordChange = (value: string) => {
    setKeyword(value);
    if (value.trim()) {
      setSelectedRegion('all');
      setActiveRegionTab(null);
      setSelectedCity('all');
      setSelectedSchoolSlug('all');
    }
  };

  const cityOptions = useMemo(() => {
    const regionToMatch = selectedRegion === 'all' ? activeRegionTab : selectedRegion;

    const filteredSchools = regionToMatch
      ? languageSchools.filter((school) => school.region === regionToMatch)
      : languageSchools;

    return Array.from(new Set(filteredSchools.map((school) => school.city))).sort();
  }, [selectedRegion, activeRegionTab]);

  const schoolOptions = useMemo(() => {
    const regionToMatch = selectedRegion === 'all' ? activeRegionTab : selectedRegion;

    let filteredSchools = languageSchools;

    if (regionToMatch) {
      filteredSchools = filteredSchools.filter((school) => school.region === regionToMatch);
    }

    if (selectedCity !== 'all') {
      filteredSchools = filteredSchools.filter((school) => school.city === selectedCity);
    }

    return [
      { slug: 'all', name_vi: 'Tất cả trường' },
      ...filteredSchools.map((school) => ({ slug: school.slug, name_vi: school.name_vi })),
    ];
  }, [selectedRegion, activeRegionTab, selectedCity]);

  const filteredSchools = useMemo(
    () =>
      filterSchools(languageSchools, {
        keyword,
        region: selectedRegion === 'all' ? null : selectedRegion,
        city: selectedCity === 'all' ? null : selectedCity,
        schoolSlug: selectedSchoolSlug === 'all' ? null : selectedSchoolSlug,
        activeRegionTab,
      }),
    [keyword, selectedRegion, selectedCity, selectedSchoolSlug, activeRegionTab],
  );

  useEffect(() => {
    if (selectedCity !== 'all' && !cityOptions.includes(selectedCity)) {
      setSelectedCity('all');
    }
  }, [cityOptions, selectedCity]);

  useEffect(() => {
    if (selectedSchoolSlug !== 'all' && !schoolOptions.some((option) => option.slug === selectedSchoolSlug)) {
      setSelectedSchoolSlug('all');
    }
  }, [schoolOptions, selectedSchoolSlug]);

  const handleRegionSelect = (value: string) => {
    setSelectedRegion(value);
    setActiveRegionTab(value === 'all' ? null : value);
  };

  const handleRegionTabClick = (value: string) => {
    setActiveRegionTab(value);
    setSelectedRegion('all');
  };

  return (
    <div className="py-8">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <header className="mb-8 flex flex-col items-center justify-center">
          <h1 className="text-3xl md:text-4xl font-bold items-center justify-center text-dt-purple mb-4">
            Hệ Ngôn ngữ 
          </h1>
          <p className="text-neutral-700 text-sm md:text-base max-w-3xl leading-relaxed">
            Trang tổng hợp các chương trình Hệ Ngôn ngữ tại Đài Loan, dành cho học sinh muốn học tiếng Trung từ cơ bản đến nâng cao trước khi học lên đại học hoặc sau đại học. Bạn có thể lọc theo khu vực, trường hoặc tìm kiếm theo từ khóa.
          </p>
        </header>

        <div className="flex items-center justify-between mb-4 md:hidden">
          <button
            type="button"
            onClick={() => setIsFilterOpen(true)}
            className="inline-flex items-center px-4 py-2 rounded-full border border-dt-purple/30 text-sm font-semibold text-dt-purple bg-white shadow-sm"
          >
            Bộ lọc
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[280px,minmax(0,1fr)] gap-6 md:gap-8">
          {/* Sidebar */}
          <aside className="hidden md:block bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 h-fit self-start sticky top-28">
            <FilterSidebar
              keyword={keyword}
              onKeywordChange={handleKeywordChange}
              selectedRegion={selectedRegion}
              onRegionChange={handleRegionSelect}
              selectedCity={selectedCity}
              onCityChange={setSelectedCity}
              selectedSchoolSlug={selectedSchoolSlug}
              onSchoolChange={setSelectedSchoolSlug}
              schoolOptions={schoolOptions}
              cityOptions={cityOptions}
            />
          </aside>

          {/* Main panel */}
          <main>
            <section aria-label="Lọc theo khu vực" className="mb-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ALL_REGIONS.map((region) => {
                  const isActive = activeRegionTab === region || (!activeRegionTab && selectedRegion === region);
                  return (
                    <button
                      key={region}
                      type="button"
                      className={`w-full px-4 py-2 rounded-full text-sm font-semibold border text-center transition-colors ${
                        isActive
                          ? 'bg-dt-purple text-white border-dt-purple'
                          : 'bg-white text-dt-purple border-dt-purple/30 hover:bg-dt-purple/5'
                      }`}
                      aria-pressed={isActive}
                      aria-selected={isActive}
                      onClick={() => handleRegionTabClick(region)}
                    >
                      {getRegionLabel(region)}
                    </button>
                  );
                })}
              </div>
            </section>

            <section aria-label="Danh sách trường Hệ Ngôn ngữ">
              {filteredSchools.length === 0 ? (
                <p className="text-sm text-neutral-600">Không tìm thấy trường phù hợp với bộ lọc hiện tại.</p>
              ) : (
                <div className="space-y-4">
                  {filteredSchools.map((school) => (
                    <LanguageSchoolCard key={school.id} school={school} />
                  ))}
                </div>
              )}
            </section>
          </main>
        </div>

        {isFilterOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            <div
              className="absolute inset-0 bg-black/30"
              onClick={() => setIsFilterOpen(false)}
              aria-hidden="true"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-xl p-4 max-h-[75vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-semibold text-dt-purple">Bộ lọc</h2>
                <button
                  type="button"
                  onClick={() => setIsFilterOpen(false)}
                  className="text-sm text-dt-purple/70 hover:text-dt-purple"
                >
                  Đóng
                </button>
              </div>
              <FilterSidebar
                keyword={keyword}
                onKeywordChange={handleKeywordChange}
                selectedRegion={selectedRegion}
                onRegionChange={handleRegionSelect}
                selectedCity={selectedCity}
                onCityChange={setSelectedCity}
                selectedSchoolSlug={selectedSchoolSlug}
                onSchoolChange={setSelectedSchoolSlug}
                schoolOptions={schoolOptions}
                cityOptions={cityOptions}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

type FilterSidebarProps = {
  keyword: string;
  onKeywordChange: (value: string) => void;
  selectedRegion: string | 'all';
  onRegionChange: (value: string | 'all') => void;
  selectedCity: string | 'all';
  onCityChange: (value: string | 'all') => void;
  selectedSchoolSlug: string | 'all';
  onSchoolChange: (value: string | 'all') => void;
  schoolOptions: { slug: string; name_vi: string }[];
  cityOptions: string[];
};

function FilterSidebar({
  keyword,
  onKeywordChange,
  selectedRegion,
  onRegionChange,
  selectedCity,
  onCityChange,
  selectedSchoolSlug,
  onSchoolChange,
  schoolOptions,
  cityOptions,
}: FilterSidebarProps) {
  return (
    <form className="space-y-4" aria-label="Bộ lọc Hệ Ngôn ngữ">
      {/* Hệ */}
      <div className="space-y-1">
        <label htmlFor="programType" className="block text-xs font-semibold text-dt-purple/80">
          Hệ
        </label>
        <select
          id="programType"
          className="w-full px-3 py-2 rounded-lg border border-dt-purple/20 text-sm bg-neutral-50 text-neutral-500 cursor-not-allowed"
          value="he-ngon-ngu"
          disabled
          aria-disabled="true"
        >
          <option value="he-ngon-ngu">Hệ Ngôn ngữ</option>
        </select>
      </div>

      {/* Ngành học (tạm thời chưa khả dụng) */}
      <div className="space-y-1">
        <label htmlFor="major" className="block text-xs font-semibold text-dt-purple/80">
          Ngành học
        </label>
        <select
          id="major"
          className="w-full px-3 py-2 rounded-lg border border-dt-purple/20 text-sm bg-neutral-50 text-neutral-500 cursor-not-allowed"
          value="all"
          disabled
          aria-disabled="true"
        >
          <option value="all">Đang cập nhật</option>
        </select>
      </div>

      {/* Khu vực */}
      <div className="space-y-1">
        <label htmlFor="region" className="block text-xs font-semibold text-dt-purple/80">
          Khu vực
        </label>
        <select
          id="region"
          className="w-full px-3 py-2 rounded-lg border border-dt-purple/20 text-sm bg-white"
          value={selectedRegion}
          onChange={(e) => onRegionChange(e.target.value as string | 'all')}
        >
          <option value="all">Tất cả khu vực</option>
          {ALL_REGIONS.map((region) => (
            <option key={region} value={region}>
              {getRegionLabel(region)}
            </option>
          ))}
        </select>
      </div>

      {/* Thành phố */}
      <div className="space-y-1">
        <label htmlFor="city" className="block text-xs font-semibold text-dt-purple/80">
          Thành phố
        </label>
        <select
          id="city"
          className="w-full px-3 py-2 rounded-lg border border-dt-purple/20 text-sm bg-white"
          value={selectedCity}
          onChange={(e) => onCityChange(e.target.value as string | 'all')}
        >
          <option value="all">Tất cả thành phố</option>
          {cityOptions.map((city) => (
            <option key={city} value={city}>
              {getCityLabel(city)}
            </option>
          ))}
        </select>
      </div>

      {/* Trường */}
      <div className="space-y-1">
        <label htmlFor="school" className="block text-xs font-semibold text-dt-purple/80">
          Trường
        </label>
        <select
          id="school"
          className="w-full px-3 py-2 rounded-lg border border-dt-purple/20 text-sm bg-white"
          value={selectedSchoolSlug}
          onChange={(e) => onSchoolChange(e.target.value as string | 'all')}
        >
          {schoolOptions.map((option) => (
            <option key={option.slug} value={option.slug}>
              {option.name_vi}
            </option>
          ))}
        </select>
      </div>

      {/* Từ khóa (tìm nhanh) */}
      <div className="space-y-1">
        <label htmlFor="keyword" className="block text-xs font-semibold text-dt-purple/80">
          Từ khóa 
        </label>
        <input
          id="keyword"
          type="text"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          placeholder="Nhập từ khóa..."
          className="w-full px-3 py-2 rounded-lg border border-dt-purple/20 text-sm focus:outline-none focus:ring-2 focus:ring-dt-purple/40 focus:border-dt-purple/60"
        />
      </div>
    </form>
  );
}
