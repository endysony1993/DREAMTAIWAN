import type { School } from '../lib/schools';

export default function SchoolCard({ school }: { school: School }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 border-t-4 border-dt-orange mb-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-bold text-dt-purple">{school.name}</h3>
        <span className="text-xs bg-dt-orange/10 text-dt-orange px-2 py-1 rounded">{school.type}</span>
      </div>
      <div className="text-neutral-700 mb-2">{school.city}</div>
      <div className="text-neutral-500 text-sm mb-2">{school.desc}</div>
      <a href={school.website} target="_blank" rel="noopener" className="text-dt-orange font-semibold hover:underline">Trang web chính thức</a>
    </div>
  );
}
