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
        <div className="flex items-baseline justify-between gap-2">
          <label className="block text-sm font-semibold text-dt-purple">Họ tên *</label>
          <span className="text-[11px] text-neutral-500">Bắt buộc</span>
        </div>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="Nguyễn Vân Anh"
          className="w-full rounded-xl border border-dt-purple/25 bg-white/80 px-3 py-2.5 mt-1 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-dt-pink/60 focus:border-dt-pink/60 transition"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-dt-purple">Số điện thoại *</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          required
          placeholder="Ví dụ: 0901 234 567"
          className="w-full rounded-xl border border-dt-purple/25 bg-white/80 px-3 py-2.5 mt-1 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-dt-pink/60 focus:border-dt-pink/60 transition"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-dt-purple">Email</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="contact@dreamtaiwan.vn "
          className="w-full rounded-xl border border-dt-purple/25 bg-white/80 px-3 py-2.5 mt-1 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-dt-pink/60 focus:border-dt-pink/60 transition"
        />
      </div>
      {/* Mục tiêu field removed per design; keep payload key for now */}
      <div>
        <label className="block text-sm font-medium text-dt-purple">Ghi chú</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={3}
          placeholder="Bạn đang ở đâu trong hành trình du học? Mong muốn học hệ gì, ngân sách khoảng bao nhiêu?..."
          className="w-full rounded-xl border border-dt-purple/25 bg-white/80 px-3 py-2.5 mt-1 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-dt-pink/60 focus:border-dt-pink/60 transition resize-none"
        />
      </div>
      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-700">
          {success}
        </div>
      )}
      <button
        type="submit"
        disabled={loading}
        className="w-full mt-1 py-3 rounded-full bg-gradient-to-r from-dt-purple to-dt-pink text-white font-semibold shadow-lg hover:shadow-pink-200 transition-all text-sm md:text-base border border-dt-purple/60 hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100"
      >
        {loading ? 'Đang gửi...' : 'Gửi'}
      </button>
    </form>
  );
}
