"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import CTA from '../../../../../../components/CTA';
import nckuData from '../../../../../../content/data/schools/ncku.json';
import ntuData from '../../../../../../content/data/schools/ntu.json';

const SYSTEM_LABELS: Record<string, string> = {
  'he-ngon-ngu': 'Hệ Ngôn ngữ',
  'he-dai-hoc': 'Đại học',
  'he-thac-si': 'Thạc sĩ',
  'he-tien-si': 'Tiến sĩ',
  'he-du-bi-1-4': '1+4',
  'he-vua-hoc-vua-lam': 'VHVL',
  'he-exchange': 'Exchange',
  'he-khac': 'Khác',
};

type SchoolData = typeof nckuData;

type PageProps = {
  params: {
    mien: string;
    thanhPho: string;
    school: string;
  };
};

function getRegionLabel(region: string) {
  switch (region) {
    case 'mien-bac':
      return 'Miền Bắc';
    case 'mien-trung':
      return 'Miền Trung';
    case 'mien-nam':
      return 'Miền Nam';
    case 'mien-dong':
      return 'Miền Đông';
    default:
      return region;
  }
}

function getCityLabel(city: string) {
  switch (city) {
    case 'dai-bac':
      return 'Đài Bắc';
    case 'tan-bac':
      return 'Tân Bắc';
    case 'dai-trung':
      return 'Đài Trung';
    case 'cao-hung':
      return 'Cao Hùng';
    case 'dai-nam':
      return 'Đài Nam';
    case 'binh-dong':
      return 'Bình Đông';
    case 'hoa-lien':
      return 'Hoa Liên';
    default:
      return city;
  }
}

function SystemTabs({
  systems,
  activeKey,
  onChange,
}: {
  systems: SchoolData['systems'];
  activeKey: string;
  onChange: (key: string) => void;
}) {
  const allKeys = Object.keys(SYSTEM_LABELS);

  return (
    <div className="mb-4">
      <div role="tablist" aria-label="Các hệ đào tạo" className="flex gap-2 overflow-x-auto pb-1">
        {allKeys.map((key) => {
          const isActive = key === activeKey;
          return (
            <button
              key={key}
              role="tab"
              type="button"
              aria-selected={isActive}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                isActive
                  ? 'bg-dt-purple text-white border-dt-purple'
                  : 'bg-white text-dt-purple border-dt-purple/30 hover:bg-dt-purple/5'
              }`}
              onClick={() => onChange(key)}
            >
              {SYSTEM_LABELS[key] ?? key}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function LanguageSystemPanel({ system }: { system: SchoolData['systems']['he-ngon-ngu'] }) {
  if (!system) return null;
  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-semibold text-dt-purple mb-2">Kỳ nhập học</h3>
        <div className="flex flex-wrap gap-2">
          {system.intakes?.map((intake) => (
            <span
              key={intake}
              className="inline-flex items-center px-3 py-1 rounded-full bg-dt-purple/10 text-dt-purple text-xs font-semibold"
            >
              Tháng {intake}
            </span>
          ))}
        </div>
      </section>

      {system.tuition_range && (
        <section>
          <h3 className="text-lg font-semibold text-dt-purple mb-2">Học phí tham khảo</h3>
          <p className="text-sm text-neutral-700">{system.tuition_range}</p>
        </section>
      )}

      {system.requirements && system.requirements.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-dt-purple mb-2">Yêu cầu đầu vào</h3>
          <div className="overflow-x-auto rounded-xl border border-dt-purple/10 bg-white">
            <table className="min-w-full text-sm">
              <tbody>
                {system.requirements.map((item) => (
                  <tr key={item.label} className="border-b last:border-b-0 border-dt-purple/10">
                    <th className="text-left font-semibold text-dt-purple px-4 py-2 align-top w-40">
                      {item.label}
                    </th>
                    <td className="px-4 py-2 text-neutral-700">{item.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {system.programs && system.programs.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-dt-purple mb-2">Chương trình liên quan</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {system.programs.map((program) => (
              <Link
                key={program.id}
                href={program.path}
                className="block bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 hover:border-dt-purple/40 transition-colors"
              >
                <div className="text-sm font-semibold text-dt-purple mb-1">{program.title_vi}</div>
                <div className="text-xs text-dt-orange font-semibold">Xem chi tiết →</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function GenericSystemPanel({ label }: { label: string }) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-neutral-700">Đang cập nhật nội dung chi tiết cho hệ {label} tại trường này.</p>
      {/* <div className="flex flex-wrap gap-3">
        <Link
          href="/contact"
          className="inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-dt-purple to-dt-pink text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
        >
          Tư vấn miễn phí
        </Link>
        <Link
          href="/lp/study-taiwan"
          className="inline-flex items-center px-5 py-2.5 rounded-full border border-dt-purple/30 text-sm font-semibold text-dt-purple bg-white hover:bg-dt-purple/5 transition-colors"
        >
          Nhận checklist hồ sơ
        </Link>
      </div> */}
    </div>
  );
}

export default function SchoolHubPage({ params }: PageProps) {
  const datasets: Record<string, SchoolData> = {
    ncku: nckuData as SchoolData,
    ntu: ntuData as SchoolData,
  };

  const data = datasets[params.school];

  if (!data) {
    return (
      <div className="py-8">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <p className="text-sm text-neutral-700 mb-4">Trang trường đang được cập nhật.</p>
          <Link href="/taiwan-schools" className="text-dt-orange font-semibold hover:text-dt-pink">
            Quay lại danh sách trường
          </Link>
        </div>
      </div>
    );
  }

  const { school, systems } = data;
  const allSystemKeys = useMemo(() => Object.keys(SYSTEM_LABELS), []);
  const defaultSystemKey = allSystemKeys[0] ?? 'he-ngon-ngu';

  const [activeSystem, setActiveSystem] = useState<string>(defaultSystemKey);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  const activeSystemData = systems[activeSystem as keyof typeof systems] as any;

  const fullTitle = `${school.name_zh} ${school.name_vi}`;

  // Auto-advance gallery every 5 seconds
  useEffect(() => {
    if (!school.gallery || school.gallery.length <= 1) return;

    const interval = setInterval(() => {
      setActiveImageIndex((prev) =>
        prev === school.gallery!.length - 1 ? 0 : prev + 1,
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [school.gallery]);

  return (
    <div className="py-8">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        {/* Breadcrumb */}
        <nav className="text-xs text-neutral-500 mb-4" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1">
            <li>
              <Link href="/" className="hover:text-dt-purple">
                Trang chủ
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/taiwan-schools" className="hover:text-dt-purple">
                Trường học Đài Loan
              </Link>
            </li>
            <li>/</li>
            <li className="text-neutral-700">{school.name_vi}</li>
          </ol>
        </nav>

        {/* Hero + gallery */}
        <section className="mb-6">
          <div className="flex flex-col md:flex-row gap-6 items-stretch">
            <div className="w-full md:w-1/2 min-w-0">
              <h1 className="text-2xl md:text-3xl font-bold text-dt-purple mb-2">
                <span className="block">{school.name_zh}</span>
                <span className="block text-xl md:text-2xl text-dt-purple/80">{school.name_vi}</span>
              </h1>
              <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-dt-purple/10 text-dt-purple font-semibold">
                  {getRegionLabel(school.region)}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-dt-orange/10 text-dt-orange font-semibold">
                  {getCityLabel(school.city)}
                </span>
              </div>
              {school.intro_vi && (
                <p className="text-sm text-neutral-700 leading-relaxed mb-3">{school.intro_vi}</p>
              )}
            </div>
            {school.gallery && school.gallery.length > 0 && (
              <div className="w-full md:w-1/2 flex-shrink-0">
                <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden bg-neutral-100 mb-3">
                  <Image
                    src={school.gallery[activeImageIndex]}
                    alt={fullTitle}
                    fill
                    className="object-cover"
                  />

                  {/* Prev/next controls */}
                  {school.gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Ảnh trước"
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/60 hover:bg-white/90 shadow-sm flex items-center justify-center text-dt-purple text-base font-bold"
                        onClick={() =>
                          setActiveImageIndex((prev) =>
                            prev === 0 ? school.gallery!.length - 1 : prev - 1,
                          )
                        }
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        aria-label="Ảnh tiếp theo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/60 hover:bg-white/90 shadow-sm flex items-center justify-center text-dt-purple text-base font-bold"
                        onClick={() =>
                          setActiveImageIndex((prev) =>
                            prev === school.gallery!.length - 1 ? 0 : prev + 1,
                          )
                        }
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                {school.gallery.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {school.gallery.map((src, index) => (
                      <button
                        key={`${src}-${index}`}
                        type="button"
                        onClick={() => setActiveImageIndex(index)}
                        className={`relative h-16 w-24 md:h-18 md:w-28 rounded-xl overflow-hidden flex-shrink-0 border ${
                          index === activeImageIndex
                            ? 'border-dt-purple shadow-sm'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <Image src={src} alt={fullTitle} fill className="object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Quick facts + CTA below */}
        <section className="mb-6 space-y-4">
          <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4">
            <h2 className="text-sm font-semibold text-dt-purple mb-3">Thông tin nhanh</h2>
            <div className="md:grid md:grid-cols-2 md:gap-4 items-stretch">
              <dl className="space-y-2 text-sm text-neutral-700">
                <div className="flex">
                  <dt className="w-28 text-neutral-500">Khu vực</dt>
                  <dd>{getRegionLabel(school.region)}</dd>
                </div>
                <div className="flex">
                  <dt className="w-28 text-neutral-500">Thành phố</dt>
                  <dd>{getCityLabel(school.city)}</dd>
                </div>
                {school.address_vi && (
                  <div className="flex">
                    <dt className="w-28 text-neutral-500">Địa chỉ</dt>
                    <dd className="leading-snug">
                      {String(school.address_vi)
                        .split('\n')
                        .map((line, index) => (
                          <span key={index} className={index > 0 ? 'block' : undefined}>
                            {line}
                          </span>
                        ))}
                    </dd>
                  </div>
                )}
                {school.website && (
                  <div className="flex">
                    <dt className="w-28 text-neutral-500">Website</dt>
                    <dd>
                      <a
                        href={school.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-dt-orange font-semibold hover:text-dt-pink"
                      >
                        {school.website}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          <div className="bg-dt-lavender rounded-xl border border-dt-purple/10 p-4 flex flex-col items-center gap-3 text-center">
            <p className="text-sm text-dt-purple font-semibold">Cần tư vấn chọn hệ học phù hợp tại trường này?</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-dt-purple to-dt-pink text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                Tư vấn miễn phí
              </Link>
            </div>
          </div>
        </section>

        {/* Tabs + system panel */}
        <section className="mb-8">
          <SystemTabs systems={systems} activeKey={activeSystem} onChange={setActiveSystem} />
          <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
            {!activeSystemData || !activeSystemData.enabled ? (
              <GenericSystemPanel label={SYSTEM_LABELS[activeSystem] ?? activeSystem} />
            ) : activeSystem === 'he-ngon-ngu' ? (
              <LanguageSystemPanel system={activeSystemData as any} />
            ) : (
              <GenericSystemPanel label={SYSTEM_LABELS[activeSystem] ?? activeSystem} />
            )}
          </div>
        </section>

        {/* Footer CTA reuse */}
        <CTA />
      </div>
    </div>
  );
}
