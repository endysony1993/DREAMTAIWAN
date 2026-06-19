"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import CTA from '../../../../../../components/CTA';
import nckuData from '../../../../../../content/data/schools/ncku.json';
import ntuData from '../../../../../../content/data/schools/ntu.json';
import tamkangData from '../../../../../../content/data/schools/tamkang.json';

const SYSTEM_LABELS: Record<string, string> = {
  'he-ngon-ngu': 'Hệ Ngôn ngữ',
  'he-dai-hoc': 'Hệ Đại học',
  'he-thac-si-tien-si': 'Hệ Thạc sĩ & Tiến sĩ',
};

type SchoolData = typeof nckuData;

type PageProps = {
  params: {
    mien: string;
    thanhPho: string;
    school: string;
  };
};

// Map pretty Vietnamese slugs to internal dataset keys
const SCHOOL_ALIASES: Record<string, keyof typeof SYSTEM_LABELS | string> = {
  'dai-hoc-quoc-gia-dai-loan': 'ntu',
};

function getRegionLabel(slug: string): string {
  const map: Record<string, string> = {
    'mien-bac': 'Miền Bắc',
    'mien-trung': 'Miền Trung ',
    'mien-nam': 'Miền Nam',
    'mien-dong': 'Miền Đông',
  };
  return map[slug] ?? slug;
}

function getCityLabel(slug: string): string {
  const map: Record<string, string> = {
    'dai-bac': 'Đài Bắc',
    'tan-bac': 'Tân Bắc',
    'dai-nam': 'Đài Nam',
    'cao-hung': 'Cao Hùng',
  };
  return map[slug] ?? slug;
}

function useIsClient() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
}

function formatInstructionLanguages(langs: string[] | undefined): string {
  if (!langs || langs.length === 0) return 'Đang cập nhật';
  const hasEn = langs.includes('en');
  const hasZh = langs.includes('zh');
  if (hasEn && hasZh) return 'Tiếng Anh + Tiếng Trung';
  if (hasEn) return 'Tiếng Anh';
  if (hasZh) return 'Tiếng Trung';
  return langs.join(', ');
}

function formatEntryMonths(months: string[] | undefined): string {
  if (!months || months.length === 0) return '—';
  const unique = Array.from(new Set(months));
  return unique
    .map((m) => `Tháng ${m}`)
    .join(', ');
}

function GenericSystemPanel({ label }: { label: string }) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-neutral-700">
        Đang cập nhật nội dung chi tiết cho hệ {label} tại trường này.
      </p>
    </div>
  );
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
    <div className="mb-4 border-b border-dt-purple/10 pb-3">
      <div
        role="tablist"
        aria-label="Các hệ đào tạo"
        className="flex w-full justify-start md:justify-center gap-2 overflow-x-auto pb-1 scrollbar-none"
      >
        {allKeys.map((key) => {
          const isActive = key === activeKey;
          return (
            <button
              key={key}
              role="tab"
              type="button"
              aria-selected={isActive}
              className={`inline-flex items-center justify-center whitespace-nowrap px-4 py-2 md:px-5 md:py-2.5 rounded-full text-sm font-semibold border transition-colors flex-shrink-0 ${
                isActive
                  ? 'bg-[#8806bb] text-white border-[#8806bb]'
                  : 'bg-white text-neutral-800 border-dt-purple/30 hover:bg-dt-purple/5 hover:text-dt-purple'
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

function LanguageSystemPanel({
  system,
}: {
  system: SchoolData['systems']['he-ngon-ngu'] & {
    tuition_terms?: { key: string; label: string }[];
    tuition_tracks?: {
      label: string;
      description?: string;
      fees: Record<string, string>;
    }[];
    application_deadlines?: {
      season: string;
      deadline: string;
    }[];
  };
}) {
  if (!system) return null;
  const isClient = useIsClient();
  return (
    <div className="space-y-6">
      {system.requirements && system.requirements.length > 0 && (
        <section>
          <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
            <h3
              className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
              style={{ background: '#b115ee' }}
            >
              Yêu cầu đầu vào
            </h3>
            {/* Desktop: 2 cột, tiêu đề bên trái, nội dung bên phải */}
            <div className="hidden md:block overflow-x-auto mt-3">
              <table className="min-w-full text-sm text-neutral-800">
                <tbody>
                  {system.requirements.map((item) => (
                    <tr
                      key={item.label}
                      className="border-b last:border-b-0 border-neutral-200"
                    >
                      <th className="text-left font-semibold text-dt-purple px-4 py-2 align-top w-40">
                        {item.label}
                      </th>
                      <td className="px-4 py-2 text-neutral-700">
                        {isClient ? (
                          <ul className="list-disc list-inside space-y-0.5">
                            {String(item.value)
                              .split('\n')
                              .map((line, index) => (
                                <li key={index}>{line}</li>
                              ))}
                          </ul>
                        ) : (
                          String(item.value)
                            .split('\n')
                            .map((line, index) => (
                              <span
                                key={index}
                                className={index > 0 ? 'block' : undefined}
                              >
                                {line}
                              </span>
                            ))
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: tiêu đề ở trên, nội dung bên dưới */}
            <div className="md:hidden mt-3 divide-y divide-neutral-200">
              {system.requirements.map((item) => (
                <div key={item.label} className="py-3">
                  <div className="text-sm font-semibold text-dt-purple mb-1 text-center">
                    {item.label}
                  </div>
                  <div className="text-sm text-neutral-700">
                    {isClient ? (
                      <ul className="list-disc list-inside space-y-0.5 text-left">
                        {String(item.value)
                          .split('\n')
                          .map((line, index) => (
                            <li key={index}>{line}</li>
                          ))}
                      </ul>
                    ) : (
                      String(item.value)
                        .split('\n')
                        .map((line, index) => (
                          <span
                            key={index}
                            className={index > 0 ? 'block' : undefined}
                          >
                            {line}
                          </span>
                        ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {system.tuition_terms &&
        system.tuition_terms.length > 0 &&
        system.tuition_tracks &&
        system.tuition_tracks.length > 0 && (
          <section>
            <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
              <h3
                className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
                style={{ background: '#b115ee' }}
              >
                Bảng học phí theo kỳ
              </h3>
              {/* Desktop: full table with horizontal scroll if needed */}
              <div className="hidden md:block overflow-x-auto mt-3">
                <table className="min-w-full text-sm text-neutral-800">
                  <thead className="bg-dt-purple/5">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap">
                        Chương trình
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap">
                        Mô tả khóa học
                      </th>
                      {system.tuition_terms.map((term) => (
                        <th
                          key={term.key}
                          className="px-4 py-3 text-right text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap"
                          suppressHydrationWarning
                        >
                          {term.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {system.tuition_tracks.map((track) => (
                      <tr key={track.label} className="border-t border-neutral-200">
                        <th className="px-4 py-3 text-left text-sm font-semibold text-dt-purple align-top whitespace-nowrap">
                          {track.label}
                        </th>
                        <td className="px-4 py-3 text-sm text-neutral-700 align-top whitespace-nowrap">
                          {track.description}
                        </td>
                        {system.tuition_terms!.map((term) => (
                          <td
                            key={term.key}
                            className="px-4 py-3 text-sm text-neutral-900 font-semibold text-right align-top whitespace-nowrap"
                          >
                            {track.fees?.[term.key] ?? 'Đang cập nhật'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile: stacked cards for each chương trình */}
              <div className="grid gap-4 md:hidden mt-4">
                {system.tuition_tracks.map((track) => (
                  <div
                    key={track.label}
                    className="rounded-xl border border-dt-purple/20 bg-white p-4 shadow-sm"
                  >
                    <div className="text-sm font-semibold text-dt-purple mb-1">{track.label}</div>
                    {track.description && (
                      <p className="text-xs text-neutral-700 mb-3">{track.description}</p>
                    )}
                    <div className="space-y-2">
                      {system.tuition_terms!.map((term) => (
                        <div
                          key={term.key}
                          className="flex items-baseline justify-between gap-3 border-t border-neutral-200 pt-2 first:border-t-0 first:pt-0"
                        >
                          <div
                            className="text-[11px] font-semibold text-neutral-700"
                            suppressHydrationWarning
                          >
                            {term.label}
                          </div>
                          <div className="text-sm font-medium text-neutral-900">
                            {track.fees?.[term.key] ?? 'Đang cập nhật'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Small note under table */}
              <p className="mt-3 text-[11px] text-neutral-500">
                * Lịch học và thời lượng có thể thay đổi tùy từng kỳ; bảng trên mang tính tham khảo.
              </p>
            </div>
          </section>
        )}

      {system.application_deadlines &&
        system.application_deadlines.length > 0 && (
          <section>
            <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
              <h3
                className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
                style={{ background: '#b115ee' }}
              >
                Hạn nộp hồ sơ
              </h3>
              {/* Desktop: one row, seasons as columns */}
              <div className="hidden md:block overflow-x-auto mt-3">
                <table className="min-w-full text-sm text-neutral-800 text-center">
                  <thead className="bg-dt-purple/5">
                    <tr>
                      {system.application_deadlines.map((item: { season: string; deadline: string }) => (
                        <th
                          key={item.season}
                          className="px-4 py-3 text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap"
                        >
                          {item.season}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-neutral-200">
                      {system.application_deadlines.map((item: { season: string; deadline: string }) => (
                        <td
                          key={item.season}
                          className="px-4 py-3 text-sm text-neutral-900 font-semibold align-top whitespace-nowrap"
                        >
                          {item.deadline}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Mobile: two-column table (season / deadline) */}
              <div className="md:hidden overflow-x-auto mt-3">
                <table className="min-w-full text-sm text-neutral-800">
                  <thead className="bg-dt-purple/5">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap">
                        Kỳ nhập học
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap">
                        Hạn nộp hồ sơ
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {system.application_deadlines.map((item: { season: string; deadline: string }) => (
                      <tr key={item.season} className="border-t border-neutral-200">
                        <td className="px-4 py-3 text-sm font-semibold text-dt-purple align-top whitespace-nowrap">
                          {item.season}
                        </td>
                        <td className="px-4 py-3 text-sm text-neutral-900 align-top whitespace-nowrap">
                          {item.deadline}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

      {/* Nút "Quay lại trang tìm kiếm" được hiển thị ở cuối trang thay vì trong từng hệ. */}
    </div>
  );
}

function UndergraduateSystemPanel({
  system,
}: {
  system: SchoolData['systems']['he-dai-hoc'] & {
    tuition_title_vi?: string;
    tuition_note_vi?: string;
    tuition_rows?: {
      faculty: string;
      example_majors: string;
      tuition_per_semester: string;
    }[];
    application_rounds?: {
      headers: { key: string; label_vi: string }[];
      rows: { label_vi: string; values: Record<string, string> }[];
      notes_vi?: string[];
    };
  programs?: {
    id: string;
    level: string;
    faculty_vi: string;
    major_vi: string;
    major_en: string;
    instruction_lang: string[];
    entry_months?: string[];
    notes_vi?: string;
  }[];
    requirements?: {
      label: string;
      value: string;
    }[];
    scholarships?: {
      id: string;
      title_vi: string;
      highlight_vi?: string;
      benefits_vi?: string[];
      duration_vi?: string;
      maintenance_vi?: string[];
      notes_vi?: string[];
    }[];
  };
}) {
  if (!system) return null;

  const hasRows = Array.isArray(system.tuition_rows) && system.tuition_rows.length > 0;

  const hasPrograms = Array.isArray((system as any).programs) &&
    (system as any).programs.length > 0;

  if (!hasRows) {
    return <GenericSystemPanel label="Đại học" />;
  }

  return (
    <div className="space-y-4">
      {hasPrograms && (
        <section>
          <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
            <h3
              className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
              style={{ background: '#b115ee' }}
            >
              Danh sách ngành học hệ Đại học
            </h3>
            <div className="mt-3 space-y-6">
              {(() => {
                const grouped: Record<string, any[]> = {};
                ((system as any).programs || []).forEach((p: any) => {
                  const faculty = p.faculty_vi || 'Khác';
                  if (!grouped[faculty]) grouped[faculty] = [];
                  grouped[faculty].push(p);
                });

                return Object.entries(grouped).map(([faculty, list]) => (
                  <div key={faculty} className="border-b border-neutral-200 pb-4 last:border-b-0 last:pb-0">
                    <h4 className="text-sm md:text-base font-semibold text-neutral-900 mb-2">
                      {faculty}
                    </h4>
                    <div className="overflow-x-auto">
                      <table className="min-w-full table-fixed text-xs md:text-sm text-neutral-800">
                        <thead className="bg-dt-purple/5">
                          <tr>
                            <th className="px-3 py-2 text-left font-semibold text-dt-purple align-bottom w-1/2">
                              Ngành
                            </th>
                            <th className="px-3 py-2 text-center font-semibold text-dt-purple align-bottom w-1/12 whitespace-nowrap">
                              EN
                            </th>
                            <th className="px-3 py-2 text-center font-semibold text-dt-purple align-bottom w-1/12 whitespace-nowrap">
                              CH
                            </th>
                            <th className="px-3 py-2 text-center font-semibold text-dt-purple align-bottom w-1/4 whitespace-nowrap">
                              EN + CH
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {list.map((p: any) => (
                            <tr key={p.id} className="border-t border-neutral-200 align-top">
                              <td className="px-3 py-2 text-xs md:text-sm align-top">
                                <div className="font-semibold text-neutral-900">{p.major_vi}</div>
                                {p.major_en && (
                                  <div className="text-[11px] md:text-xs text-neutral-500">
                                    {p.major_en}
                                  </div>
                                )}
                              </td>
                              <td className="px-3 py-2 text-xs md:text-sm text-center align-top whitespace-nowrap">
                                {p.instruction_lang?.includes('en') ? '✓' : ''}
                              </td>
                              <td className="px-3 py-2 text-xs md:text-sm text-center align-top whitespace-nowrap">
                                {p.instruction_lang?.includes('zh') ? '✓' : ''}
                              </td>
                              <td className="px-3 py-2 text-xs md:text-sm text-center align-top whitespace-nowrap">
                                    {p.instruction_lang?.includes('en') && p.instruction_lang?.includes('zh')
                                      ? '✓'
                                      : ''}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ));
              })()}

              <p className="mt-1 text-[11px] md:text-xs text-neutral-500">
                * Thông tin chỉ mang tính tham khảo, có thể thay đổi theo từng năm tuyển sinh. Vui lòng kiểm tra website chính thức của trường để cập nhật mới nhất.
              </p>
            </div>
          </div>
        </section>
      )}

      {system.requirements && system.requirements.length > 0 && (
        <section>
          <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
            <h3
              className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
              style={{ background: '#b115ee' }}
            >
              Yêu cầu đầu vào
            </h3>
            {/* Desktop: 2 cột, tiêu đề bên trái, nội dung bên phải */}
            <div className="hidden md:block overflow-x-auto mt-3">
              <table className="min-w-full text-sm text-neutral-800">
                <tbody>
                  {system.requirements.map((item) => (
                    <tr
                      key={item.label}
                      className="border-b last:border-b-0 border-neutral-200"
                    >
                      <th className="text-left font-semibold text-dt-purple px-4 py-2 align-top w-40">
                        {item.label}
                      </th>
                      <td className="px-4 py-2 text-neutral-700">
                        {/* Render simple text on first SSR/CSR pass, then upgrade to bullets on client */}
                        {useIsClient() ? (
                          <ul className="list-disc list-inside space-y-0.5">
                            {String(item.value)
                              .split('\n')
                              .map((line, index) => (
                                <li key={index}>{line}</li>
                              ))}
                          </ul>
                        ) : (
                          String(item.value)
                            .split('\n')
                            .map((line, index) => (
                              <span
                                key={index}
                                className={index > 0 ? 'block' : undefined}
                              >
                                {line}
                              </span>
                            ))
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: tiêu đề ở trên, nội dung bên dưới */}
            <div className="md:hidden mt-3 divide-y divide-neutral-200">
              {system.requirements.map((item) => (
                <div key={item.label} className="py-3">
                  <div className="text-sm font-semibold text-dt-purple mb-1 text-center">
                    {item.label}
                  </div>
                  <div className="text-sm text-neutral-700">
                    {useIsClient() ? (
                      <ul className="list-disc list-inside space-y-0.5 text-left">
                        {String(item.value)
                          .split('\n')
                          .map((line, index) => (
                            <li key={index}>{line}</li>
                          ))}
                      </ul>
                    ) : (
                      String(item.value)
                        .split('\n')
                        .map((line, index) => (
                          <span
                            key={index}
                            className={index > 0 ? 'block' : undefined}
                          >
                            {line}
                          </span>
                        ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <section>
        <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
          <h3
            className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
            style={{ background: '#b115ee' }}
          >
            {system.tuition_title_vi || 'Bảng học phí theo kỳ'}
          </h3>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto mt-3">
            <table className="min-w-full text-sm text-neutral-800">
              <thead className="bg-dt-purple/5">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap">
                    Khoa / Nhóm ngành
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap">
                    Ngành tiêu biểu
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap">
                    Tổng học phí &amp; tạp phí
                  </th>
                </tr>
              </thead>
              <tbody>
                {system.tuition_rows!.map((row) => (
                  <tr key={row.faculty} className="border-t border-neutral-200">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-dt-purple align-top whitespace-nowrap">
                      {row.faculty}
                    </th>
                    <td className="px-4 py-3 text-sm text-neutral-700 align-top whitespace-nowrap">
                      {row.example_majors}
                    </td>
                    <td className="px-4 py-3 text-sm text-neutral-900 font-semibold text-right align-top whitespace-nowrap">
                      {row.tuition_per_semester}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="grid gap-4 md:hidden mt-4">
            {system.tuition_rows!.map((row) => (
              <div
                key={row.faculty}
                className="rounded-xl border border-dt-purple/20 bg-white p-4 shadow-sm"
              >
                <div className="text-sm font-semibold text-dt-purple mb-1">{row.faculty}</div>
                <p className="text-xs text-neutral-700 mb-3">{row.example_majors}</p>
                <div className="flex items-baseline justify-between gap-3 border-t border-neutral-200 pt-2">
                  <div className="text-[11px] font-semibold text-neutral-700">
                    Học phí + tạp phí / kỳ
                  </div>
                  <div className="text-sm font-medium text-neutral-900">
                    {row.tuition_per_semester}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {system.tuition_note_vi && (
            <p className="mt-3 text-xs text-neutral-500">
              {system.tuition_note_vi}
            </p>
          )}
        </div>
      </section>
      {system.scholarships && system.scholarships.length > 0 && (
        <section>
          <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
            <h3
              className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
              style={{ background: '#b115ee' }}
            >
              Học bổng hệ Đại học
            </h3>
            <div className="space-y-4 mt-3">
              {system.scholarships.map((scholarship) => (
                <div
                  key={scholarship.id}
                  className="bg-white rounded-xl border border-dt-purple/30 shadow-sm p-4 text-sm text-neutral-700 space-y-2"
                >
                  <h4 className="text-base font-semibold text-dt-purple text-center">
                    {scholarship.title_vi}
                  </h4>
                  {scholarship.highlight_vi && (
                    <p className="text-sm text-neutral-700 text-center">
                      {scholarship.highlight_vi}
                    </p>
                  )}

                  {scholarship.benefits_vi && scholarship.benefits_vi.length > 0 && (
                    <div>
                      <p className="font-semibold text-neutral-800 mb-1">Quyền lợi:</p>
                      <ul className="list-disc list-inside space-y-0.5">
                        {scholarship.benefits_vi.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {scholarship.duration_vi && (
                    <p className="text-sm text-neutral-700">
                      <span className="font-semibold">Thời gian tối đa:</span> {scholarship.duration_vi}
                    </p>
                  )}

                  {scholarship.maintenance_vi && scholarship.maintenance_vi.length > 0 && (
                    <div>
                      <p className="font-semibold text-neutral-800 mb-1">Điều kiện duy trì:</p>
                      <ul className="list-disc list-inside space-y-0.5">
                        {scholarship.maintenance_vi.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {scholarship.notes_vi && scholarship.notes_vi.length > 0 && (
                    <div className="text-xs text-neutral-500">
                      {scholarship.notes_vi.map((item) => (
                        <p key={item}>{item}</p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {system.application_rounds &&
        system.application_rounds.headers?.length > 0 &&
        system.application_rounds.rows?.length > 0 && (
          <section>
            <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
              <h3
                className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
                style={{ background: '#b115ee' }}
              >
                Lịch nộp hồ sơ
              </h3>
              {/* Desktop: narrow 'Đợt' column, wide centered date column */}
              <div className="hidden md:block overflow-x-auto mt-3">
                <table className="min-w-full table-fixed text-sm text-neutral-800">
                  <thead className="bg-dt-purple/5">
                    <tr>
                      {system.application_rounds.headers.map((header) => (
                        <th
                          key={header.key}
                          className={
                            'px-4 py-3 text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap ' +
                            (header.key === 'round'
                              ? 'text-left w-24'
                              : 'text-center')
                          }
                        >
                          {header.label_vi}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {system.application_rounds.rows.map((row) => (
                      <tr key={row.label_vi} className="border-t border-neutral-200">
                        {system.application_rounds!.headers.map((header, index) => {
                          if (header.key === 'round') {
                            return (
                              <td
                                key={header.key}
                                className="px-4 py-3 text-sm font-semibold text-dt-purple align-top whitespace-nowrap w-24"
                              >
                                {row.label_vi}
                              </td>
                            );
                          }
                          const value = row.values?.[header.key] ?? '—';
                          return (
                            <td
                              key={header.key}
                              className="px-4 py-3 text-sm text-neutral-900 align-top whitespace-nowrap text-center"
                            >
                              {value}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Mobile: keep existing simple table */}
              <div className="md:hidden overflow-x-auto mt-3">
                <table className="min-w-full text-sm text-neutral-800">
                  <thead className="bg-dt-purple/5">
                    <tr>
                      {system.application_rounds.headers.map((header) => (
                        <th
                          key={header.key}
                          className="px-4 py-3 text-left text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap"
                        >
                          {header.label_vi}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {system.application_rounds.rows.map((row) => (
                      <tr key={row.label_vi} className="border-t border-neutral-200">
                        {system.application_rounds!.headers.map((header) => {
                          if (header.key === 'round') {
                            return (
                              <td
                                key={header.key}
                                className="px-4 py-3 text-sm font-semibold text-dt-purple align-top whitespace-nowrap"
                              >
                                {row.label_vi}
                              </td>
                            );
                          }
                          const value = row.values?.[header.key] ?? '—';
                          return (
                            <td
                              key={header.key}
                              className="px-4 py-3 text-sm text-neutral-900 align-top whitespace-nowrap"
                            >
                              {value}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {system.application_rounds.notes_vi &&
                system.application_rounds.notes_vi.length > 0 && (
                  <div className="mt-3 text-xs text-neutral-500 space-y-1">
                    {system.application_rounds.notes_vi.map((note) => (
                      <p key={note}>{note}</p>
                    ))}
                  </div>
                )}
            </div>
          </section>
        )}
    </div>
  );
}

type GraduateSystem = {
  enabled?: boolean;
  tuition_title_vi?: string;
  tuition_note_vi?: string;
  tuition_rows?: {
    faculty: string;
    example_majors: string;
    tuition_per_semester: string;
  }[];
  application_rounds?: {
    headers: { key: string; label_vi: string }[];
    rows: { label_vi: string; values: Record<string, string> }[];
    notes_vi?: string[];
  };
  programs?: {
    id: string;
    level: string;
    faculty_vi: string;
    major_vi: string;
    major_en: string;
    instruction_lang: string[];
    entry_months?: string[];
    notes_vi?: string;
  }[];
  requirements?: {
    label: string;
    value: string;
  }[];
  scholarships?: {
    id: string;
    title_vi: string;
    highlight_vi?: string;
    benefits_vi?: string[];
    duration_vi?: string;
    maintenance_vi?: string[];
    notes_vi?: string[];
  }[];
};

function GraduateSystemPanel({ system }: { system: GraduateSystem }) {
  if (!system) return null;

  const hasRows = Array.isArray(system.tuition_rows) && system.tuition_rows.length > 0;
  const hasPrograms = Array.isArray(system.programs) && system.programs.length > 0;

  if (!hasRows) {
    return <GenericSystemPanel label="Thạc sĩ + Tiến sĩ" />;
  }

  return (
    <div className="space-y-4">
      {hasPrograms && (
        <section>
          <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
            <h3
              className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
              style={{ background: '#b115ee' }}
            >
              Danh sách ngành học hệ Thạc sĩ &amp; Tiến sĩ
            </h3>
            <p className="text-sm text-neutral-700 mb-3">
              Xem danh sách chi tiết các ngành hệ Thạc sĩ &amp; Tiến sĩ tại trường, bao gồm khoa, ngành và ngôn ngữ giảng dạy.
            </p>
            <div className="space-y-6 mt-2">
              {(() => {
                const grouped: Record<string, any[]> = {};
                (system.programs || []).forEach((p: any) => {
                  const faculty = p.faculty_vi || 'Khác';
                  if (!grouped[faculty]) grouped[faculty] = [];
                  grouped[faculty].push(p);
                });

                return Object.entries(grouped).map(([faculty, list]) => (
                  <div
                    key={faculty}
                    className="border-b border-neutral-200 pb-4 last:border-b-0 last:pb-0"
                  >
                    <h4 className="text-sm md:text-base font-semibold text-neutral-900 mb-2">
                      {faculty}
                    </h4>
                    <div className="overflow-x-auto">
                      <table className="min-w-full table-fixed text-xs md:text-sm text-neutral-800">
                        <thead className="bg-dt-purple/5">
                          <tr>
                            <th className="px-3 py-2 text-left font-semibold text-dt-purple align-bottom w-1/2">
                              Chương trình
                            </th>
                            <th className="px-3 py-2 text-center font-semibold text-dt-purple align-bottom w-1/12 whitespace-nowrap">
                              EN
                            </th>
                            <th className="px-3 py-2 text-center font-semibold text-dt-purple align-bottom w-1/12 whitespace-nowrap">
                              CH
                            </th>
                            <th className="px-3 py-2 text-center font-semibold text-dt-purple align-bottom w-1/4 whitespace-nowrap">
                              EN + CH
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {list.map((p: any) => (
                            <tr key={p.id} className="border-t border-neutral-200 align-top">
                              <td className="px-3 py-2 text-xs md:text-sm align-top">
                                <div className="font-semibold text-neutral-900">{p.major_vi}</div>
                                {p.major_en && (
                                  <div className="text-[11px] md:text-xs text-neutral-500">
                                    {p.major_en}
                                  </div>
                                )}
                              </td>
                              <td className="px-3 py-2 text-xs md:text-sm text-center align-top whitespace-nowrap">
                                {p.instruction_lang?.includes('en') ? '✓' : ''}
                              </td>
                              <td className="px-3 py-2 text-xs md:text-sm text-center align-top whitespace-nowrap">
                                {p.instruction_lang?.includes('zh') ? '✓' : ''}
                              </td>
                              <td className="px-3 py-2 text-xs md:text-sm text-center align-top whitespace-nowrap">
                                {p.instruction_lang?.includes('en') && p.instruction_lang?.includes('zh')
                                  ? '✓'
                                  : ''}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ));
              })()}

              <p className="mt-1 text-[11px] md:text-xs text-neutral-500">
                * Thông tin chỉ mang tính tham khảo, có thể thay đổi theo từng năm tuyển sinh. Vui lòng kiểm tra website chính thức của trường để cập nhật mới nhất.
              </p>
            </div>
          </div>
        </section>
      )}

      {system.requirements && system.requirements.length > 0 && (
        <section>
          <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
            <h3
              className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
              style={{ background: '#b115ee' }}
            >
              Yêu cầu đầu vào
            </h3>
            {/* Desktop: 2 cột, tiêu đề bên trái, nội dung bên phải */}
            <div className="hidden md:block overflow-x-auto mt-3">
              <table className="min-w-full text-sm text-neutral-800">
                <tbody>
                  {system.requirements.map((item) => (
                    <tr
                      key={item.label}
                      className="border-b last:border-b-0 border-neutral-200"
                    >
                      <th className="text-left font-semibold text-dt-purple px-4 py-2 align-top w-40">
                        {item.label}
                      </th>
                      <td className="px-4 py-2 text-neutral-700">
                        {useIsClient() ? (
                          <ul className="list-disc list-inside space-y-0.5">
                            {String(item.value)
                              .split('\n')
                              .map((line, index) => (
                                <li key={index}>{line}</li>
                              ))}
                          </ul>
                        ) : (
                          String(item.value)
                            .split('\n')
                            .map((line, index) => (
                              <span
                                key={index}
                                className={index > 0 ? 'block' : undefined}
                              >
                                {line}
                              </span>
                            ))
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile: tiêu đề ở trên, nội dung bên dưới */}
            <div className="md:hidden mt-3 divide-y divide-neutral-200">
              {system.requirements.map((item) => (
                <div key={item.label} className="py-3">
                  <div className="text-sm font-semibold text-dt-purple mb-1 text-center">
                    {item.label}
                  </div>
                  <div className="text-sm text-neutral-700">
                    {useIsClient() ? (
                      <ul className="list-disc list-inside space-y-0.5 text-left">
                        {String(item.value)
                          .split('\n')
                          .map((line, index) => (
                            <li key={index}>{line}</li>
                          ))}
                      </ul>
                    ) : (
                      String(item.value)
                        .split('\n')
                        .map((line, index) => (
                          <span
                            key={index}
                            className={index > 0 ? 'block' : undefined}
                          >
                            {line}
                          </span>
                        ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
          <h3
            className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
            style={{ background: '#b115ee' }}
          >
            {system.tuition_title_vi || 'Bảng học phí theo kỳ'}
          </h3>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto mt-3">
            <table className="min-w-full text-sm text-neutral-800">
              <thead className="bg-dt-purple/5">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap">
                    Khoa / Nhóm ngành
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap">
                    Ngành tiêu biểu
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap">
                    Tổng học phí &amp; tạp phí
                  </th>
                </tr>
              </thead>
              <tbody>
                {system.tuition_rows!.map((row) => (
                  <tr key={row.faculty} className="border-t border-neutral-200">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-dt-purple align-top whitespace-nowrap">
                      {row.faculty}
                    </th>
                    <td className="px-4 py-3 text-sm text-neutral-700 align-top whitespace-nowrap">
                      {row.example_majors}
                    </td>
                    <td className="px-4 py-3 text-sm text-neutral-900 font-semibold text-right align-top whitespace-nowrap">
                      {row.tuition_per_semester}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="grid gap-4 md:hidden mt-4">
            {system.tuition_rows!.map((row) => (
              <div
                key={row.faculty}
                className="rounded-xl border border-dt-purple/20 bg-white p-4 shadow-sm"
              >
                <div className="text-sm font-semibold text-dt-purple mb-1">
                  {row.faculty}
                </div>
                <p className="text-xs text-neutral-700 mb-3">{row.example_majors}</p>
                <div className="flex items-baseline justify-between gap-3 border-t border-neutral-200 pt-2">
                  <div className="text-[11px] font-semibold text-neutral-700">
                    Học phí + tạp phí / kỳ
                  </div>
                  <div className="text-sm font-medium text-neutral-900">
                    {row.tuition_per_semester}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {system.tuition_note_vi && (
            <p className="mt-3 text-xs text-neutral-500">
              {system.tuition_note_vi}
            </p>
          )}
        </div>
      </section>

      {system.scholarships && system.scholarships.length > 0 && (
        <section>
          <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
            <h3
              className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
              style={{ background: '#b115ee' }}
            >
              Học bổng hệ Thạc sĩ &amp; Tiến sĩ
            </h3>
            <div className="space-y-4 mt-3">
              {system.scholarships.map((scholarship) => (
                <div
                  key={scholarship.id}
                  className="bg-white rounded-xl border border-dt-purple/30 shadow-sm p-4 text-sm text-neutral-700 space-y-2"
                >
                  <h4 className="text-base font-semibold text-dt-purple text-center">
                    {scholarship.title_vi}
                  </h4>
                  {scholarship.highlight_vi && (
                    <p className="text-sm text-neutral-700 text-center">
                      {scholarship.highlight_vi}
                    </p>
                  )}

                  {scholarship.benefits_vi && scholarship.benefits_vi.length > 0 && (
                    <div>
                      <p className="font-semibold text-neutral-800 mb-1">Quyền lợi:</p>
                      <ul className="list-disc list-inside space-y-0.5">
                        {scholarship.benefits_vi.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {scholarship.duration_vi && (
                    <p className="text-sm text-neutral-700">
                      <span className="font-semibold">Thời gian tối đa:</span>{' '}
                      {scholarship.duration_vi}
                    </p>
                  )}

                  {scholarship.maintenance_vi && scholarship.maintenance_vi.length > 0 && (
                    <div>
                      <p className="font-semibold text-neutral-800 mb-1">Điều kiện duy trì:</p>
                      <ul className="list-disc list-inside space-y-0.5">
                        {scholarship.maintenance_vi.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {scholarship.notes_vi && scholarship.notes_vi.length > 0 && (
                    <div className="text-xs text-neutral-500">
                      {scholarship.notes_vi.map((item) => (
                        <p key={item}>{item}</p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {system.application_rounds &&
        system.application_rounds.headers?.length > 0 &&
        system.application_rounds.rows?.length > 0 && (
          <section>
            <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
              <h3
                className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
                style={{ background: '#b115ee' }}
              >
                Lịch nộp hồ sơ
              </h3>

              {/* Desktop: full table with balanced columns */}
              <div className="hidden md:block overflow-x-auto mt-3">
                <table className="min-w-full table-fixed text-sm text-neutral-800">
                  <thead className="bg-dt-purple/5">
                    <tr>
                      {system.application_rounds.headers.map((header) => (
                        <th
                          key={header.key}
                          className={
                            'px-4 py-3 text-xs font-semibold text-dt-purple align-bottom whitespace-nowrap ' +
                            (header.key === 'round'
                              ? 'text-left w-24'
                              : 'text-center w-1/2')
                          }
                        >
                          {header.label_vi}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {system.application_rounds.rows.map((row) => (
                      <tr key={row.label_vi} className="border-t border-neutral-200">
                        {system.application_rounds!.headers.map((header) => {
                          if (header.key === 'round') {
                            return (
                              <td
                                key={header.key}
                                className="px-4 py-3 text-sm font-semibold text-dt-purple align-top whitespace-nowrap w-24"
                              >
                                {row.label_vi}
                              </td>
                            );
                          }
                          const value = row.values?.[header.key] ?? '—';
                          return (
                            <td
                              key={header.key}
                              className="px-4 py-3 text-sm text-neutral-900 align-top whitespace-nowrap text-center"
                            >
                              {value}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile: stacked cards per round */}
              <div className="md:hidden mt-3 space-y-3">
                {system.application_rounds.rows.map((row) => (
                  <div
                    key={row.label_vi}
                    className="rounded-xl border border-dt-purple/20 bg-white p-3 shadow-sm text-sm text-neutral-800"
                  >
                    <div className="font-semibold text-dt-purple mb-1">{row.label_vi}</div>
                    <div className="space-y-1">
                      {system.application_rounds!.headers
                        .filter((h) => h.key !== 'round')
                        .map((header) => {
                          const value = row.values?.[header.key] ?? '—';
                          if (!value || value === '—') return null;
                          return (
                            <div key={header.key} className="flex justify-between gap-2">
                              <span className="text-xs font-semibold text-neutral-600">
                                {header.label_vi}
                              </span>
                              <span className="text-xs text-neutral-900 text-right">
                                {value}
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                ))}
              </div>

              {system.application_rounds.notes_vi &&
                system.application_rounds.notes_vi.length > 0 && (
                  <div className="mt-3 text-xs text-neutral-500 space-y-1">
                    {system.application_rounds.notes_vi.map((note) => (
                      <p key={note}>{note}</p>
                    ))}
                  </div>
                )}
            </div>
          </section>
        )}
    </div>
  );
}

const datasets: Record<string, SchoolData> = {
  ncku: nckuData as SchoolData,
  // ntuData has a slightly different systems shape; cast via unknown to satisfy the SchoolData type.
  ntu: ntuData as unknown as SchoolData,
  tamkang: tamkangData as unknown as SchoolData,
};

export default function SchoolPage({ params }: PageProps) {
  const resolvedKey = (SCHOOL_ALIASES[params.school] ?? params.school) as keyof typeof datasets;
  const data = datasets[resolvedKey as string];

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

  const languagePrograms = (systems as any)['he-ngon-ngu']?.programs ?? [];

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
        {/* Hero + gallery */}
        <section className="mb-6">
          <div className="flex flex-col md:flex-row gap-6 items-stretch">
            <div className="w-full md:w-1/2 min-w-0">
              <h1 className="text-2xl md:text-3xl font-bold text-dt-purple mb-2">
                <span className="block">{school.name_zh}</span>
                <span className="block text-xl md:text-2xl text-dt-purple/80">{school.name_vi}</span>
              </h1>
              {school.intro_vi && (
                <p className="text-sm text-neutral-700 leading-relaxed mb-3">{school.intro_vi}</p>
              )}
              <dl className="space-y-1 text-xs text-neutral-700">
                <div className="flex">
                  <dt className="w-24 text-neutral-500">Khu vực</dt>
                  <dd>{getRegionLabel(school.region)}</dd>
                </div>
                <div className="flex">
                  <dt className="w-24 text-neutral-500">Thành phố</dt>
                  <dd>{getCityLabel(school.city)}</dd>
                </div>
                {school.address_vi && (
                  <div className="flex">
                    <dt className="w-24 text-neutral-500">Địa chỉ</dt>
                    <dd className="leading-snug md:whitespace-nowrap">
                      {String(school.address_vi).replace(/\n/g, ' ')}
                    </dd>
                  </div>
                )}
                {school.website && (
                  <div className="flex">
                    <dt className="w-24 text-neutral-500">Website</dt>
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
            {school.gallery && school.gallery.length > 0 && (
              <div className="w-full md:w-1/2 flex-shrink-0">
                <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden bg-neutral-100 mb-3">
                  <Image
                    src={school.gallery[activeImageIndex]}
                    alt={fullTitle}
                    fill
                    className="object-cover"
                  />

                  {/* Prev/next controls removed */}
                </div>

                {school.gallery.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {school.gallery.map((src, index) => (
                      <button
                        key={`${src}-${index}`}
                        type="button"
                        onClick={() => setActiveImageIndex(index)}
                        className={`relative h-16 md:h-18 rounded-xl overflow-hidden border flex-1 min-w-0 max-w-[7rem] md:max-w-[8rem] ${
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

        {/* Tabs + system panel */}
        <section className="mb-8">
          <SystemTabs systems={systems} activeKey={activeSystem} onChange={setActiveSystem} />
          {!activeSystemData || !activeSystemData.enabled ? (
            <GenericSystemPanel label={SYSTEM_LABELS[activeSystem] ?? activeSystem} />
          ) : activeSystem === 'he-ngon-ngu' ? (
            <LanguageSystemPanel system={activeSystemData as any} />
          ) : activeSystem === 'he-dai-hoc' ? (
            <UndergraduateSystemPanel system={activeSystemData as any} />
          ) : activeSystem === 'he-thac-si-tien-si' ? (
            <GraduateSystemPanel system={activeSystemData as GraduateSystem} />
          ) : (
            <GenericSystemPanel label={SYSTEM_LABELS[activeSystem] ?? activeSystem} />
          )}
        </section>

        {/* Dormitory info: moved below all academic systems */}
        <section className="mb-6">
          <div className="bg-white rounded-xl border border-dt-purple/10 shadow-sm p-4 md:p-5">
            <h2
              className="text-lg font-semibold text-white mb-3 text-left inline-block px-3 py-1 rounded-lg"
              style={{ background: '#b115ee' }}
            >
              Ký túc xá
            </h2>

            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full text-sm table-fixed text-center text-neutral-800">
                <thead className="bg-dt-purple/5">
                  <tr>
                    <th className="px-4 py-3 text-xs font-semibold text-dt-purple align-bottom w-1/3">
                      Dorm
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-dt-purple align-bottom w-1/3">
                      Loại phòng
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-dt-purple align-bottom w-1/3">
                      Chi phí
                    </th>
                  </tr>
                </thead>
                <tbody className="text-neutral-800">
                  <tr className="border-t border-neutral-200">
                    <th className="px-4 py-3 text-sm font-semibold align-top w-1/3">
                      <span className="text-dt-purple hover:text-dt-purple/90 hover:underline cursor-pointer">
                        Prince House
                      </span>
                    </th>
                    <td className="px-4 py-3 text-sm align-top w-1/3">Phòng đơn</td>
                    <td className="px-4 py-3 text-sm text-neutral-900 font-semibold align-top w-1/3">
                      TWD 8,590 / tháng
                      <span className="block text-xs text-neutral-500">(đã bao gồm tiền nước)</span>
                    </td>
                  </tr>
                  <tr className="border-t border-neutral-200">
                    <th className="px-4 py-3 text-sm font-semibold align-top w-1/3">
                      <span className="text-dt-purple hover:text-dt-purple/90 hover:underline cursor-pointer">
                        Prince House
                      </span>
                    </th>
                    <td className="px-4 py-3 text-sm align-top w-1/3">Phòng đôi</td>
                    <td className="px-4 py-3 text-sm text-neutral-900 font-semibold align-top w-1/3">
                      TWD 5,620 / tháng
                      <span className="block text-xs text-neutral-500">(đã bao gồm tiền nước)</span>
                    </td>
                  </tr>
                  <tr className="border-t border-neutral-200">
                    <th className="px-4 py-3 text-sm font-semibold align-top w-1/3">
                      <span className="text-dt-purple hover:text-dt-purple/90 hover:underline cursor-pointer">
                        Guo Qing Dorm (IYC)
                      </span>
                    </th>
                    <td className="px-4 py-3 text-sm align-top w-1/3">Phòng đôi </td>
                    <td className="px-4 py-3 text-sm text-neutral-900 font-semibold align-top w-1/3">
                      TWD 11,900 – 12,900 / kỳ
                      <span className="block text-xs text-neutral-500">(đã bao gồm nước &amp; điện)</span>
                    </td>
                  </tr>
                  <tr className="border-t border-neutral-200">
                    <th className="px-4 py-3 text-sm font-semibold align-top w-1/3">
                      <span className="text-dt-purple hover:text-dt-purple/90 hover:underline cursor-pointer">
                        General Dorms
                      </span>
                    </th>
                    <td className="px-4 py-3 text-sm align-top w-1/3">Phòng đôi hoặc phòng 4 người</td>
                    <td className="px-4 py-3 text-sm text-neutral-900 font-semibold align-top w-1/3">
                      TWD 7,900 – 12,900 / kỳ
                    </td>
                  </tr>
                  <tr className="border-t border-neutral-200">
                    <th className="px-4 py-3 text-sm font-semibold align-top w-1/3">
                      <span className="text-dt-purple hover:text-dt-purple/90 hover:underline cursor-pointer">
                        Yuantong Dorm
                      </span>
                    </th>
                    <td className="px-4 py-3 text-sm align-top w-1/3">Phòng 4 người</td>
                    <td className="px-4 py-3 text-sm text-neutral-900 font-semibold align-top w-1/3">
                      TWD 19,000 / kỳ
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="grid gap-3 md:hidden">
              <div className="rounded-xl border border-dt-purple/20 bg-white p-3 shadow-sm">
                <div className="text-sm font-semibold text-dt-purple">Prince House</div>
                <p className="mt-1 text-xs text-neutral-700">Phòng đơn</p>
                <p className="mt-2 text-sm font-semibold text-neutral-900">TWD 8,590 / tháng</p>
                <p className="mt-1 text-[11px] text-neutral-600">(đã bao gồm tiền nước)</p>
              </div>

              <div className="rounded-xl border border-dt-purple/20 bg-white p-3 shadow-sm">
                <div className="text-sm font-semibold text-dt-purple">Prince House</div>
                <p className="mt-1 text-xs text-neutral-700">Phòng đôi</p>
                <p className="mt-2 text-sm font-semibold text-neutral-900">TWD 5,620 / tháng</p>
                <p className="mt-1 text-[11px] text-neutral-600">(đã bao gồm tiền nước)</p>
              </div>

              <div className="rounded-xl border border-dt-purple/20 bg-white p-3 shadow-sm">
                <div className="text-sm font-semibold text-dt-purple">Guo Qing Dorm (IYC)</div>
                <p className="mt-1 text-xs text-neutral-700">Phòng đôi (2 người)</p>
                <p className="mt-2 text-sm font-semibold text-neutral-900">TWD 11,900 – 12,900 / kỳ</p>
                <p className="mt-1 text-[11px] text-neutral-600">(đã bao gồm nước &amp; điện)</p>
              </div>

              <div className="rounded-xl border border-dt-purple/20 bg-white p-3 shadow-sm">
                <div className="text-sm font-semibold text-dt-purple">General Dorms</div>
                <p className="mt-1 text-xs text-neutral-700">Phòng đôi hoặc phòng 4 người</p>
                <p className="mt-2 text-sm font-semibold text-neutral-900">TWD 7,900 – 12,900 / kỳ</p>
              </div>

              <div className="rounded-xl border border-dt-purple/20 bg-white p-3 shadow-sm">
                <div className="text-sm font-semibold text-dt-purple">Yuantong Dorm</div>
                <p className="mt-1 text-xs text-neutral-700">Phòng 4 người</p>
                <p className="mt-2 text-sm font-semibold text-neutral-900">TWD 19,000 / kỳ</p>
              </div>
            </div>

            <div className="mt-3 text-xs text-neutral-500 space-y-1">
              <p>• Thông tin chi phí mang tính tham khảo và có thể thay đổi theo năm học.</p>
            </div>
          </div>
        </section>

        {/* Footer CTA reuse */}
        <CTA />

        {/* Back to search page - moved to very end of page */}
        <section className="mb-8 mt-8">
          <div className="flex flex-wrap justify-center gap-4">
            {languagePrograms.length > 0 ? (
              languagePrograms.map((program: any) => (
                <Link
                  key={program.id}
                  href={program.path}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gradient-to-r from-dt-purple to-dt-pink text-sm font-semibold text-white shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
                >
                  Quay lại trang tìm kiếm
                </Link>
              ))
            ) : (
              <Link
                href="/taiwan-schools"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-gradient-to-r from-dt-purple to-dt-pink text-sm font-semibold text-white shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                Quay lại trang tìm kiếm
              </Link>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
