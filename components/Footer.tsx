export default function Footer() {
  return (
    <footer className="bg-white border-t border-dt-purple/10 py-8 mt-12 text-center text-sm text-neutral-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-4">
        <div>
          <span className="font-bold text-dt-purple">Dream Taiwan</span> &copy; {new Date().getFullYear()}<br />
          Tư vấn du học Đài Loan & học tiếng Trung
        </div>
        <div className="flex gap-4 items-center">
          <a href="mailto:admin@dreamtaiwan.com" className="hover:text-dt-pink">admin@dreamtaiwan.com</a>
          <a href="https://facebook.com/dreamtaiwan" target="_blank" rel="noopener" className="hover:text-dt-pink">Facebook</a>
          <a href="https://instagram.com/dreamtaiwan" target="_blank" rel="noopener" className="hover:text-dt-pink">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
