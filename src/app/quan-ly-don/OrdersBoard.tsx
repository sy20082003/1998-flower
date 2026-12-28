'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { OrderStatus, WebOrder } from '@/lib/orders';
import { reminderText } from '@/lib/so-don/bill';
import { printInvoice } from '@/lib/so-don/print';
import {
  dayKey, fmtDate, fmtTime, fromWeb, money, owed, SHOP_DEF, SRC, toLocal,
  type LedgerBody, type LedgerOrder, type Shop,
} from '@/lib/so-don/types';
import { BillDialog, OrderForm, ShopDialog } from './Dialogs';
import { useReminders } from './useReminders';

type Store = typeof import('@/lib/so-don/store');
type Filter = 'pending' | 'today' | 'done' | 'unpaid' | 'all' | 'cancel';
type Flag = 'daXong' | 'daIn' | 'daGiao' | 'daThanhToan';

const TABS: [Filter, string][] = [
  ['pending', 'Chưa giao'], ['today', 'Hôm nay'], ['unpaid', 'Chưa thu tiền'], ['done', 'Đã giao'], ['all', 'Tất cả'], ['cancel', 'Đơn web đã huỷ'],
];
const STEPS: [Flag, string][] = [['daXong', 'Xong hoa'], ['daIn', 'Đã in chữ'], ['daGiao', 'Đã giao'], ['daThanhToan', 'Đã thu tiền']];
const WEEK = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

const tel = (p: string) => p.replace(/[^\d+]/g, '');
const zalo = (p: string) => `https://zalo.me/${tel(p).replace(/^\+?84/, '0')}`;
const Phone = ({ n }: { n?: string }) => (n ? <a href={`tel:${tel(n)}`}>{n}</a> : null);

function dayLabel(k: string) {
  if (!k) return 'Chưa có ngày giao';
  const t = new Date();
  if (k === dayKey(toLocal(t))) return `Hôm nay, ${fmtDate(k)}`;
  t.setDate(t.getDate() + 1);
  if (k === dayKey(toLocal(t))) return `Ngày mai, ${fmtDate(k)}`;
  return `${WEEK[new Date(`${k}T00:00`).getDay()]}, ${fmtDate(k)}`;
}

function download(name: string, text: string, type: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

export default function OrdersBoard({ initial }: { initial: WebOrder[] }) {
  const router = useRouter();
  const [web, setWeb] = useState(initial);
  const [store, setStore] = useState<Store | null>(null);
  const [user, setUser] = useState<string | null | undefined>(undefined); // undefined: đang kết nối
  const [orders, setOrders] = useState<LedgerOrder[] | null>(null); // null: chưa tải được sổ
  const [online, setOnline] = useState(true);
  const [lost, setLost] = useState(false); // mất mạng thật, không tính vài giây đầu đang kết nối
  const [shop, setShop] = useState<Shop>(SHOP_DEF);
  const [filter, setFilter] = useState<Filter>('pending');
  const [src, setSrc] = useState('');
  const [work, setWork] = useState('');
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState('');
  const [note, setNote] = useState<{ text: string; bad?: boolean } | null>(null);
  const [open, setOpen] = useState<'form' | 'bill' | 'shop' | null>(null);
  const [editing, setEditing] = useState<LedgerOrder | null>(null);
  const [nowKey, setNowKey] = useState('');
  const file = useRef<HTMLInputElement>(null);
  const list = useMemo(() => orders ?? [], [orders]);
  const remind = useReminders(list);

  useEffect(() => setWeb(initial), [initial]);
  useEffect(() => {
    const tick = () => setNowKey(toLocal(new Date()));
    tick();
    const t = setInterval(tick, 60000);
    // Quay lại trang sau hơn 2 phút thì tải lại đơn web mới
    let last = Date.now();
    const back = () => { if (!document.hidden && Date.now() - last > 120000) { last = Date.now(); router.refresh(); } };
    document.addEventListener('visibilitychange', back);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', back); };
  }, [router]);

  // Mở sổ đơn trên Firebase
  useEffect(() => {
    let off = () => {};
    let dead = false;
    import('@/lib/so-don/store').then((s) => {
      if (dead) return;
      setStore(s);
      off = s.watchUser(setUser);
    }).catch(() => setNote({ text: 'Không tải được sổ đơn. Kiểm tra mạng rồi tải lại trang.', bad: true }));
    return () => { dead = true; off(); };
  }, []);
  useEffect(() => {
    if (!store || !user) { setOrders(null); return; }
    setNote(null);
    const a = store.watchOrders((l, on) => { setOrders(l); setOnline(on); }, (text) => setNote({ text, bad: true }));
    const b = store.watchShop((s) => setShop({ ...SHOP_DEF, ...s }));
    return () => { a(); b(); };
  }, [store, user]);

  useEffect(() => {
    if (online) { setLost(false); return; }
    const t = setTimeout(() => setLost(true), 6000);
    return () => clearTimeout(t);
  }, [online]);

  const fail = useCallback((err: unknown) => {
    const denied = (err as { code?: string })?.code === 'permission-denied';
    setNote({ text: denied ? 'Tài khoản này chưa được cấp quyền sửa sổ đơn.' : 'Chưa lưu được. Kiểm tra mạng rồi thử lại.', bad: true });
  }, []);

  /* ---------- Đơn web ---------- */
  async function api(id: string, init: RequestInit) {
    try { return (await fetch(`/api/dat-hang/${id}`, { headers: { 'Content-Type': 'application/json' }, ...init })).ok; } catch { return false; }
  }
  async function patchWeb(id: string, patch: { status?: OrderStatus; paid?: boolean }) {
    setBusy(id);
    const ok = await api(id, { method: 'PATCH', body: JSON.stringify(patch) });
    setBusy('');
    if (ok) setWeb((l) => l.map((o) => (o.id === id ? { ...o, ...patch } : o)));
    else setNote({ text: `Chưa cập nhật được đơn ${id}. Tải lại trang rồi thử lại.`, bad: true });
    return ok;
  }
  async function deleteWeb(id: string) {
    if (!confirm(`Xoá hẳn đơn ${id}? Không khôi phục được.`)) return;
    setBusy(id);
    const ok = await api(id, { method: 'DELETE' });
    setBusy('');
    if (ok) setWeb((l) => l.filter((o) => o.id !== id));
    else setNote({ text: `Chưa xoá được đơn ${id}. Tải lại trang rồi thử lại.`, bad: true });
  }
  async function accept(w: WebOrder) {
    if (!store || !orders) { setNote({ text: 'Đăng nhập sổ đơn trước, rồi bấm Nhận đơn.', bad: true }); return; }
    if (!online) { setNote({ text: 'Đang mất mạng. Có mạng lại rồi bấm Nhận đơn.', bad: true }); return; }
    setBusy(w.id);
    try {
      await store.putOrder(w.id, { ...fromWeb(w), taoLuc: new Date().toISOString(), taoBoi: user || '' });
      setNote({ text: `Đã đưa đơn ${w.id} vào sổ.` });
      await patchWeb(w.id, { status: 'done' });
    } catch (err) { fail(err); }
    setBusy('');
  }

  /* ---------- Sổ đơn ---------- */
  function toggle(o: LedgerOrder, k: Flag) {
    if (!store) return;
    const v = !o[k];
    store.patchOrder(o.id, { [k]: v }).catch(fail);
    // Đơn từ web: báo luôn cho trang của khách biết shop đã nhận tiền
    if (k === 'daThanhToan' && web.some((w) => w.id === o.id)) patchWeb(o.id, { paid: v });
  }
  function save(body: LedgerBody) {
    if (!store) return;
    const now = new Date().toISOString();
    const done = editing
      ? store.putOrder(editing.id, { ...body, suaLuc: now, suaBoi: user || '' })
      : store.addOrder({ ...body, taoLuc: now, taoBoi: user || '' });
    done.catch(fail);
    if (editing && editing.daThanhToan !== body.daThanhToan && web.some((w) => w.id === editing.id)) patchWeb(editing.id, { paid: body.daThanhToan });
    setNote({ text: editing ? 'Đã lưu thay đổi.' : 'Đã thêm đơn.' });
    setOpen(null);
  }
  async function remove(o: LedgerOrder) {
    if (!store || !confirm(`Xoá đơn "${o.loaiHoa}" của ${o.nguoiDat}? Không khôi phục được.`)) return;
    const w = web.find((x) => x.id === o.id);
    if (w) {
      // Xoá bản trên web trước, nếu không đơn sẽ hiện lại ở mục đơn web
      if (!(await api(w.id, { method: 'DELETE' }))) { setNote({ text: `Chưa xoá được đơn ${w.id}. Thử lại nhé.`, bad: true }); return; }
      setWeb((l) => l.filter((x) => x.id !== w.id));
    }
    store.removeOrder(o.id).catch(fail);
    setNote({ text: 'Đã xoá đơn.' });
  }

  /* ---------- Công cụ ---------- */
  const today = dayKey(nowKey);
  const backup = () => download(`don-hoa-${today}.json`, JSON.stringify(list, null, 2), 'application/json');
  function excel() {
    const cell = (v: unknown) => {
      const s = String(v ?? '');
      return `"${(/^[=+\-@]/.test(s) && !/^\+?\d+$/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
    };
    const yes = (b: boolean) => (b ? 'Có' : 'Chưa');
    const rows = [
      ['Người đặt', 'SĐT đặt', 'Giờ đặt', 'Nguồn', 'Loại hoa', 'Giá', 'Đã cọc', 'Còn phải thu', 'Ngày giờ giao', 'Người nhận', 'SĐT nhận', 'Địa chỉ giao', 'Nội dung in chữ', 'Khách dặn', 'Xong hoa', 'Đã in', 'Đã giao', 'Đã thu tiền'],
      ...list.map((o) => [o.nguoiDat, o.sdtDat, (o.gioDat || '').replace('T', ' '), SRC[o.nguon], o.loaiHoa, o.gia, o.coc || 0, owed(o), (o.giao || '').replace('T', ' '), o.nguoiNhan, o.sdt, o.diaChi, o.inChu, o.ghiChu, yes(o.daXong), yes(o.daIn), yes(o.daGiao), yes(o.daThanhToan)]),
    ];
    download(`don-hoa-${today}.csv`, '\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\n'), 'text/csv');
  }
  async function restore(f?: File) {
    if (!f || !store) return;
    try {
      const data = JSON.parse(await f.text()) as LedgerOrder[];
      if (!Array.isArray(data)) throw new Error();
      const have = new Set(list.map((o) => o.id));
      const add = data.filter((o) => o?.id && !have.has(String(o.id)));
      if (add.length) await store.importOrders(add);
      setNote({ text: add.length ? `Đã nhập ${add.length} đơn.` : 'File này không có đơn nào mới.' });
    } catch { setNote({ text: 'Không nhập được. Chọn đúng file .json đã sao lưu từ sổ đơn.', bad: true }); }
  }
  async function clearAll() {
    if (!store || !list.length) return;
    const typed = prompt(`Xoá hẳn cả ${list.length} đơn trong sổ, không khôi phục được trên web.\nMáy sẽ tải về một file sao lưu trước khi xoá.\n\nGõ XOA để đồng ý:`);
    if (typed?.trim().toUpperCase() !== 'XOA') return;
    backup();
    setBusy('clear');
    try {
      const ids = new Set(list.map((o) => o.id));
      for (const w of web.filter((x) => ids.has(x.id))) await api(w.id, { method: 'DELETE' });
      setWeb((l) => l.filter((w) => !ids.has(w.id)));
      await Promise.all([...ids].map((id) => store.removeOrder(id)));
      setNote({ text: 'Đã xoá hết đơn trong sổ. File sao lưu nằm trong mục Tải xuống.' });
    } catch (err) { fail(err); }
    setBusy('');
  }
  async function testTelegram() {
    setNote({ text: 'Đang gửi tin thử…' });
    try {
      const data = await (await fetch('/api/thu-telegram', { method: 'POST' })).json();
      setNote(data.ok ? { text: 'Đã gửi tin thử. Mở Telegram để xem.' } : { text: data.error, bad: true });
    } catch { setNote({ text: 'Chưa gửi được tin thử. Kiểm tra mạng rồi bấm lại.', bad: true }); }
  }

  /* ---------- Lọc ---------- */
  const inBook = useMemo(() => new Set(list.map((o) => o.id)), [list]);
  const cancelled = web.filter((w) => w.status === 'cancel');
  const waiting = web.filter((w) => w.status !== 'cancel' && !inBook.has(w.id) && (orders || w.status === 'new'));
  const match: Record<Exclude<Filter, 'cancel'>, (o: LedgerOrder) => boolean> = {
    pending: (o) => !o.daGiao,
    today: (o) => dayKey(o.giao) === today,
    unpaid: (o) => owed(o) > 0,
    done: (o) => o.daGiao,
    all: () => true,
  };
  const needle = q.trim().toLowerCase();
  const newestFirst = filter === 'done' || filter === 'all';
  const rows = filter === 'cancel' ? [] : list
    .filter(match[filter])
    .filter((o) => !src || o.nguon === src)
    .filter((o) => !work || (work === 'making' ? !o.daXong && !o.daGiao : work === 'made' ? o.daXong : !o.daIn))
    .filter((o) => !needle || [o.id, o.nguoiDat, o.sdtDat, o.loaiHoa, o.nguoiNhan, o.sdt, o.diaChi, o.inChu].join(' ').toLowerCase().includes(needle))
    .sort((a, b) => (a.giao || '9999').localeCompare(b.giao || '9999') * (newestFirst ? -1 : 1));
  const sum = (f: (o: LedgerOrder) => boolean, v: (o: LedgerOrder) => number) => list.filter(f).reduce((n, o) => n + v(o), 0);

  const webCard = (w: WebOrder) => {
    const o = fromWeb(w), off = busy === w.id;
    return (
      <article key={w.id} className="od-order">
        <div className="od-bar">
          <b>{w.id}</b>
          <time dateTime={w.createdAt}>Đặt lúc {fmtTime(o.gioDat)} {fmtDate(o.gioDat)}</time>
          <span className={`od-pay ${w.paid ? 'yes' : 'no'}`}>{w.paid ? 'Đã nhận tiền' : 'Chưa nhận tiền'}</span>
        </div>
        <Body o={o} when={w.deliveryTime} memo={w.id.replace('-', '')} />
        <div className="od-acts">
          {w.status === 'cancel' ? (
            <button className="od-btn" disabled={off} onClick={() => patchWeb(w.id, { status: 'new' })}>Khôi phục đơn</button>
          ) : (
            <>
              <button className="od-btn main" disabled={off} onClick={() => accept(w)}>Nhận đơn</button>
              <button className="od-btn" disabled={off} onClick={() => patchWeb(w.id, { paid: !w.paid })}>{w.paid ? 'Bỏ đã nhận tiền' : 'Đã nhận tiền'}</button>
            </>
          )}
          <a className="od-btn" href={zalo(w.customerPhone)} target="_blank" rel="noopener noreferrer">Nhắn Zalo</a>
          <div className="od-more">
            {w.status !== 'cancel' && <button className="od-link" disabled={off} onClick={() => patchWeb(w.id, { status: 'cancel' })}>Huỷ đơn</button>}
            <button className="od-link del" disabled={off} onClick={() => deleteWeb(w.id)}>Xoá</button>
          </div>
        </div>
      </article>
    );
  };

  let lastDay = '';
  return (
    <main className="od">
      <header className="od-top">
        <div className="od-wrap">
          <Link href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logoweb.png" alt="1998 Flower, về trang chủ" />
          </Link>
          <nav className="od-nav" aria-label="Trang quản lý">
            <a href="/quan-ly-don" aria-current="page">Quản lý đơn</a>
            <a href="/quan-ly-thiep">Thiệp QR</a>
          </nav>
        </div>
      </header>

      <div className="od-wrap">
        <div className="od-head">
          <h1>Quản lý đơn</h1>
          <div className="od-tools">
            <button className="od-btn" disabled={!orders} onClick={() => setOpen('bill')}>In bill ngày</button>
            <button className="od-btn main" disabled={!orders} onClick={() => { setEditing(null); setOpen('form'); }}>Thêm đơn</button>
          </div>
        </div>

        {remind.events.length > 0 && (
          <div className="od-remind" role="alert">
            <div>
              {remind.events.map((e) => {
                const t = reminderText(e.o, Date.now(), e.stage);
                return <p key={e.key}><b>{t.title}</b> {t.body}</p>;
              })}
            </div>
            <button className="od-btn" onClick={remind.dismiss}>Đã biết</button>
          </div>
        )}
        {note && <p role="status" className={`od-note ${note.bad ? 'bad' : ''}`}>{note.text}</p>}
        {orders && lost && <p className="od-note">Đang mất mạng. Thay đổi sẽ tự lưu khi có mạng lại.</p>}
        {remind.blocked && <p className="od-note">Trình duyệt đang chặn chuông nhắc. Chạm vào trang một lần để bật.</p>}
        {orders && remind.askNotify && (
          <p className="od-note od-ask">Bật thông báo để máy nhắc trước giờ giao 30 phút.<button className="od-btn" onClick={remind.allowNotify}>Bật thông báo</button></p>
        )}

        {user === null && store && <BookLogin login={store.login} />}

        {waiting.length > 0 && (
          <section className="od-web">
            <h2>Đơn web chờ nhận <span>{waiting.length}</span></h2>
            <div className="od-list">{waiting.map(webCard)}</div>
          </section>
        )}

        {orders && (
          <dl className="od-stats">
            <div><dt>Giao hôm nay</dt><dd>{list.filter(match.today).length}</dd></div>
            <div><dt>Chưa giao</dt><dd>{list.filter(match.pending).length}</dd></div>
            <div><dt>Doanh thu tháng này</dt><dd>{money(sum((o) => (o.giao || '').slice(0, 7) === today.slice(0, 7), (o) => Number(o.gia) || 0))}</dd></div>
            <div><dt>Chưa thu</dt><dd>{money(sum(() => true, owed))}</dd></div>
          </dl>
        )}

        <div className="od-tabs" role="group" aria-label="Lọc đơn">
          {TABS.filter(([f]) => (f === 'cancel' ? cancelled.length > 0 || filter === 'cancel' : !!orders)).map(([f, name]) => (
            <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {name} <span>{f === 'cancel' ? cancelled.length : list.filter(match[f]).length}</span>
            </button>
          ))}
        </div>

        {orders && filter !== 'cancel' && (
          <div className="od-filter">
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm tên, SĐT, loại hoa, địa chỉ" aria-label="Tìm đơn" />
            <select value={src} onChange={(e) => setSrc(e.target.value)} aria-label="Nguồn khách">
              <option value="">Mọi nguồn khách</option>
              {Object.entries(SRC).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
            <select value={work} onChange={(e) => setWork(e.target.value)} aria-label="Tình trạng làm hoa">
              <option value="">Mọi tình trạng</option>
              <option value="making">Chưa xong hoa</option>
              <option value="made">Đã xong hoa</option>
              <option value="unprinted">Chưa in chữ</option>
            </select>
          </div>
        )}

        {filter === 'cancel' && <div className="od-list">{cancelled.map(webCard)}</div>}
        {filter === 'cancel' && !cancelled.length && <div className="od-empty"><b>Không có đơn huỷ</b></div>}
        {(user === undefined || (user && !orders)) && !note?.bad && <div className="od-empty">Đang mở sổ đơn…</div>}
        {orders && filter !== 'cancel' && !rows.length && (
          <div className="od-empty">
            {list.length ? <><b>Không có đơn nào khớp</b>Đổi mục lọc hoặc xoá chữ tìm kiếm để xem đơn khác.</>
              : <><b>Sổ chưa có đơn</b>Bấm Thêm đơn để ghi đơn đầu tiên. Đơn khách đặt trên web sẽ tự hiện ở đây.</>}
          </div>
        )}

        <div className="od-list">
          {rows.map((o) => {
            const day = dayKey(o.giao), head = day !== lastDay || !lastDay;
            lastDay = day;
            const late = !o.daGiao && !!o.giao && !!nowKey && o.giao < nowKey;
            const debt = owed(o);
            return (
              <div key={o.id} className="od-row">
                {head && <h2 className="od-day">{dayLabel(day)}</h2>}
                <article className={`od-order ${o.daGiao ? 'over' : ''}`}>
                  <div className="od-bar">
                    <b className="od-hour">{fmtTime(o.giao)}</b>
                    {late && <span className="od-late">Quá giờ</span>}
                    <span className="od-src">{SRC[o.nguon] || 'Khác'}</span>
                    <time>Đặt lúc {fmtTime(o.gioDat)} {fmtDate(o.gioDat)}</time>
                    <span className={`od-pay ${debt ? 'no' : 'yes'}`}>{debt ? `Còn thu ${money(debt)}` : 'Đã thu đủ'}</span>
                  </div>
                  <Body o={o} />
                  <div className="od-steps" role="group" aria-label="Tiến độ đơn">
                    {STEPS.map(([k, name]) => (
                      <button key={k} aria-pressed={!!o[k]} onClick={() => toggle(o, k)}><i aria-hidden="true" />{name}</button>
                    ))}
                  </div>
                  <div className="od-acts">
                    <button className="od-btn" onClick={() => printInvoice(o, shop)}>In hoá đơn</button>
                    <button className="od-btn" onClick={() => { setEditing(o); setOpen('form'); }}>Sửa</button>
                    {(o.sdtDat || o.sdt) && <a className="od-btn" href={zalo(o.sdtDat || o.sdt)} target="_blank" rel="noopener noreferrer">Nhắn Zalo</a>}
                    <div className="od-more"><button className="od-link del" onClick={() => remove(o)}>Xoá</button></div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <details className="od-kit">
          <summary>Công cụ và cài đặt</summary>
          <div>
            <button className="od-btn" onClick={testTelegram}>Thử thông báo Telegram</button>
            <button className="od-btn" onClick={remind.toggleSound}>{remind.soundOn ? 'Tắt chuông nhắc giao' : 'Bật chuông nhắc giao'}</button>
            {orders && store && (
              <>
                <button className="od-btn" onClick={() => setOpen('shop')}>Thông tin in hoá đơn</button>
                <button className="od-btn" onClick={excel}>Xuất Excel</button>
                <button className="od-btn" onClick={backup}>Sao lưu sổ đơn</button>
                <button className="od-btn" onClick={() => file.current?.click()}>Nhập file sao lưu</button>
                <input ref={file} type="file" accept=".json,application/json" hidden onChange={(e) => { restore(e.target.files?.[0]); e.target.value = ''; }} />
                <button className="od-btn" onClick={() => store.logout()}>Đăng xuất sổ đơn</button>
                <button className="od-btn danger" disabled={busy === 'clear' || !list.length || !online} onClick={clearAll}>Xoá hết đơn trong sổ</button>
              </>
            )}
          </div>
          {user && <p>Sổ đơn đang mở bằng {user}</p>}
        </details>
      </div>

      {open === 'form' && <OrderForm order={editing} onSave={save} onClose={() => setOpen(null)} />}
      {open === 'bill' && <BillDialog orders={list} onClose={() => setOpen(null)} />}
      {open === 'shop' && store && (
        <ShopDialog shop={shop} onClose={() => setOpen(null)} onSave={(s) => {
          store.saveShop(s).catch(fail);
          setNote({ text: 'Đã lưu thông tin in hoá đơn.' });
          setOpen(null);
        }} />
      )}
    </main>
  );
}

function Body({ o, when, memo }: { o: LedgerBody; when?: string; memo?: string }) {
  return (
    <div className="od-body">
      <div className="od-item">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {o.hinh && <img src={o.hinh} alt="" loading="lazy" />}
        <div>
          <p className="od-name">{o.loaiHoa}</p>
          <p className="od-sum">{money(o.gia)}</p>
          {Number(o.coc) > 0 && <p>Đã cọc {money(o.coc)}</p>}
          {memo && <p>Nội dung CK: {memo}</p>}
        </div>
      </div>
      <div>
        {when && <p className="od-time">{when}</p>}
        <p className="od-addr">{o.diaChi || 'Chưa có địa chỉ giao'}</p>
        <dl>
          <dt>Người đặt</dt><dd>{o.nguoiDat} <Phone n={o.sdtDat} /></dd>
          {(o.nguoiNhan || o.sdt) && <><dt>Người nhận</dt><dd>{o.nguoiNhan} <Phone n={o.sdt} /></dd></>}
        </dl>
      </div>
      <div className="od-text">
        {o.inChu && <><h3>Nội dung in chữ</h3><p>{o.inChu}</p></>}
        {o.ghiChu && <><h3>Khách dặn</h3><p>{o.ghiChu}</p></>}
        {!o.inChu && !o.ghiChu && <p className="od-none">Không có lời nhắn.</p>}
      </div>
    </div>
  );
}

function BookLogin({ login }: { login: Store['login'] }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(await login(email.trim(), password));
    setBusy(false);
  }
  return (
    <form className="od-login" onSubmit={submit}>
      <div>
        <h2>Mở sổ đơn</h2>
        <p>Dùng email và mật khẩu của Sổ đơn hoa. Máy này sẽ nhớ cho lần sau.</p>
      </div>
      <label>Email<input type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label>Mật khẩu<input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
      <button className="od-btn main" disabled={busy}>{busy ? 'Đang mở…' : 'Mở sổ đơn'}</button>
      {error && <p className="od-note bad" role="alert">{error}</p>}
    </form>
  );
}
