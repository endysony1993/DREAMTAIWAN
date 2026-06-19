import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="w-full mb-10 md:mb-12">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[1.5rem] border border-dt-purple/15 bg-white shadow-[0_20px_60px_rgba(107,47,184,0.12)] sm:rounded-[2rem] xl:max-w-[1080px]">
        <div className="absolute left-3 top-3 z-10 sm:left-5 sm:top-5 md:left-8 md:top-8">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 shadow-[0_12px_30px_rgba(107,47,184,0.18)] ring-1 ring-dt-purple/10 backdrop-blur-sm sm:h-20 sm:w-20 md:h-28 md:w-28">
            <Image
              src="/logo.svg"
              alt="Dream Taiwan logo"
              width={72}
              height={72}
              className="h-auto w-9 sm:w-12 md:w-[4.5rem]"
            />
          </div>
        </div>

        <div className="relative w-full">
          <Image
            src="/Banner.png"
            alt="Dream Taiwan banner"
            width={1092}
            height={615}
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 90vw, 1080px"
            className="block h-auto w-full"
          />
        </div>

        <div className="absolute inset-x-0 bottom-2 z-10 hidden justify-center px-3 sm:bottom-4 sm:px-4 md:flex md:inset-x-auto md:bottom-auto md:left-[50%] md:top-[66%] md:px-0 lg:left-[50%] lg:top-[67%]">
          <Link
            href="#cta-bottom"
            className="pointer-events-auto inline-flex items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-dt-purple to-dt-pink px-4 py-2 text-xs font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl sm:px-5 sm:py-2.5 sm:text-sm md:px-7 md:py-3 md:text-base"
          >
            Đăng ký tư vấn miễn phí
          </Link>
        </div>
      </div>
    </section>
  );
}