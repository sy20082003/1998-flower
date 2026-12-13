import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/thiep/auth';
import { deleteCard } from '@/lib/thiep/cards';

export const dynamic = 'force-dynamic';

export async function DELETE(_req: Request, { params }: { params: { slug: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  const ok = await deleteCard(params.slug);
  return ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: 'Không tìm thấy thiệp' }, { status: 404 });
}
