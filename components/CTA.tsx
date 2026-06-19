import LeadForm from './LeadForm';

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
        <h2 className="text-2xl md:text-3xl font-bold text-dt-purple leading-snug">
          Bắt đầu giấc mơ Đài Loan
        </h2>
        <p className="max-w-md text-sm text-neutral-700 md:text-base md:max-w-md">
          Hãy để lại thông tin, chuyên viên sẽ liên hệ với bạn.
        </p>
        <ul className="hidden gap-2 text-left text-xs text-neutral-700 md:grid">
            <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-dt-purple" />
            Đội ngũ đã từng học tập và làm việc tại Đài Loan
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-dt-purple" />
            Lộ trình học phù hợp ngân sách
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-dt-purple" />
            Tư vấn lựa chọn trường và ngành học phù hợp 
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-dt-purple" />
            Hỗ trợ hồ sơ và học bổng
          </li>
        
        </ul>
      </div>
      <div id="cta-bottom" className="relative z-10 w-full max-w-none md:max-w-md scroll-mt-6">
        <div className="rounded-2xl border border-dt-purple/10 bg-white/90 px-4 py-5 shadow-md backdrop-blur-sm md:px-5 md:py-6">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
