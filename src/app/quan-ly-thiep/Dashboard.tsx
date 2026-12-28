'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import QRCode from 'qrcode';
import AdminTop from '@/components/AdminTop';
import type { Card } from '@/lib/thiep/cards';

const COLOR_NAMES: Record<string, string> = {
  '#1e1e1e': 'Đen', '#d4607a': 'Hồng', '#b03a5b': 'Đỏ mận', '#3a6b4e': 'Xanh lá', '#1f4e8c': 'Xanh dương', '#8a5a14': 'Nâu vàng',
};
const COLORS = Object.keys(COLOR_NAMES);

/** Thu nhỏ ảnh AI (thường rất nặng) về tối đa 2400px để khách mở nhanh trên 4G. */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file).catch(() => null);
  if (!bmp) return file;
  const scale = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
  if (scale === 1 && file.size < 3_500_000) return file;
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  for (const q of [0.9, 0.82, 0.72, 0.6]) {
    const b = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/jpeg', q));
    if (b && b.size < 4_000_000) return b;
  }
  return file;
}

function cardUrl(slug: string) {
  return `${window.location.origin}/thiep/${slug}`;
}

function download(href: string, name: string) {
  const a = document.createElement('a');
  a.href = href;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function fileName(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '') || 'thiep';
}

/** QR kèm khung trắng, tên thiệp và dòng "Quét mã để mở bất ngờ !" — để in lên thiệp giấy / hộp hoa. */
async function framedQR(url: string, title: string, color: string) {
  const W = 1200, H = 1370;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const x = c.getContext('2d')!;
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, W, H);
  const qr = document.createElement('canvas');
  await QRCode.toCanvas(qr, url, { width: 1000, margin: 1, errorCorrectionLevel: 'M', color: { dark: color, light: '#ffffff' } });
  x.drawImage(qr, 100, 90);
  x.textAlign = 'center';
  x.fillStyle = color;
  x.font = '700 64px "Be Vietnam Pro", system-ui, sans-serif';
  let t = title;
  while (x.measureText(t).width > 1040 && t.length > 4) t = t.slice(0, -2);
  if (t !== title) t = t.trimEnd() + '…';
  x.fillText(t, W / 2, 1210);
  x.fillStyle = '#6f6477';
  x.font = '400 42px "Be Vietnam Pro", system-ui, sans-serif';
  x.fillText('Quét mã để mở bất ngờ !', W / 2, 1300);
  return c.toDataURL('image/png');
}

function CardItem({ card, color, onDelete, onToast }: {
  card: Card; color: string; onDelete: (slug: string) => void; onToast: (s: string) => void;
}) {
  const [qr, setQr] = useState('');
  const [url, setUrl] = useState('');

  useEffect(() => {
    const u = cardUrl(card.slug);
    setUrl(u);
    QRCode.toDataURL(u, { width: 360, margin: 1, color: { dark: color, light: '#ffffff' } }).then(setQr);
  }, [card.slug, color]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      onToast('Đã sao chép link thiệp');
    } catch {
      onToast(url);
    }
  }

  async function dlQR() {
    const png = await QRCode.toDataURL(url, { width: 1200, margin: 2, errorCorrectionLevel: 'M', color: { dark: color, light: '#ffffff' } });
    download(png, `qr-${fileName(card.title)}.png`);
  }

  async function dlFramed() {
    download(await framedQR(url, card.title, color), `qr-khung-${fileName(card.title)}.png`);
  }

  async function remove() {
    if (!window.confirm(`Xoá thiệp "${card.title}"? Mã QR đã in sẽ không mở được nữa.`)) return;
    onDelete(card.slug);
  }

  return (
    <article className="th-card">
      <div className="th-main">
        <img src={card.imageUrl} alt="" loading="lazy" />
        <div>
          <h3>{card.title}</h3>
          <p>{url.replace(/^https?:\/\/(www\.)?/, '')}</p>
        </div>
        {qr ? <img className="th-qr" src={qr} alt={`Mã QR của ${card.title}`} /> : <div className="th-qr" />}
      </div>
      <div className="od-acts">
        <button className="od-btn main" onClick={dlFramed}>Tải QR có khung</button>
        <button className="od-btn" onClick={dlQR}>Tải QR trơn</button>
        <button className="od-btn" onClick={copy}>Sao chép link</button>
        <a className="od-btn" href={`/thiep/${card.slug}`} target="_blank" rel="noreferrer">Xem thiệp</a>
        <div className="od-more"><button className="od-link del" onClick={remove}>Xoá</button></div>
      </div>
    </article>
  );
}

export default function Dashboard({ initial }: { initial: Card[] }) {
  const router = useRouter();
  const [cards, setCards] = useState<Card[]>(initial);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [slug, setSlug] = useState('');
  const [color, setColor] = useState(COLORS[0]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('qr-color');
      if (saved && COLORS.includes(saved)) setColor(saved);
    } catch {}
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  function pick(f: File | undefined | null) {
    if (!f || !f.type.startsWith('image/')) return;
    setFile(f);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(f));
    setError('');
  }

  function chooseColor(c: string) {
    setColor(c);
    try { localStorage.setItem('qr-color', c); } catch {}
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return setError('Chọn ảnh thiệp trước đã');
    setBusy(true);
    setError('');
    try {
      const blob = await shrink(file);
      const fd = new FormData();
      const ext = blob.type === 'image/png' ? 'png' : blob.type === 'image/webp' ? 'webp' : 'jpg';
      fd.append('image', blob, `thiep.${ext}`);
      fd.append('title', title);
      fd.append('message', message);
      fd.append('slug', slug);
      const res = await fetch('/api/thiep/cards', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Tải lên thất bại');
      setCards((cs) => [data as Card, ...cs]);
      setFile(null);
      if (preview) URL.revokeObjectURL(preview);
      setPreview('');
      setTitle('');
      setMessage('');
      setSlug('');
      setToast('Đã tạo thiệp và mã QR');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra');
    } finally {
      setBusy(false);
    }
  }

  async function remove(s: string) {
    const res = await fetch(`/api/thiep/cards/${s}`, { method: 'DELETE' });
    if (res.ok) {
      setCards((cs) => cs.filter((c) => c.slug !== s));
      setToast('Đã xoá thiệp');
    } else {
      setToast('Không xoá được, thử lại nhé');
    }
  }

  async function logout() {
    await fetch('/api/thiep/login', { method: 'DELETE' });
    router.refresh();
  }

  return (
    <main className="od">
      <AdminTop />
      <div className="od-wrap">
        <div className="od-head">
          <h1>Thiệp QR</h1>
          <div className="od-tools"><button className="od-btn" onClick={logout}>Đăng xuất</button></div>
        </div>

        <div className="th-grid">
          <form className="th-panel th-new" onSubmit={submit}>
            <h2>Tạo thiệp mới</h2>
            <div
              className={`th-drop${over ? ' over' : ''}${preview ? ' has' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setOver(true); }}
              onDragLeave={() => setOver(false)}
              onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files?.[0]); }}
            >
              {preview ? <img src={preview} alt="Ảnh thiệp đã chọn" /> : (
                <div>
                  <b>Chọn hoặc kéo ảnh thiệp vào đây</b>
                  <small>Ảnh dọc 4:5 hoặc 9:16 đẹp nhất trên điện thoại</small>
                </div>
              )}
              <input type="file" accept="image/*" aria-label="Chọn ảnh thiệp" onChange={(e) => pick(e.target.files?.[0])} />
            </div>
            <label>Tên thiệp
              <input placeholder="Chúc mừng sinh nhật chị Lan" value={title} onChange={(e) => setTitle(e.target.value)} />
              <small>Hiện trên phong bì và khi gửi link qua Zalo, Messenger.</small>
            </label>
            <label>Lời nhắn (không bắt buộc)
              <textarea rows={3} placeholder="Hiện bên dưới tấm thiệp" value={message} onChange={(e) => setMessage(e.target.value)} />
            </label>
            <label>Đường dẫn riêng (không bắt buộc)
              <input placeholder="sinh-nhat-lan" value={slug} onChange={(e) => setSlug(e.target.value)} />
              <small>Để trống thì web tự tạo mã khó đoán.</small>
            </label>
            {error && <p className="od-note bad" role="alert">{error}</p>}
            <button className="od-btn main" disabled={busy || !file}>{busy ? 'Đang tải lên…' : 'Tạo thiệp'}</button>
          </form>

          <section>
            <div className="th-bar">
              <h2>Thiệp đã tạo ({cards.length})</h2>
              <div className="th-colors" role="group" aria-label="Màu mã QR">
                <span>Màu mã QR</span>
                {COLORS.map((c) => (
                  <button key={c} type="button" style={{ background: c }} aria-pressed={c === color} aria-label={COLOR_NAMES[c]} title={COLOR_NAMES[c]} onClick={() => chooseColor(c)} />
                ))}
              </div>
            </div>
            <div className="th-list">
              {cards.length === 0 && <div className="od-empty"><b>Chưa có thiệp nào</b>Chọn ảnh thiệp để tạo mã QR đầu tiên.</div>}
              {cards.map((c) => (
                <CardItem key={c.slug} card={c} color={color} onDelete={remove} onToast={setToast} />
              ))}
            </div>
          </section>
        </div>
      </div>
      {toast && <div className="th-toast" role="status">{toast}</div>}
    </main>
  );
}
