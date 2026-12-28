import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/thiep/auth';
import { deleteOrder, updateOrder, type OrderStatus } from '@/lib/orders';

export const dynamic = 'force-dynamic';

// Đổi trạng thái đơn hoặc đánh dấu đã nhận tiền (chỉ người đã đăng nhập trang quản lý)
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  const { status, paid } = (await req.json().catch(() => ({}))) as { status?: string; paid?: unknown };
  const patch: { status?: OrderStatus; paid?: boolean } = {};
  if (typeof paid === 'boolean') patch.paid = paid;
  if (status !== undefined) patch.status = status as OrderStatus;
  if (!Object.keys(patch).length || (status !== undefined && !['new', 'done', 'cancel'].includes(String(status)))) {
    return NextResponse.json({ error: 'Trạng thái không hợp lệ' }, { status: 400 });
  }
  const order = await updateOrder(params.id, patch);
  if (!order) return NextResponse.json({ error: 'Không tìm thấy đơn' }, { status: 404 });
  return NextResponse.json({ ok: true, order });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  if (!isAdmin()) return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  const ok = await deleteOrder(params.id);
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Không tìm thấy đơn' }, { status: 404 });
}
