import Image from 'next/image';

export default function ZaloButton() {
  return (
    <a
      href="https://zalo.me/84987251541"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Liên hệ Zalo: +84 987251541"
      className="fixed right-3 top-1/2 z-50 inline-flex -translate-y-1/2 items-center gap-2 rounded-full bg-[#0A68FF] px-3 py-2 text-white shadow-[0_12px_26px_rgba(13,110,253,0.35)] ring-1 ring-blue-300/40 transition-transform hover:-translate-y-[52%] hover:bg-[#035AE0] hover:shadow-[0_16px_32px_rgba(13,110,253,0.4)] sm:right-5 sm:px-4"
    >
      <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white shadow-inner">
        <Image
          src="/logo-zalo-vector.png"
          alt="Zalo"
          width={36}
          height={36}
          className="h-full w-full object-cover"
        />
      </span>
      <span className="hidden text-sm font-semibold text-white sm:inline">Chat Zalo</span>
    </a>
  );
}
