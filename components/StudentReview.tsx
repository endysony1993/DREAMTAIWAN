import Image from 'next/image';

const reviews = [
  {
    name: 'Nguyễn Minh Anh',
    school: 'National Taiwan University',
    image: '/NTU.jpg',
    review:
      'Mình cần chọn ngành khá gấp nên được tư vấn rất nhanh, danh sách trường cũng rõ ràng. Nhờ vậy mình chốt hồ sơ sớm hơn dự tính.',
  },
  {
    name: 'Trần Quốc Huy',
    school: 'National Taiwan University',
    image: '/NTU2.jpg',
    review:
      'Phần mình lo nhất là giấy tờ, nhưng mọi thứ được kiểm tra từng lần nên ít sai sót. Mình chỉ phải bổ sung những chỗ thật sự cần thiết.',
  },
  {
    name: 'Lê Thảo Vy',
    school: 'National Taiwan University',
    image: '/NTU3.jpg',
    review:
      'Sau khi sang Đài Loan, mình còn được hỏi thêm về chỗ ở và sinh hoạt ban đầu. Có người theo sát lúc mới qua khiến mình đỡ bỡ ngỡ nhiều.',
  },
  {
    name: 'Phạm Gia Bảo',
    school: 'National Taiwan University',
    image: '/NTU4.jpg',
    review:
      'Mình thích cách tư vấn khá thực tế về chi phí và lộ trình học. Không bị nói quá, nên mình dễ cân đối ngân sách và chọn phương án phù hợp.',
  },
];

const marqueeReviews = [...reviews, ...reviews, ...reviews, ...reviews, ...reviews];

export default function StudentReview() {
  return (
    <section className="w-full max-w-6xl mx-auto mb-10 md:mb-12">
      <div className="mb-5 flex flex-col items-center gap-2 px-1 text-center">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold tracking-[0.16em] text-dt-purple shadow-sm ring-1 ring-dt-purple/10">
            CẢM NHẬN THỰC TẾ
          </span>
          <h2 className="mt-3 text-xl font-extrabold text-dt-purple sm:text-3xl md:text-4xl">
            Chia sẻ từ du học sinh Đài Loan
          </h2>
        </div>
      </div>

      <div className="relative mx-auto overflow-hidden rounded-[1.5rem] border border-dt-purple/10 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.96)_0%,_rgba(247,244,251,0.8)_42%,_rgba(247,244,251,0.96)_100%)] px-3 py-6 shadow-[0_22px_70px_rgba(107,47,184,0.12)] sm:rounded-[2rem] sm:px-4 sm:py-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#f7f4fb] to-transparent sm:w-24" />
          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#f7f4fb] to-transparent sm:w-24" />
        </div>

        <div className="relative mt-4 overflow-hidden py-4">
          <div className="flex w-max gap-3 animate-marquee-right will-change-transform">
            {marqueeReviews.map((student, index) => (
              <article
                key={`${student.name}-${index}`}
                className="group relative w-[220px] overflow-hidden rounded-[1.35rem] border border-white/70 bg-white/95 p-3 shadow-[0_18px_38px_rgba(107,47,184,0.16)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(107,47,184,0.22)] sm:w-[250px] sm:rounded-[1.6rem] sm:p-4 md:w-[290px]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-dt-purple via-dt-pink to-amber-300" />
                <div className="mb-3 flex items-center justify-end">
                  <span className="text-amber-500 text-xs">★★★★★</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl ring-2 ring-white shadow-md sm:h-14 sm:w-14">
                    <Image src={student.image} alt={student.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-slate-900">{student.name}</p>
                    <p className="truncate text-[11px] font-medium text-dt-purple/75">{student.school}</p>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                  “{student.review}”
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}