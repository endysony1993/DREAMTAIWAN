import CTA from '../../../components/CTA';

export const metadata = {
  title: 'Học thử tiếng Trung miễn phí',
  description: 'Đăng ký học thử miễn phí khóa tiếng Trung tại Dream Taiwan.',
};

export default function ChineseTrialPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-dt-purple mb-6">Học thử tiếng Trung miễn phí</h1>
      <CTA />
    </div>
  );
}
