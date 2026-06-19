export default function Footer() {
  return (
    <footer className="mt-12 bg-dt-purple py-8 text-sm text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 text-center md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:text-left">
        <div className="space-y-2">
          <p className="font-bold text-white">
            Dream Taiwan &copy; {new Date().getFullYear()}
          </p>
          <p>Tư vấn du học Đài Loan</p>
          <p className="text-white/90">
            Số nhà 28, ngõ 31, Đường Xuân Khôi, Tổ 37 Phường Long Biên, Hà Nội, Việt Nam.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:justify-end">
          <a href="https://facebook.com/dreamtaiwan" target="_blank" rel="noopener" className="text-white hover:text-dt-orange">
            Facebook
          </a>
          <a href="https://tiktok.com/@dreamtaiwan" target="_blank" rel="noopener" className="text-white hover:text-dt-orange">
            TikTok
          </a>
        </div>
      </div>
    </footer>
  );
}
