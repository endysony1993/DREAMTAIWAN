"use client";
import { useState, useRef } from 'react';

const initialState = {
  name: '',
  phone: '',
  email: '',
  goal: '',
  timeline: '',
  notes: '',
  honey: '',
};

export default function LeadForm() {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string|null>(null);
  const [error, setError] = useState<string|null>(null);
  const startTime = useRef(Date.now());

  const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (form.honey) return setError('Spam detected.');
    if (Date.now() - startTime.current < 1500) return setError('Please wait before submitting.');
    if (!form.name.trim() || !form.phone.trim()) return setError('Vui lòng nhập họ tên và số điện thoại');
    setLoading(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess('Gửi thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.');
        setForm(initialState);
      } else {
        setError(data.error || 'Gửi thất bại, vui lòng thử lại sau.');
      }
    } catch {
      setError('Gửi thất bại, vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit} autoComplete="off">
      <input type="text" name="honey" value={form.honey} onChange={handleChange} className="hidden" tabIndex={-1} autoComplete="off" />
      <div>
        <label className="block text-sm font-medium text-dt-purple">Họ tên *</label>
        <input name="name" value={form.name} onChange={handleChange} required className="w-full rounded-lg border border-dt-purple/30 px-3 py-2 mt-1 focus:ring-2 focus:ring-dt-pink outline-none" />
      </div>
      <div>
        <label className="block text-sm font-medium text-dt-purple">Số điện thoại *</label>
        <input name="phone" value={form.phone} onChange={handleChange} required className="w-full rounded-lg border border-dt-purple/30 px-3 py-2 mt-1 focus:ring-2 focus:ring-dt-pink outline-none" />
      </div>
      <div>
        <label className="block text-sm font-medium text-dt-purple">Email</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} className="w-full rounded-lg border border-dt-purple/30 px-3 py-2 mt-1 focus:ring-2 focus:ring-dt-pink outline-none" />
      </div>
      <div>
        <label className="block text-sm font-medium text-dt-purple">Mục tiêu</label>
        <select name="goal" value={form.goal} onChange={handleChange} className="w-full rounded-lg border border-dt-purple/30 px-3 py-2 mt-1">
          <option value="">Vui lòng chọn</option>
          <option value="Learn Chinese">Học tiếng Trung</option>
          <option value="Study in Taiwan">Du học Đài Loan</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-dt-purple">Thời gian dự kiến</label>
        <select name="timeline" value={form.timeline} onChange={handleChange} className="w-full rounded-lg border border-dt-purple/30 px-3 py-2 mt-1">
          <option value="">Vui lòng chọn</option>
          <option value="1-3">1–3 tháng</option>
          <option value="3-6">3–6 tháng</option>
          <option value="6-12">6–12 tháng</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-dt-purple">Ghi chú</label>
        <textarea name="notes" value={form.notes} onChange={handleChange} rows={2} className="w-full rounded-lg border border-dt-purple/30 px-3 py-2 mt-1" />
      </div>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      {success && <div className="text-green-600 text-sm">{success}</div>}
      <button type="submit" disabled={loading} className="w-full py-3 rounded-full bg-gradient-to-r from-dt-purple to-dt-pink text-white font-bold shadow-lg hover:shadow-pink-200 transition-all text-lg border-2 border-dt-purple hover:scale-105 disabled:opacity-60">
        {loading ? 'Đang gửi...' : 'Gửi'}
      </button>
    </form>
  );
}
