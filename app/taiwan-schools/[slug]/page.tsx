import { getSchoolBySlug } from '../../../lib/schools';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const school = getSchoolBySlug(params.slug);
  return {
    title: school ? school.name : 'Trường học Đài Loan',
    description: school ? school.desc : 'Thông tin trường học Đài Loan',
  };
}

export default function SchoolDetailPage({ params }: { params: { slug: string } }) {
  const school = getSchoolBySlug(params.slug);
  if (!school) return <div>Không tìm thấy trường học</div>;
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-dt-purple mb-2">{school.name}</h1>
      <div className="text-neutral-700 mb-2">{school.city}・{school.type}</div>
      <div className="text-neutral-500 mb-4">{school.desc}</div>
      <a href={school.website} target="_blank" rel="noopener" className="text-dt-orange font-semibold hover:underline">官方網站</a>
    </div>
  );
}
