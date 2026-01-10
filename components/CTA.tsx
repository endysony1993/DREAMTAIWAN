import LeadForm from './LeadForm';

export default function CTA() {
  return (
    <section className="w-full bg-dt-lavender rounded-2xl shadow-lg p-8 md:p-12 mb-12 flex flex-col md:flex-row items-center gap-8">
      <div className="flex-1">
        <h2 className="text-2xl md:text-3xl font-bold text-dt-purple mb-2">Đăng ký tư vấn, bắt đầu giấc mơ Đài Loan!</h2>
        <p className="text-neutral-700 mb-4">Hãy để lại thông tin liên hệ, chuyên viên sẽ hỗ trợ bạn lên kế hoạch học tiếng Trung hoặc du học Đài Loan.</p>
      </div>
      <div className="w-full max-w-md">
        <LeadForm />
      </div>
    </section>
  );
}
