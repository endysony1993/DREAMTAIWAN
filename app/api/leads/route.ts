import { NextRequest, NextResponse } from 'next/server';
import { sendMail } from '../../../lib/mail';
import { sendToSheets } from '../../../lib/sheets';

export async function POST(req: NextRequest) {
  const data = await req.json();
  // Anti-spam: honeypot and min submit time (should be checked client and server)
  if (data.honey) return NextResponse.json({ error: 'Spam detected.' }, { status: 400 });
  if (!data.name?.trim() || !data.phone?.trim()) return NextResponse.json({ error: '請填寫姓名與電話' }, { status: 400 });
  // Optionally, check for minimum submit time if you pass a timestamp

  // Compose email
  const subject = `[Dream Taiwan] 新潛在客戶：${data.name}`;
  const text = `姓名: ${data.name}\n電話: ${data.phone}\nEmail: ${data.email}\n目標: ${data.goal}\n預計時間: ${data.timeline}\n備註: ${data.notes}`;

  try {
    await Promise.all([
      sendMail({ subject, text }),
      sendToSheets(data),
    ]);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: '送出失敗，請稍後再試。' }, { status: 500 });
  }
}
