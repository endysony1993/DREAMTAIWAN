import CTA from '../../components/CTA';

export const metadata = {
  title: 'Liên hệ',
  description: 'Để lại thông tin liên hệ, Dream Taiwan sẽ hỗ trợ bạn.',
};

export default function ContactPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-dt-purple mb-6">Liên hệ</h1>
      <CTA />
    </div>
  );
}
