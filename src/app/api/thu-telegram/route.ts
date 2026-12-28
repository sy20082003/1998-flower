import { NextResponse } from 'next/server';
import { sendTelegram } from '@/lib/telegram';
import { isAdmin } from '@/lib/thiep/auth';

export const dynamic = 'force-dynamic';

// Nút "Thử thông báo" ở /quan-ly-don
export async function POST() {
  if (!isAdmin()) return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  const error = await sendTelegram('🔔 Thử thông báo từ web 1998 Flower. Nhận được tin này là đã xong!');
  return NextResponse.json({ ok: !error, error });
}
