import LeadForm from './LeadForm';

const circlePoints = [
  'Đội ngũ từng học tập và làm việc tại Đài Loan',
  'Lộ trình học phù hợp ngân sách của bạn',
  'Tư vấn chọn trường và ngành học phù hợp',
  'Hỗ trợ hồ sơ và xin học bổng trọn gói',
];

export default function CTA() {
  return (
    <section className="relative mb-12 flex w-full flex-col items-stretch gap-6 overflow-hidden rounded-2xl border border-dt-purple/10 bg-dt-lavender p-5 shadow-xl sm:rounded-3xl sm:p-6 md:flex-row md:gap-8 md:p-10">
      {/* Decorative background accents */}
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-dt-purple/20 to-dt-pink/10 blur-2xl" />
        <div className="absolute -right-10 bottom-0 h-44 w-44 rounded-full bg-gradient-to-tl from-dt-pink/25 to-dt-purple/10 blur-2xl" />
      </div>

      <div className="relative z-10 flex-1 space-y-4 text-center md:text-left">
        <span className="inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-dt-purple shadow-sm border border-dt-purple/10">
          Tư vấn miễn phí 1:1
        </span>
        <h2 className="text-[1.1rem] sm:text-2xl md:text-3xl font-bold text-dt-purple leading-snug whitespace-nowrap">
          Dream Taiwan - Giấc mơ Đài Loan
        </h2>

        <div className="mx-auto mt-3 w-full max-w-[360px]">
          <ul className="relative grid grid-cols-2 gap-3 sm:gap-4">
            <div className="pointer-events-none absolute left-1/2 top-[25%] h-[50%] w-[2px] -translate-x-1/2 bg-dt-purple/60" />
            <div className="pointer-events-none absolute top-1/2 left-[25%] h-[2px] w-[50%] -translate-y-1/2 bg-dt-purple/60" />

            <div className="pointer-events-none absolute top-1/2 left-[25%] h-[2px] w-[50%] -translate-y-1/2">
              <span
                className="absolute -top-[4px] h-2.5 w-2.5 rounded-full bg-dt-pink shadow-[0_0_14px_rgba(228,90,199,0.9)]"
                style={{ animation: 'dt-connector-h 3.2s ease-in-out infinite' }}
              />
            </div>

            <div className="pointer-events-none absolute left-1/2 top-[25%] h-[50%] w-[2px] -translate-x-1/2">
              <span
                className="absolute -left-[4px] h-2.5 w-2.5 rounded-full bg-dt-pink shadow-[0_0_14px_rgba(228,90,199,0.9)]"
                style={{ animation: 'dt-connector-v 3.2s ease-in-out infinite' }}
              />
            </div>

            {circlePoints.map((item, index) => (
              <li
                key={item}
                className="relative z-10 flex aspect-square items-center justify-center rounded-full border border-dt-purple/55 bg-white p-4 text-center text-[11px] font-semibold leading-snug text-dt-purple shadow-[0_8px_20px_rgba(107,47,184,0.16)] transition-transform duration-300 hover:scale-[1.03] hover:shadow-[0_10px_28px_rgba(107,47,184,0.24)] sm:text-xs"
                style={{ animation: `dt-circle-glow 2.6s ease-in-out ${index * 0.35}s infinite` }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div id="cta-bottom" className="relative z-10 w-full max-w-none md:max-w-md scroll-mt-6">
        <div className="rounded-2xl border border-dt-purple/10 bg-white/90 px-4 py-5 shadow-md backdrop-blur-sm md:px-5 md:py-6">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
