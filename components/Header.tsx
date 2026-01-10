"use client";
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Trang chủ' },
  {
    href: '/chuyen-muc/nganh-hoc-hoc-bong',
    label: 'Du học',
    children: [
      { href: '/chuyen-muc/nganh-hoc-hoc-bong/he-ngon-ngu', label: 'Hệ ngôn ngữ' },
      { href: '/chuyen-muc/nganh-hoc-hoc-bong/he-1-4', label: 'Hệ 1+4' },
      { href: '/chuyen-muc/nganh-hoc-hoc-bong/vua-hoc-vua-lam', label: 'Hệ vừa học vừa làm' },
      { href: '/chuyen-muc/nganh-hoc-hoc-bong/he-dai-hoc-chinh-quy', label: 'Hệ đại học chính quy' },
      { href: '/chuyen-muc/nganh-hoc-hoc-bong/he-chuyen-ban-quoc-te', label: 'Hệ chuyên ban quốc tế' },
      { href: '/chuyen-muc/nganh-hoc-hoc-bong/chuyen-he-hoc-tieng-len-dai-hoc', label: 'Chuyển từ hệ Học tiếng lên Đại học' },
      { href: '/chuyen-muc/nganh-hoc-hoc-bong/thac-si-tien-si', label: 'Thạc sĩ, Tiến sĩ' },
      { href: '/chuyen-muc/nganh-hoc-hoc-bong/xin-giay-nhap-hoc-dai-hoc', label: 'Xin giấy nhập học Đại học' },
      { href: '/chuyen-muc/nganh-hoc-hoc-bong/he-intense', label: 'Hệ Intense' },
      { href: '/chuyen-muc/nganh-hoc-hoc-bong/he-hoa-kieu', label: 'Hệ hoa kiều' },
      { href: '/chuyen-muc/nganh-hoc-hoc-bong/summer-camp-du-hoc-he', label: 'Summer camp du học hè' },
    ],
  },
  {
    href: '/chuyen-muc/luyen-thi-tocfl',
    label: 'Luyện thi TOCFL',
    children: [
      { href: '/chuyen-muc/luyen-thi-tocfl/lich-khai-giang', label: 'Lịch khai giảng' },
      { href: '/chuyen-muc/luyen-thi-tocfl/hoc-phi', label: 'Học phí' },
      { href: '/chuyen-muc/luyen-thi-tocfl/kinh-nghiem-thi', label: 'Kinh nghiệm thi' },
      { href: '/chuyen-muc/luyen-thi-tocfl/tai-lieu', label: 'Tài liệu tiếng Trung' },
      { href: '/chuyen-muc/luyen-thi-tocfl/tu-vung', label: 'Từ vựng' },
      { href: '/chuyen-muc/luyen-thi-tocfl/ngu-phap', label: 'Ngữ pháp' },
      { href: '/chuyen-muc/luyen-thi-tocfl/dang-ky-thi', label: 'Đăng ký thi' },
      { href: '/chuyen-muc/luyen-thi-tocfl/cach-tinh-diem', label: 'Cách tính điểm' },
    ],
  },
  {
    href: '/chuyen-muc/dich-vu-ho-so',
    label: 'Dịch vụ hồ sơ',
    children: [
      { href: '/chuyen-muc/dich-vu-ho-so/phi-ho-so', label: 'Phí dịch vụ' },
      { href: '/chuyen-muc/dich-vu-ho-so/ky-tuc-xa', label: 'Ký túc xá' },
    ],
  },
  {
    href: '/chuyen-muc/gioi-thieu',
    label: 'Giới thiệu',
    children: [
      { href: '/chuyen-muc/gioi-thieu/tuyen-dung', label: 'Tuyển dụng' },
      { href: '/chuyen-muc/gioi-thieu/feedback-sinh-vien', label: 'Feedback sinh viên' },
      { href: '/chuyen-muc/gioi-thieu/hoat-dong-cong-dong', label: 'Hoạt động cộng đồng' },
    ],
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="w-full bg-white/80 backdrop-blur border-b border-dt-purple/10 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto flex items-center pl-0 pr-4 py-3">
        <Link href="/" className="flex items-center gap-2 mr-auto">
          <Image src="/logo.svg" alt="Dream Taiwan" width={40} height={40} className="scale-150" />
          {/* <span className="font-bold text-xl text-dt-purple">Dream Taiwan</span> */}
        </Link>
        <nav className="hidden md:flex gap-6">
          {navLinks.map(item => (
            <div key={item.label} className="relative group">
              <Link
                href={item.href}
                className="text-dt-purple hover:text-dt-pink font-medium transition"
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="absolute left-0 top-full pt-2 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-opacity min-w-[220px] rounded-xl bg-white shadow-lg border border-violet-100">
                  <ul className="py-2 text-sm text-dt-purple">
                    {item.children.map(child => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block px-3 py-1.5 hover:bg-violet-50"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </nav>
        <button className="md:hidden flex items-center" onClick={() => setOpen(!open)} aria-label="Open menu">
          <svg width="28" height="28" fill="none" viewBox="0 0 24 24"><path stroke="#6B2FB8" strokeWidth="2" strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-dt-purple/10 px-4 pb-4 space-y-3">
          {navLinks.map(item => (
            <div key={item.label}>
              <Link
                href={item.href}
                className="block py-2 text-dt-purple font-semibold hover:text-dt-pink"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="ml-4 space-y-1">
                  {item.children.map(child => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block py-1 text-sm text-dt-purple/80 hover:text-dt-pink"
                      onClick={() => setOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
