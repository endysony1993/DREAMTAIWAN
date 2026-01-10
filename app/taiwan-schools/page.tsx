import { getSchools } from '../../lib/schools';
import SchoolCard from '../../components/SchoolCard';

export const metadata = {
  title: 'Trường học Đài Loan',
  description: 'Thông tin và giới thiệu các trường đại học tại Đài Loan.',
};

export default function TaiwanSchoolsPage() {
  const schools = getSchools();
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-dt-purple mb-6">Trường học Đài Loan</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {schools.map((school) => (
          <SchoolCard key={school.slug} school={school} />
        ))}
      </div>
    </div>
  );
}
