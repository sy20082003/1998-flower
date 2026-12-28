import { NextResponse } from 'next/server';
import { allProducts } from '@/data/products';
import { priceNumber } from '@/lib/site';
import { newOrderId, notifyShop, saveOrder, type PayMethod, type WebOrder } from '@/lib/orders';

export const dynamic = 'force-dynamic';

const str = (v: unknown, max: number) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const phoneOk = (p: string) => /^(\+?84|0)\d{8,10}$/.test(p.replace(/[\s.-]/g, ''));

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: 'Dữ liệu không hợp lệ' }, { status: 400 });

  // Chống spam: ô ẩn "website" chỉ máy tự động mới điền
  if (str(body.website, 100)) return NextResponse.json({ ok: true, id: 'DH000000-SPAM' });

  const product = allProducts[str(body.slug, 100)];
  if (!product) return NextResponse.json({ error: 'Không tìm thấy mẫu hoa' }, { status: 404 });

  const customerName = str(body.customerName, 80);
  const customerPhone = str(body.customerPhone, 20);
  const address = str(body.address, 300);
  if (!customerName) return NextResponse.json({ error: 'Vui lòng nhập tên người đặt' }, { status: 400 });
  if (!phoneOk(customerPhone)) return NextResponse.json({ error: 'Số điện thoại người đặt chưa đúng' }, { status: 400 });
  if (address.length < 6) return NextResponse.json({ error: 'Vui lòng nhập địa chỉ giao hoa' }, { status: 400 });

  const receiverPhone = str(body.receiverPhone, 20);
  if (receiverPhone && !phoneOk(receiverPhone)) {
    return NextResponse.json({ error: 'Số điện thoại người nhận chưa đúng' }, { status: 400 });
  }

  const quantity = Math.min(20, Math.max(1, Math.floor(Number(body.quantity) || 1)));
  // Giá luôn lấy từ dữ liệu website, không tin giá gửi lên từ trình duyệt
  const unit = priceNumber(product.price);
  // Shop chỉ nhận chuyển khoản (đã bỏ COD). Đơn COD cũ vẫn xem được ở /quan-ly-don
  const payMethod: PayMethod = 'transfer';

  const order: WebOrder = {
    id: newOrderId(),
    createdAt: new Date().toISOString(),
    status: 'new',
    product: { slug: product.slug, name: product.name, price: product.price, priceNumber: unit, image: product.image },
    quantity,
    total: unit * quantity,
    customerName,
    customerPhone,
    receiverName: str(body.receiverName, 80),
    receiverPhone,
    address,
    deliveryTime: str(body.deliveryTime, 80) || 'Giao ngay (trong 60 phút)',
    cardMessage: str(body.cardMessage, 300),
    note: str(body.note, 300),
    payMethod,
  };

  try {
    await saveOrder(order);
  } catch (err) {
    console.error('Lưu đơn lỗi', err);
    return NextResponse.json(
      { error: 'Chưa gửi được đơn. Bạn vui lòng thử lại hoặc gọi 0976 848 744.' },
      { status: 500 }
    );
  }
  await notifyShop(order);

  return NextResponse.json({ ok: true, id: order.id, total: order.total });
}
