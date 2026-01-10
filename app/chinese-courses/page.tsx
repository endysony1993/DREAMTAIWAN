import { getCourses } from '../../lib/courses';

export const metadata = {
  title: 'Khóa học tiếng Trung',
  description: 'Khóa học tiếng Trung chuyên nghiệp tại Đài Loan, phù hợp mọi trình độ.',
};

export default function ChineseCoursesPage() {
  const courses = getCourses();
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-dt-purple mb-6">Khóa học tiếng Trung</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {courses.map((c) => (
          <div key={c.id} className="bg-white rounded-xl shadow p-6 border-t-4 border-dt-pink">
            <h2 className="text-xl font-bold text-dt-purple mb-2">{c.title}</h2>
            <div className="text-neutral-700 mb-2">{c.desc}</div>
            <div className="text-dt-orange font-bold text-lg mb-2">{c.price}</div>
            <a href="/lp/chinese-trial" className="inline-block mt-2 px-6 py-2 rounded-full border-2 border-dt-pink text-dt-pink font-semibold hover:bg-dt-pink hover:text-white transition">Đăng ký học thử miễn phí</a>
          </div>
        ))}
      </div>
    </div>
  );
}
