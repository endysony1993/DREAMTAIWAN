export const metadata = {
  title: 'Câu hỏi thường gặp',
  description: 'Các câu hỏi thường gặp về Dream Taiwan và giải đáp.',
};

const faqs = [
  { q: 'Dream Taiwan cung cấp những dịch vụ gì?', a: 'Chúng tôi cung cấp các khóa học tiếng Trung và tư vấn du học Đài Loan, hỗ trợ học sinh Việt Nam đến Đài Loan học tập thuận lợi.' },
  { q: 'Làm sao để liên hệ Dream Taiwan?', a: 'Bạn có thể liên hệ qua form trên website hoặc email với chúng tôi.' },
  { q: 'Có cần biết tiếng Trung để đăng ký học ở Đài Loan không?', a: 'Một số trường có chương trình dạy bằng tiếng Anh, nhưng biết tiếng Trung cơ bản sẽ giúp bạn thích nghi cuộc sống tốt hơn.' },
];

export default function FAQPage() {
  return (
    <div className="py-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-dt-purple mb-6">Câu hỏi thường gặp</h1>
      <ul className="space-y-6">
        {faqs.map((f, i) => (
          <li key={i} className="bg-white rounded-xl shadow p-6 border-l-4 border-dt-purple">
            <div className="font-bold text-dt-purple mb-2">Q: {f.q}</div>
            <div className="text-neutral-700">A: {f.a}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
