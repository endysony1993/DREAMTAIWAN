import Timeline from '../../components/Timeline';
import CTA from '../../components/CTA';

export const metadata = {
  title: 'Tư vấn du học Đài Loan',
  description: 'Tư vấn du học Đài Loan trọn gói: hỗ trợ hồ sơ, chọn trường, hướng dẫn cuộc sống.',
};

export default function ConsultingPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-dt-purple mb-6">Tư vấn du học Đài Loan</h1>
      <Timeline />
      <CTA />
    </div>
  );
}
