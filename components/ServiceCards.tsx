const services = [
  {
    title: 'Học tiếng Trung',
    description: 'Khóa học tiếng Trung chuyên nghiệp tại Đài Loan, phù hợp mọi trình độ, giúp bạn nâng cao năng lực tiếng Trung nhanh chóng.',
    icon: '🇹🇼',
    link: '/chinese-courses',
    color: 'from-dt-purple to-dt-pink',
  },
  {
    title: 'Tư vấn du học Đài Loan',
    description: 'Tư vấn du học Đài Loan trọn gói: hỗ trợ hồ sơ, chọn trường, hướng dẫn cuộc sống, hiện thực hóa giấc mơ Đài Loan.',
    icon: '🎓',
    link: '/consulting',
    color: 'from-dt-pink to-dt-orange',
  },
];

export default function ServiceCards() {
  return (
    <section className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      {services.map((s) => (
        <a key={s.title} href={s.link} className={`block bg-white rounded-2xl shadow-lg p-8 border-t-4 border-dt-orange hover:scale-105 transition group`}>
          <div className="text-4xl mb-4">{s.icon}</div>
          <h2 className="text-2xl font-bold text-dt-purple mb-2 group-hover:text-dt-pink transition">{s.title}</h2>
          <p className="text-neutral-700 mb-2">{s.description}</p>
          <span className="inline-block mt-2 text-dt-orange font-semibold">Tìm hiểu thêm →</span>
        </a>
      ))}
    </section>
  );
}