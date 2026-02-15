import Image from 'next/image';

export default function Hero() {
  return (
    <section className="w-full py-12 md:py-16 bg-gradient-to-r from-white via-dt-purple/5 to-dt-pink/10 text-slate-900 rounded-3xl shadow-md mb-12 border border-dt-purple/20">
      <div className="max-w-5xl mx-auto px-4 md:px-8 flex flex-col items-center text-center gap-8">
        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/80 border border-dt-purple/30 text-xs md:text-sm text-dt-purple font-semibold shadow-sm">
          <span className="uppercase tracking-[0.18em] text-dt-purple font-semibold">Trung Tâm Tư Vấn Du học DREAM TAIWAN</span>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 w-full justify-center">
          <div className="relative h-44 w-44 md:h-56 md:w-56 flex-shrink-0">
            <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-br from-dt-purple/20 via-dt-pink/20 to-amber-200/40" />
            <div className="absolute inset-0 rounded-[28px] bg-white shadow-md" />
            <Image
              src="/mascot.png"
              alt="Dream Taiwan mascot"
              fill
              priority
              className="object-contain relative z-10"
            />
          </div>

          <div className="max-w-xl text-left md:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight text-dt-purple">
              DU HỌC ĐÀI LOAN
            </h1>
            <ul className="text-sm md:text-base font-medium mb-6 space-y-3 text-slate-700">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white text-xs shadow-sm">
                  ✓
                </span>
                <span>Chi phí rẻ nhất Việt Nam.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white text-xs shadow-sm">
                  ✓
                </span>
                <span>Uy tín tuyệt đối: Chỉ thu phí sau khi đỗ.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white text-xs shadow-sm">
                  ✓
                </span>
                <span>Lộ trình riêng: Học tiếng, chọn trường, làm hồ sơ A-Z.</span>
              </li>
            </ul>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/contact"
                className="inline-block px-7 py-2.5 rounded-full bg-gradient-to-r from-dt-purple to-dt-pink text-white font-semibold shadow-sm hover:shadow-md transition-all text-sm md:text-base hover:-translate-y-0.5"
              >
                Đăng ký tư vấn miễn phí
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}