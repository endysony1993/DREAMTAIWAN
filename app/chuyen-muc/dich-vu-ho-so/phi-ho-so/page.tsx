import CTA from '../../../../components/CTA';

export const metadata = {
  title: 'Phí dịch vụ hồ sơ du học Đài Loan | Dream Taiwan',
  description: 'So sánh phí dịch vụ hồ sơ du học Đài Loan giữa Dream Taiwan và các trung tâm khác. Trọn gói chỉ 27.000.000 VNĐ, không đậu hồ sơ không thu tiền.',
};

export default function PhiHoSoPage() {
  return (
    <div className="py-8">
      <div className="max-w-5xl mx-auto px-4 md:px-6 space-y-8">
        <header className="space-y-2">
          <p className="text-xs text-neutral-500">Dịch vụ hồ sơ</p>
          <h1 className="text-2xl md:text-3xl font-bold text-dt-purple">
            Phí dịch vụ hồ sơ du học Đài Loan
          </h1>
          <p className="text-sm md:text-base text-neutral-700 max-w-2xl">
            Bảng phí minh bạch – chỉ thu phí khi hồ sơ được duyệt. </p>
        </header>

        {/* Giá trọn gói nổi bật */}
        <section className="space-y-3">
          <div className="bg-dt-lavender rounded-2xl border border-dt-purple/10 p-5 md:p-6 flex flex-col items-center gap-4 text-center">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-dt-purple/80">
                Gói dịch vụ trọn gói
              </p>
              <p className="text-3xl md:text-4xl font-extrabold text-dt-purple leading-tight">
                <span className="text-4xl md:text-5xl text-dt-orange">27.000.000</span>{' '}
                <span className="text-xl align-top">VNĐ</span>
              </p>
             <span className="font-semibold">Rẻ nhất Việt Nam</span>
           
              <p className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 text-xs font-semibold text-dt-purple shadow-sm">
                Không đậu hồ sơ – <span className="ml-1 text-dt-orange">không thu tiền</span>
              </p>
            </div>
           
          </div>
        </section>

        {/* Gói dịch vụ bao gồm */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-dt-purple uppercase tracking-wide">Gói dịch vụ bao gồm</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-700">
            <li>Tư vấn chọn trường và ngành học phù hợp</li>
            <li>Chứng thực bằng cấp (tem vàng, tem xanh)</li>
            <li>Hướng dẫn viết kế hoạch học tập và tự thuật</li>
            <li>Nộp hồ sơ và xin giấy nhập học</li>
            <li>Chi phí khám sức khỏe</li>
            <li>Chuẩn bị hồ sơ xin visa du học</li>
            <li>Chi phí nộp hồ sơ tại Văn phòng Đài Bắc</li>
            <li>Hỗ trợ vé máy bay (định mức 2.700.000 VNĐ)</li>
          </ul>
          <p className="text-xs text-neutral-500">
            Lưu ý: Chi phí trên chưa bao gồm học phí khóa tiếng và phí báo danh của trường.
          </p>
        </section>

        {/* Bảng so sánh */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-dt-purple uppercase tracking-wide">
            So sánh với các trung tâm khác
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-dt-purple/10 bg-white shadow-sm">
            <table className="min-w-full text-sm">
              <thead className="bg-dt-purple/5">
                <tr className="text-left text-dt-purple">
                  <th className="px-4 py-3 font-semibold">Tiêu chí</th>
                  <th className="px-4 py-3 font-semibold">Dream Taiwan</th>
                  <th className="px-4 py-3 font-semibold">Trung tâm khác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dt-purple/10">
                <tr>
                  <td className="px-4 py-3 text-neutral-700">Tổng chi phí trọn gói</td>
                  <td className="px-4 py-3 font-semibold text-emerald-600">27.000.000 VNĐ</td>
                  <td className="px-4 py-3 text-neutral-700">~ 34.000.000 VNĐ</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-neutral-700">Thu tiền trước</td>
                  <td className="px-4 py-3 text-red-500 font-semibold">Không</td>
                  <td className="px-4 py-3 text-emerald-600 font-semibold">Có</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-neutral-700">Chỉ thu khi hồ sơ được duyệt</td>
                  <td className="px-4 py-3 text-emerald-600 font-semibold">Có</td>
                  <td className="px-4 py-3 text-red-500 font-semibold">Không</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-neutral-700">Minh bạch chi phí</td>
                  <td className="px-4 py-3 text-emerald-600 font-semibold">Rõ ràng từng mục</td>
                  <td className="px-4 py-3 text-red-500 font-semibold">Gộp phí</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-neutral-700">Rủi ro cho học sinh</td>
                  <td className="px-4 py-3 text-neutral-700">Thấp nhất</td>
                  <td className="px-4 py-3 text-neutral-700">Cao</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-neutral-700">Hỗ trợ vé máy bay</td>
                  <td className="px-4 py-3 text-emerald-600 font-semibold">Có </td>
                  <td className="px-4 py-3 text-red-500 font-semibold">Không / mơ hồ</td>
                </tr>
                
              </tbody>
            </table>
          </div>
        </section>

        {/* Vì sao an toàn nhất */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-dt-purple uppercase tracking-wide flex items-center gap-2">
            <span className="text-lg">🛡️</span>
            <span>Vì sao chúng tôi là lựa chọn an toàn nhất?</span>
          </h2>
          <div className="grid gap-3 md:grid-cols-3">
            <div className="bg-white rounded-xl border border-dt-purple/10 p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-dt-purple mb-1">Không thu tiền trước khi có kết quả</h3>
              <p className="text-sm text-neutral-700">
                Bạn không phải thanh toán trọn gói ngay từ đầu. Chúng tôi chỉ thu phí khi hồ sơ được duyệt – giảm tối đa rủi ro cho gia đình.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-dt-purple/10 p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-dt-purple mb-1">Quy trình minh bạch, có cam kết</h3>
              <p className="text-sm text-neutral-700">
                Hợp đồng ghi rõ từng khoản phí, từng bước xử lý hồ sơ và trách nhiệm hai bên. Không phát sinh chi phí “ẩn” trong quá trình làm hồ sơ.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-dt-purple/10 p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-dt-purple mb-1">Thiết kế cho người đi du học lần đầu</h3>
              <p className="text-sm text-neutral-700">
                Gói dịch vụ phù hợp cho học sinh mới tốt nghiệp, gia đình muốn tối ưu chi phí và những bạn lần đầu làm hồ sơ du học Đài Loan.
              </p>
            </div>
          </div>
        </section>

        {/* Đối tượng phù hợp */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-dt-purple uppercase tracking-wide">Phù hợp với</h2>
          <ul className="list-disc pl-5 text-sm text-neutral-700 space-y-1">
            <li>Học sinh mới tốt nghiệp THPT hoặc cao đẳng, đại học.</li>
            <li>Gia đình muốn tối ưu chi phí và giảm tối đa rủi ro tài chính.</li>
            <li>Người đi du học lần đầu, chưa có kinh nghiệm chuẩn bị hồ sơ.</li>
          </ul>
        </section>

        {/* Footer CTA reuse */}
        <CTA />
      </div>
    </div>
  );
}
