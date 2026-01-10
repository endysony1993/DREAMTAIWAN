import CTA from '../../../components/CTA';

export const metadata = {
  title: 'Tư vấn du học Đài Loan',
  description: 'Đăng ký tư vấn du học Đài Loan cùng Dream Taiwan.',
};

export default function StudyTaiwanPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-dt-purple mb-6">Tư vấn du học Đài Loan</h1>
      <CTA />
    </div>
  );
}
