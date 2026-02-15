const services = [
  {
    title: 'Học tiếng',
    description: 'Học tiếng Trung từ căn bản đến nâng cao, luyện thi TOCFL bài bản để chuẩn bị sẵn sàng du học và sinh sống tại Đài Loan.',
    icon: '🇹🇼',
    link: '/chinese-courses',
    color: 'from-dt-purple to-dt-pink',
    tag: 'TW',
  },
  {
    title: 'Du học',
    description: 'Tư vấn du học trọn gói: hỗ trợ hồ sơ, chọn trường, hướng dẫn cuộc sống, hiện thực hóa giấc mơ Đài Loan.',
    icon: '🎓',
    link: '/consulting',
    color: 'from-dt-purple to-dt-pink',
    tag: 'TW',
  },
];

export default function ServiceCards() {
  return (
    <section className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      {services.map((s) => (
        <a
          key={s.title}
          href={s.link}
          className={`group relative block bg-gradient-to-br from-white via-dt-purple/5 to-dt-pink/5 rounded-3xl shadow-[0_16px_40px_rgba(107,47,184,0.16)] p-8 md:p-10 border border-dt-purple/10 hover:border-dt-pink/40 hover:shadow-[0_22px_55px_rgba(107,47,184,0.22)] transition-transform transition-shadow duration-300`}
        >
          <div className="flex items-start justify-between mb-6">
            <span className="text-sm font-semibold tracking-[0.18em] uppercase text-dt-purple/70">
              {s.tag}
            </span>
            <div className="h-11 w-11 rounded-2xl bg-white shadow-md flex items-center justify-center text-2xl">
              {s.icon}
            </div>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-dt-purple mb-3 group-hover:text-dt-pink transition-colors">
            {s.title}
          </h2>
          <p className="text-neutral-700 leading-relaxed text-sm md:text-base">
            {s.description}
          </p>
          <div className="mt-8 flex justify-end">
            <span
              className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r ${s.color} text-white text-sm md:text-base font-semibold shadow-sm group-hover:shadow-md transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition`}
            >
              <span>Xem chi tiết</span>
              <span className="text-base">→</span>
            </span>
          </div>
        </a>
      ))}
    </section>
  );
}