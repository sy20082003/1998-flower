'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { OrderStatus, WebOrder } from '@/lib/orders';

const vnd = (n: number) => n.toLocaleString('en-US') + '₫';
const STATUS: Record<OrderStatus, string> = { new: 'Mới', done: 'Đã xử lý', cancel: 'Đã huỷ' };
const tel = (p: string) => p.replace(/[^\d+]/g, '');
const when = (iso: string) =>
  new Date(iso).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });

export default function OrdersBoard({ initial }: { initial: WebOrder[] }) {
  const [orders, setOrders] = useState(initial);
  const [filter, setFilter] = useState<'all' | OrderStatus>('new');
  const [busy, setBusy] = useState('');
  const [note, setNote] = useState<{ text: string; bad?: boolean } | null>(null);

  async function update(id: string, patch: { status?: OrderStatus; paid?: boolean }) {
    setBusy(id);
    const res = await fetch(`/api/dat-hang/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    setBusy('');
    if (res.ok) setOrders((list) => list.map((o) => (o.id === id ? { ...o, ...patch } : o)));
    else setNote({ text: `Chưa cập nhật được đơn ${id}. Tải lại trang rồi thử lại.`, bad: true });
  }

  const setStatus = (id: string, status: OrderStatus) => update(id, { status });

  async function remove(id: string) {
    if (!confirm(`Xoá hẳn đơn ${id}? Không khôi phục được.`)) return;
    setBusy(id);
    const res = await fetch(`/api/dat-hang/${id}`, { method: 'DELETE' });
    setBusy('');
    if (res.ok) setOrders((list) => list.filter((o) => o.id !== id));
    else setNote({ text: `Chưa xoá được đơn ${id}. Tải lại trang rồi thử lại.`, bad: true });
  }

  async function testTelegram() {
    setBusy('tele');
    setNote({ text: 'Đang gửi tin thử…' });
    try {
      const res = await fetch('/api/thu-telegram', { method: 'POST' });
      const data = await res.json();
      setNote(data.ok ? { text: 'Đã gửi tin thử. Mở Telegram để xem.' } : { text: data.error, bad: true });
    } catch {
      setNote({ text: 'Chưa gửi được tin thử. Kiểm tra mạng rồi bấm lại.', bad: true });
    }
    setBusy('');
  }

  const shown = orders.filter((o) => filter === 'all' || o.status === filter);
  const count = (s: OrderStatus) => orders.filter((o) => o.status === s).length;

  const phone = (p: string) => <a href={`tel:${tel(p)}`}>{p}</a>;

  return (
    <main className="od">
      <header className="od-top">
        <div className="od-wrap">
          <Link href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logoweb.png" alt="1998 Flower, về trang chủ" />
          </Link>
          <nav className="od-nav" aria-label="Trang quản lý">
            <a href="/quan-ly-don" aria-current="page">Đơn web</a>
            <a href="/donhang/index.html">Sổ đơn</a>
            <a href="/quan-ly-thiep">Thiệp QR</a>
          </nav>
        </div>
      </header>

      <div className="od-wrap">
        <div className="od-head">
          <h1>Đơn đặt trên web</h1>
          <div className="od-tools">
            <button className="od-btn" disabled={busy === 'tele'} onClick={testTelegram}>Thử thông báo</button>
            <button className="od-btn" onClick={() => location.reload()}>Tải lại</button>
          </div>
        </div>

        {note && <p role="status" className={`od-note ${note.bad ? 'bad' : ''}`}>{note.text}</p>}

        <div className="od-tabs" role="group" aria-label="Lọc đơn">
          {(['new', 'done', 'cancel', 'all'] as const).map((f) => {
            const n = f === 'all' ? orders.length : count(f);
            return (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f === 'all' ? 'Tất cả' : STATUS[f]} <span className={f === 'new' && n ? 'hot' : ''}>{n}</span>
              </button>
            );
          })}
        </div>

        {shown.length === 0 && (
          <div className="od-empty">
            {filter === 'new' || filter === 'all' ? (
              <><b>{filter === 'new' ? 'Không có đơn mới' : 'Chưa có đơn nào'}</b>Khi khách đặt hoa trên web, đơn sẽ hiện ở đây.</>
            ) : (
              <><b>{filter === 'done' ? 'Chưa có đơn đã xử lý' : 'Không có đơn huỷ'}</b>Đơn bạn chuyển sang mục này sẽ nằm ở đây.</>
            )}
          </div>
        )}

        <div className="od-list">
          {shown.map((o) => {
            const transfer = o.payMethod === 'transfer';
            const waiting = transfer && !o.paid;
            const off = busy === o.id;
            return (
              <article key={o.id} className="od-order">
                <div className="od-bar">
                  <b>{o.id}</b>
                  <time dateTime={o.createdAt}>Đặt lúc {when(o.createdAt)}</time>
                  {filter === 'all' && <span>{STATUS[o.status]}</span>}
                  <span className={`od-pay ${transfer ? (o.paid ? 'yes' : 'no') : ''}`}>
                    {transfer ? (o.paid ? 'Đã nhận tiền' : 'Chưa nhận tiền') : 'Tiền mặt khi nhận'}
                  </span>
                </div>

                <div className="od-body">
                  <div className="od-item">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={o.product.image} alt="" loading="lazy" />
                    <div>
                      <a href={`/san-pham/${o.product.slug}`} target="_blank" rel="noopener noreferrer">{o.product.name}</a>
                      <p>Số lượng: {o.quantity}</p>
                      <p className="od-sum">{vnd(o.total)}</p>
                      {transfer && <p>Nội dung CK: {o.id.replace('-', '')}</p>}
                    </div>
                  </div>

                  <div>
                    <p className="od-time">{o.deliveryTime}</p>
                    <p className="od-addr">{o.address}</p>
                    <dl>
                      <dt>Người đặt</dt>
                      <dd>{o.customerName} {phone(o.customerPhone)}</dd>
                      {(o.receiverName || o.receiverPhone) && (
                        <>
                          <dt>Người nhận</dt>
                          <dd>{o.receiverName || o.customerName} {o.receiverPhone && phone(o.receiverPhone)}</dd>
                        </>
                      )}
                    </dl>
                  </div>

                  <div className="od-text">
                    {o.cardMessage && <><h3>Ghi trên thiệp</h3><p>{o.cardMessage}</p></>}
                    {o.note && <><h3>Khách dặn</h3><p>{o.note}</p></>}
                    {!o.cardMessage && !o.note && <p className="od-none">Không có lời nhắn hay ghi chú.</p>}
                  </div>
                </div>

                <div className="od-acts">
                  {waiting && o.status !== 'cancel' && (
                    <button className="od-btn main" disabled={off} onClick={() => update(o.id, { paid: true })}>Đã nhận tiền</button>
                  )}
                  {o.status === 'new' && (
                    <button className={`od-btn ${waiting ? '' : 'main'}`} disabled={off} onClick={() => setStatus(o.id, 'done')}>Đã xử lý</button>
                  )}
                  <a className="od-btn" href={`https://zalo.me/${tel(o.customerPhone).replace(/^\+?84/, '0')}`} target="_blank" rel="noopener noreferrer">Nhắn Zalo</a>
                  <div className="od-more">
                    {transfer && o.paid && <button className="od-link" disabled={off} onClick={() => update(o.id, { paid: false })}>Đánh dấu chưa nhận tiền</button>}
                    {o.status !== 'new' && <button className="od-link" disabled={off} onClick={() => setStatus(o.id, 'new')}>Chuyển về mới</button>}
                    {o.status !== 'cancel' && <button className="od-link" disabled={off} onClick={() => setStatus(o.id, 'cancel')}>Huỷ đơn</button>}
                    <button className="od-link del" disabled={off} onClick={() => remove(o.id)}>Xoá</button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
