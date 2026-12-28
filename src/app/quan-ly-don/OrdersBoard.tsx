'use client';

import { useState } from 'react';
import type { OrderStatus, WebOrder } from '@/lib/orders';

const vnd = (n: number) => n.toLocaleString('en-US') + '₫';
const STATUS: Record<OrderStatus, string> = { new: '🆕 Mới', done: '✅ Đã xử lý', cancel: '✖ Huỷ' };
const PAY: Record<string, string> = { cod: 'Tiền mặt khi nhận', transfer: 'Chuyển khoản' };
const tel = (p: string) => p.replace(/[^\d+]/g, '');
const when = (iso: string) =>
  new Date(iso).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });

export default function OrdersBoard({ initial }: { initial: WebOrder[] }) {
  const [orders, setOrders] = useState(initial);
  const [filter, setFilter] = useState<'all' | OrderStatus>('new');
  const [busy, setBusy] = useState('');

  async function update(id: string, patch: { status?: OrderStatus; paid?: boolean }) {
    setBusy(id);
    const res = await fetch(`/api/dat-hang/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    setBusy('');
    if (res.ok) setOrders((list) => list.map((o) => (o.id === id ? { ...o, ...patch } : o)));
    else alert('Chưa cập nhật được, thử lại nhé');
  }

  const setStatus = (id: string, status: OrderStatus) => update(id, { status });

  async function remove(id: string) {
    if (!confirm(`Xoá hẳn đơn ${id}? Không khôi phục được.`)) return;
    setBusy(id);
    const res = await fetch(`/api/dat-hang/${id}`, { method: 'DELETE' });
    setBusy('');
    if (res.ok) setOrders((list) => list.filter((o) => o.id !== id));
    else alert('Chưa xoá được, thử lại nhé');
  }

  const shown = orders.filter((o) => filter === 'all' || o.status === filter);
  const count = (s: OrderStatus) => orders.filter((o) => o.status === s).length;

  return (
    <main className="tq" style={{ maxWidth: 760, margin: '0 auto', padding: 16 }}>
      <h1>Đơn đặt trên web</h1>
      <p style={{ margin: '4px 0 12px' }}>
        <button className="btn" onClick={() => location.reload()}>↻ Tải lại</button>
      </p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        {(['new', 'done', 'cancel', 'all'] as const).map((f) => (
          <button key={f} className={`btn ${filter === f ? 'primary' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? `Tất cả (${orders.length})` : `${STATUS[f]} (${count(f)})`}
          </button>
        ))}
      </div>

      {shown.length === 0 && <p>Chưa có đơn nào ở mục này.</p>}

      {shown.map((o) => (
        <div key={o.id} style={{ background: '#fff', borderRadius: 10, padding: 14, marginBottom: 12, boxShadow: '0 1px 4px rgba(0,0,0,.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <b>{o.id}</b>
            <span>{STATUS[o.status]} · đặt {when(o.createdAt)}</span>
          </div>
          <div style={{ marginTop: 6 }}>
            🌸 <b>{o.product.name}</b> × {o.quantity} = <b>{vnd(o.total)}</b>
          </div>
          <div>👤 {o.customerName} · <a href={`tel:${tel(o.customerPhone)}`}>{o.customerPhone}</a></div>
          {(o.receiverName || o.receiverPhone) && (
            <div>🎁 Nhận: {o.receiverName || o.customerName} · {o.receiverPhone && <a href={`tel:${tel(o.receiverPhone)}`}>{o.receiverPhone}</a>}</div>
          )}
          <div>📍 {o.address}</div>
          <div>🕒 {o.deliveryTime}</div>
          {o.cardMessage && <div>💌 Thiệp: {o.cardMessage}</div>}
          {o.note && <div>📝 {o.note}</div>}
          <div>
            💳 {PAY[o.payMethod] || o.payMethod}
            {o.payMethod === 'transfer' && (
              <> · <b style={{ color: o.paid ? '#2e7d32' : '#c62828' }}>{o.paid ? 'Đã nhận tiền' : 'Chưa nhận tiền'}</b> · Nội dung: {o.id.replace('-', '')}</>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
            <a className="btn" href={`https://zalo.me/${tel(o.customerPhone).replace(/^\+?84/, '0')}`} target="_blank" rel="noopener noreferrer">Zalo khách</a>
            {o.payMethod === 'transfer' && (
              <button className="btn" disabled={busy === o.id} onClick={() => update(o.id, { paid: !o.paid })}>
                {o.paid ? 'Bỏ đã nhận tiền' : 'Đã nhận tiền'}
              </button>
            )}
            {o.status !== 'done' && <button className="btn primary" disabled={busy === o.id} onClick={() => setStatus(o.id, 'done')}>Đã xử lý</button>}
            {o.status !== 'new' && <button className="btn" disabled={busy === o.id} onClick={() => setStatus(o.id, 'new')}>Về mới</button>}
            {o.status !== 'cancel' && <button className="btn" disabled={busy === o.id} onClick={() => setStatus(o.id, 'cancel')}>Huỷ</button>}
            <button className="btn" disabled={busy === o.id} onClick={() => remove(o.id)}>Xoá</button>
          </div>
        </div>
      ))}
    </main>
  );
}
