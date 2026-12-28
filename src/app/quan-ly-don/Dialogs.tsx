'use client';

import { useEffect, useRef, useState } from 'react';
import { buildBill, buildBlocks, composeSheets, ordersOfDay } from '@/lib/so-don/bill';
import { printBill } from '@/lib/so-don/print';
import { dayKey, money, parseMoney, pad, SRC, toLocal, type LedgerBody, type LedgerOrder, type Shop } from '@/lib/so-don/types';

/** Hộp thoại nền: chỉ đóng bằng nút, không đóng khi lỡ bấm ra ngoài */
function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!ref.current?.open) ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} className="od-dialog" aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <h2>{title}</h2>
      {children}
    </dialog>
  );
}

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/** Chọn ngày giờ kiểu Việt Nam: ngày / tháng / năm, giờ 24h (không phụ thuộc ngôn ngữ của máy) */
function DateTime({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const [y, m, d, h, mi] = [value.slice(0, 4), value.slice(5, 7), value.slice(8, 10), value.slice(11, 13), value.slice(14, 16)];
  const set = (p: Partial<Record<'y' | 'm' | 'd' | 'h' | 'mi', string>>) => {
    const n = { y, m, d, h, mi, ...p };
    const last = new Date(+n.y, +n.m, 0).getDate();
    onChange(`${n.y}-${n.m}-${pad(Math.min(+n.d, last))}T${n.h}:${n.mi}`);
  };
  const year = new Date().getFullYear();
  const pick = (name: string, key: 'y' | 'm' | 'd' | 'h' | 'mi', val: string, list: number[]) => (
    <select aria-label={`${name}, ${label.toLowerCase()}`} value={val} onChange={(e) => set({ [key]: e.target.value })}>
      {list.map((n) => <option key={n} value={pad(n)}>{key === 'm' ? `Th ${n}` : pad(n)}</option>)}
    </select>
  );
  return (
    <fieldset className="od-dt">
      <legend>{label}</legend>
      <div>
        {pick('Ngày', 'd', d, range(1, 31))}
        {pick('Tháng', 'm', m, range(1, 12))}
        {pick('Năm', 'y', y, range(Math.min(+y, year - 1), Math.max(+y, year + 2)))}
        <span>lúc</span>
        {pick('Giờ', 'h', h, range(0, 23))}
        {pick('Phút', 'mi', mi, range(0, 59))}
      </div>
    </fieldset>
  );
}

const BLANK = (): LedgerBody => {
  const now = toLocal(new Date());
  return {
    nguoiDat: '', sdtDat: '', gioDat: now, nguon: 'facebook', loaiHoa: '', gia: 0, coc: 0, giao: now,
    nguoiNhan: '', sdt: '', diaChi: '', inChu: '', ghiChu: '', daXong: false, daIn: false, daGiao: false, daThanhToan: false,
  };
};

export function OrderForm({ order, onSave, onDelete, onClose }: {
  order: LedgerOrder | null; onSave: (body: LedgerBody) => void; onDelete?: () => void; onClose: () => void;
}) {
  const [o, setO] = useState<LedgerBody>(() => {
    if (!order) return BLANK();
    const { id: _id, ...body } = order;
    const now = toLocal(new Date());
    return { ...BLANK(), ...body, gioDat: body.gioDat || now, giao: body.giao || now };
  });
  const [touched, setTouched] = useState(!!order); // đã tự chỉnh giờ giao chưa
  // Sửa đơn có sẵn chi tiết thì mở luôn phần này
  const [extra] = useState(() => !!order && (order.coc > 0 || !!order.ghiChu || (!!order.nguoiNhan && order.nguoiNhan !== order.nguoiDat)));
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState('');
  const set = (p: Partial<LedgerBody>) => { setO((x) => ({ ...x, ...p })); setDirty(true); };
  const text = (k: 'nguoiDat' | 'sdtDat' | 'loaiHoa' | 'nguoiNhan' | 'sdt' | 'diaChi') => ({
    value: o[k] || '', onChange: (e: React.ChangeEvent<HTMLInputElement>) => set({ [k]: e.target.value }), autoComplete: 'off',
  });
  const cash = (k: 'gia' | 'coc') => ({
    value: o[k] ? o[k].toLocaleString('vi-VN') : '', inputMode: 'numeric' as const, autoComplete: 'off',
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => set({ [k]: parseMoney(e.target.value) }),
  });
  const close = () => { if (!dirty || confirm('Bỏ những gì vừa nhập?')) onClose(); };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const miss = [!o.nguoiDat.trim() && 'tên khách', !o.loaiHoa.trim() && 'loại hoa', !o.gia && 'giá'].filter(Boolean);
    if (miss.length) return setError(`Còn thiếu: ${miss.join(', ')}.`);
    if (o.coc > o.gia) return setError('Tiền cọc lớn hơn giá đơn. Kiểm tra lại hai số này.');
    const body = { ...o };
    (Object.keys(body) as (keyof LedgerBody)[]).forEach((k) => {
      const v = body[k];
      if (typeof v === 'string') Object.assign(body, { [k]: v.trim() });
      if (v === undefined) delete body[k];
    });
    onSave(body);
  }

  const rest = o.daThanhToan ? 0 : Math.max(o.gia - o.coc, 0);
  return (
    <Dialog title={order ? 'Sửa đơn' : 'Thêm đơn'} onClose={close}>
      <form className="od-form" onSubmit={submit} noValidate>
        <label>Tên khách<input {...text('nguoiDat')} autoFocus /></label>
        <label>SĐT khách<input {...text('sdtDat')} type="tel" /></label>
        <fieldset className="od-pick full">
          <legend>Nguồn khách</legend>
          {Object.entries(SRC).filter(([k]) => k !== 'web' || o.nguon === 'web').map(([k, name]) => (
            <label key={k}><input type="radio" name="nguon" checked={o.nguon === k} onChange={() => set({ nguon: k as LedgerBody['nguon'] })} />{name}</label>
          ))}
        </fieldset>
        <label>Loại hoa<input {...text('loaiHoa')} placeholder="Bó hồng đỏ 20 bông" /></label>
        <label>Giá (đ)<input {...cash('gia')} placeholder="450.000" /></label>
        <DateTime label="Giờ giao" value={o.giao} onChange={(v) => { setTouched(true); set({ giao: v }); }} />
        <label className="full">Địa chỉ giao<input {...text('diaChi')} placeholder="Bỏ trống nếu khách lấy tại tiệm" /></label>
        <label className="full">Nội dung in chữ<textarea rows={2} value={o.inChu} onChange={(e) => set({ inChu: e.target.value })} placeholder="Chúc mừng sinh nhật mẹ yêu" /></label>
        <label className="od-check full"><input type="checkbox" checked={o.daThanhToan} onChange={(e) => set({ daThanhToan: e.target.checked })} />Khách đã trả đủ tiền</label>
        <details className="od-extra full" open={extra}>
          <summary>Thêm chi tiết: cọc, người nhận, ghi chú</summary>
          <div className="od-form">
            <label>Đã cọc (đ)<input {...cash('coc')} placeholder="0" /></label>
            <p className="od-rest">Còn phải thu <b>{money(rest)}</b></p>
            <label>Người nhận, nếu khác khách đặt<input {...text('nguoiNhan')} /></label>
            <label>SĐT người nhận<input {...text('sdt')} type="tel" /></label>
            <label className="full">Khách dặn<textarea rows={2} value={o.ghiChu || ''} onChange={(e) => set({ ghiChu: e.target.value })} placeholder="Đổi màu giấy gói, gọi trước khi giao" /></label>
            <DateTime label="Giờ đặt" value={o.gioDat} onChange={(v) => set(touched ? { gioDat: v } : { gioDat: v, giao: v })} />
          </div>
        </details>
        {error && <p className="od-note bad full" role="alert">{error}</p>}
        <div className="od-foot full">
          {onDelete && <button type="button" className="od-link del" onClick={onDelete}>Xoá đơn</button>}
          <button type="button" className="od-btn" onClick={close}>Đóng</button>
          <button className="od-btn main">Lưu đơn</button>
        </div>
      </form>
    </Dialog>
  );
}

const MODE = 'dh_billmode';
export function BillDialog({ orders, onClose }: { orders: LedgerOrder[]; onClose: () => void }) {
  const [date, setDate] = useState(() => dayKey(toLocal(new Date())));
  const [mode, setMode] = useState<'multi' | 'single'>('multi');
  const [html, setHtml] = useState('');
  const probe = useRef<HTMLDivElement>(null);

  useEffect(() => { try { if (localStorage.getItem(MODE) === 'single') setMode('single'); } catch { /* bỏ qua */ } }, []);
  useEffect(() => {
    const day = { orders, dateKey: date };
    const draw = () => {
      if (mode === 'single' || !ordersOfDay(orders, date).length) return setHtml(buildBill(day));
      // đo chiều cao thật (mm) từng đơn để biết một tờ A6 xếp được mấy đơn
      const blocks = buildBlocks(day), el = probe.current!;
      el.innerHTML = blocks.join('');
      const heights = [...el.children].map((c) => ((c as HTMLElement).offsetHeight * 25.4) / 96);
      el.innerHTML = '';
      setHtml(composeSheets(blocks, heights));
    };
    draw();
    document.fonts?.ready.then(() => { if (probe.current) draw(); });
  }, [orders, date, mode]);

  const shift = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); setDate(dayKey(toLocal(d))); };
  const pickMode = (m: 'multi' | 'single') => { setMode(m); try { localStorage.setItem(MODE, m); } catch { /* bỏ qua */ } };
  const n = ordersOfDay(orders, date).length;
  const sheets = (html.match(/class="(bill|sheet6)"/g) || []).length;
  return (
    <Dialog title="In bill giao hoa" onClose={onClose}>
      <div className="od-billbar">
        <input type="date" aria-label="Ngày giao" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} />
        <button className="od-btn" onClick={() => shift(0)}>Hôm nay</button>
        <button className="od-btn" onClick={() => shift(1)}>Ngày mai</button>
        <span>{n ? `${n} đơn, ${sheets} tờ A6` : ''}</span>
      </div>
      <fieldset className="od-pick">
        <legend>Cách xếp</legend>
        <label><input type="radio" name="mode" checked={mode === 'multi'} onChange={() => pickMode('multi')} />Nhiều đơn một tờ</label>
        <label><input type="radio" name="mode" checked={mode === 'single'} onChange={() => pickMode('single')} />Mỗi đơn một tờ, chữ to</label>
      </fieldset>
      <div className="od-preview" dangerouslySetInnerHTML={{ __html: html }} />
      <div ref={probe} className="od-probe" aria-hidden="true" />
      <div className="od-foot">
        <button className="od-btn" onClick={onClose}>Đóng</button>
        <button className="od-btn main" disabled={!n} onClick={() => printBill(html, date)}>In bill</button>
      </div>
    </Dialog>
  );
}

export function ShopDialog({ shop, onSave, onClose }: { shop: Shop; onSave: (s: Shop) => void; onClose: () => void }) {
  const [s, setS] = useState(shop);
  const f = (k: keyof Shop) => ({ value: s[k], onChange: (e: React.ChangeEvent<HTMLInputElement>) => setS({ ...s, [k]: e.target.value }), autoComplete: 'off' });
  return (
    <Dialog title="Thông tin in trên hoá đơn" onClose={onClose}>
      <form className="od-form" onSubmit={(e) => { e.preventDefault(); onSave(s); }}>
        <label className="full">Tên cửa hàng<input {...f('ten')} required /></label>
        <label>Số điện thoại<input {...f('sdt')} /></label>
        <label>Facebook, Zalo hoặc web<input {...f('mxh')} /></label>
        <label className="full">Địa chỉ<input {...f('diaChi')} /></label>
        <label className="full">Lời cảm ơn<input {...f('camOn')} /></label>
        <div className="od-foot full">
          <button type="button" className="od-btn" onClick={onClose}>Đóng</button>
          <button className="od-btn main">Lưu thông tin</button>
        </div>
      </form>
    </Dialog>
  );
}
