const steps = [
  { title: 'Tư vấn nhu cầu', desc: 'Tìm hiểu mục tiêu và hoàn cảnh của học sinh' },
  { title: 'Lên kế hoạch', desc: 'Đề xuất trường và khóa học phù hợp' },
  { title: 'Hỗ trợ hồ sơ', desc: 'Chuẩn bị giấy tờ và hướng dẫn quy trình nộp đơn' },
  { title: 'Nhận thư & visa', desc: 'Hỗ trợ nhận thư nhập học và làm visa' },
  { title: 'Hướng dẫn trước khi đi', desc: 'Giới thiệu về cuộc sống, ký túc xá, thích nghi văn hóa' },
];

export default function Timeline() {
  return (
    <ol className="relative border-l-4 border-dt-purple/20 pl-6 my-8">
      {steps.map((s, i) => (
        <li key={i} className="mb-8 ml-2">
          <div className="absolute -left-4 w-8 h-8 bg-dt-orange rounded-full flex items-center justify-center text-white font-bold shadow-lg">{i+1}</div>
          <h4 className="text-lg font-bold text-dt-purple mb-1">{s.title}</h4>
          <p className="text-neutral-700">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}
