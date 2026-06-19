"use client";
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="w-full bg-dt-purple sticky top-0 z-30 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center pl-0 pr-4 py-2">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-sm">
            <Image src="/logo.svg" alt="Dream Taiwan" width={36} height={36} />
          </div>
          {/* <span className="font-bold text-xl text-dt-purple">Dream Taiwan</span> */}
        </Link>
        <div className="flex-1 flex justify-center">
          <nav className="flex gap-6">
            <Link href="/" className="text-sm text-white hover:text-dt-orange font-medium transition">
              Trang chủ
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
