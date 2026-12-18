import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/thiep/auth';
import { deleteOrder, setOrderStatus, type OrderStatus } from '@/lib/orders';

export const dynamic = 'force-dynamic';

// Đổi trạng thái đơn (chỉ người đã đăng nhập trang quản lý)
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  const { status } = (await req.json().catch(() => ({}))) as { status?: string };
  if (!['new', 'done', 'cancel'].includes(String(status))) {
    return NextResponse.json({ error: 'Trạng thái không hợp lệ' }, { status: 400 });
  }
  const order = await setOrderStatus(params.id, status as OrderStatus);
  if (!order) return NextResponse.json({ error: 'Không tìm thấy đơn' }, { status: 404 });
  return NextResponse.json({ ok: true, order });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  const ok = await deleteOrder(params.id);
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Không tìm thấy đơn' }, { status: 404 });
}
