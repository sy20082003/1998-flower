import crypto from 'crypto';
import { del, list, put } from '@vercel/blob';
import { transferMemo } from './vietqr';

// Đơn đặt hoa khách gửi từ website (form "Đặt hàng" trên trang sản phẩm).
// Lưu trên Vercel Blob (cùng kho với thiệp QR), xem ở trang /quan-ly-don.

export type PayMethod = 'cod' | 'transfer';
export type OrderStatus = 'new' | 'done' | 'cancel';

export type WebOrder = {
  id: string; // Mã đơn hiển thị cho khách, ví dụ DH261218-K7QF
  createdAt: string;
  status: OrderStatus;
  product: { slug: string; name: string; price: string; priceNumber: number; image: string };
  quantity: number;
  total: number;
  customerName: string;
  customerPhone: string;
  receiverName: string;
  receiverPhone: string;
  address: string;
  deliveryTime: string; // "Giao ngay (trong 60 phút)" hoặc ngày giờ khách chọn
  cardMessage: string;
  note: string;
  payMethod: PayMethod;
  paid?: boolean; // Shop đã nhận được tiền chuyển khoản (shop tự bấm ở /quan-ly-don)
};

const PREFIX = 'orders/web/';
const ID_RE = /^DH\d{6}-[A-Z0-9]{4}$/;

export function newOrderId(now = new Date()) {
  // Ngày theo giờ Việt Nam
  const vn = new Date(now.getTime() + 7 * 3600 * 1000);
  const ymd = vn.toISOString().slice(2, 10).replace(/-/g, '');
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const rand = Array.from(crypto.randomBytes(4), (b) => chars[b % chars.length]).join('');
  return `DH${ymd}-${rand}`;
}

export const isOrderId = (id: string) => ID_RE.test(id);

async function findBlob(id: string) {
  const { blobs } = await list({ prefix: `${PREFIX}${id}`, limit: 10 });
  return blobs;
}

async function readJson(url: string): Promise<WebOrder | null> {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    return res.ok ? ((await res.json()) as WebOrder) : null;
  } catch {
    return null;
  }
}

export async function saveOrder(order: WebOrder) {
  // addRandomSuffix: đường dẫn file có thêm chuỗi ngẫu nhiên, người ngoài không đoán được để xem thông tin khách
  await put(`${PREFIX}${order.id}.json`, JSON.stringify(order), {
    access: 'public',
    addRandomSuffix: true,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
  });
}

export async function listOrders() {
  const urls: string[] = [];
  let cursor: string | undefined;
  do {
    const res = await list({ prefix: PREFIX, cursor, limit: 1000 });
    urls.push(...res.blobs.map((b) => b.url));
    cursor = res.hasMore ? res.cursor : undefined;
  } while (cursor);
  const orders = await Promise.all(urls.map(readJson));
  // Bỏ trùng (nếu một đơn có nhiều bản do vừa cập nhật), giữ bản mới nhất
  const map = new Map<string, WebOrder>();
  orders.forEach((o) => { if (o) map.set(o.id, o); });
  return [...map.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getOrder(id: string) {
  if (!isOrderId(id)) return null;
  const blobs = await findBlob(id);
  if (!blobs.length) return null;
  const newest = blobs.reduce((a, b) => (b.uploadedAt > a.uploadedAt ? b : a));
  return readJson(newest.url);
}

export async function updateOrder(id: string, patch: Partial<Pick<WebOrder, 'status' | 'paid'>>) {
  if (!isOrderId(id)) return null;
  const blobs = await findBlob(id);
  if (!blobs.length) return null;
  const order = await readJson(blobs[0].url);
  if (!order) return null;
  const updated = { ...order, ...patch };
  await saveOrder(updated);
  await del(blobs.map((b) => b.url));
  return updated;
}

export async function deleteOrder(id: string) {
  if (!isOrderId(id)) return false;
  const blobs = await findBlob(id);
  if (!blobs.length) return false;
  await del(blobs.map((b) => b.url));
  return true;
}

export const fmtVnd = (n: number) => n.toLocaleString('en-US') + '₫';

export const PAY_LABEL: Record<PayMethod, string> = {
  cod: 'Tiền mặt khi nhận hoa',
  transfer: 'Chuyển khoản (kiểm tra tiền vào trước khi làm hoa)',
};

/** Báo đơn mới qua Telegram nếu đã đặt TELEGRAM_BOT_TOKEN và TELEGRAM_CHAT_ID trên Vercel (không bắt buộc). */
export async function notifyShop(o: WebOrder) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return;
  const text = [
    `🌸 ĐƠN WEB MỚI ${o.id}`,
    `${o.product.name} x${o.quantity} = ${fmtVnd(o.total)}`,
    `Người đặt: ${o.customerName} - ${o.customerPhone}`,
    `Người nhận: ${o.receiverName || o.customerName} - ${o.receiverPhone || o.customerPhone}`,
    `Địa chỉ: ${o.address}`,
    `Giao: ${o.deliveryTime}`,
    o.cardMessage && `Thiệp: ${o.cardMessage}`,
    o.note && `Ghi chú: ${o.note}`,
    `Thanh toán: ${PAY_LABEL[o.payMethod]}`,
    o.payMethod === 'transfer' && `Nội dung CK: ${transferMemo(o.id)}`,
  ].filter(Boolean).join('\n');
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text }),
    });
  } catch { /* không chặn đơn nếu Telegram lỗi */ }
}
