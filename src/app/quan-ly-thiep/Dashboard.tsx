'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import QRCode from 'qrcode';
import type { Card } from '@/lib/thiep/cards';

const COLORS = ['#1e1e1e', '#d4607a', '#b03a5b', '#3a6b4e', '#1f4e8c', '#8a5a14'];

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

/** QR kèm khung trắng, tên thiệp và dòng "Quét mã để mở thiệp" — để in lên thiệp giấy / hộp hoa. */
async function framedQR(url: string, title: string, color: string) {
  const W = 1200, H = 1440;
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
  x.fillText('Quét mã để mở thiệp', W / 2, 1300);
  x.fillStyle = '#d4607a';
  x.font = '600 34px "Be Vietnam Pro", system-ui, sans-serif';
  x.fillText('1998 Flower · shophoa1998flower.com', W / 2, 1380);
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
    <article className="item">
      <img className="thumb" src={card.imageUrl} alt={card.title} loading="lazy" />
      <div>
        <h3>{card.title}</h3>
        <p className="link">{url}</p>
        <div className="acts">
          <a className="btn sm" href={`/thiep/${card.slug}`} target="_blank" rel="noreferrer">Xem thiệp</a>
          <button className="btn sm" onClick={copy}>Sao chép link</button>
          <button className="btn sm primary" onClick={dlFramed}>Tải QR có khung</button>
          <button className="btn sm" onClick={dlQR}>Tải QR trơn</button>
          <button className="btn sm danger" onClick={remove}>Xoá</button>
        </div>
      </div>
      {qr ? <img className="qr" src={qr} alt={`Mã QR của ${card.title}`} /> : <div className="qr" />}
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
    <main className="tq tq-page"><div className="admin">
      <header>
        <h1>Thiệp QR</h1>
        <button className="btn sm" onClick={logout}>Đăng xuất</button>
      </header>

      <div className="grid">
        <form className="panel" onSubmit={submit}>
          <h2>Tạo thiệp mới</h2>
          <p className="hint" style={{ marginBottom: 12 }}>Tải ảnh thiệp bạn đã thiết kế, hệ thống sẽ tạo mã QR để in hoặc gửi.</p>

          <div
            className={`drop${over ? ' over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setOver(true); }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files?.[0]); }}
          >
            {preview ? (
              <img src={preview} alt="Ảnh thiệp đã chọn" />
            ) : (
              <div>
                <strong>Chọn hoặc kéo ảnh thiệp vào đây</strong>
                <div className="hint">JPG, PNG, WEBP · ảnh dọc 4:5 hoặc 9:16 xem đẹp nhất trên điện thoại</div>
              </div>
            )}
            <input type="file" accept="image/*" aria-label="Chọn ảnh thiệp" onChange={(e) => pick(e.target.files?.[0])} />
          </div>

          <label className="lbl" htmlFor="t">Tên thiệp</label>
          <input id="t" className="field" placeholder="Chúc mừng sinh nhật chị Lan" value={title} onChange={(e) => setTitle(e.target.value)} />
          <p className="hint">Hiện trên phong bì và khi chia sẻ link qua Zalo/Messenger.</p>

          <label className="lbl" htmlFor="m">Lời nhắn thêm (không bắt buộc)</label>
          <textarea id="m" className="field" placeholder="Hiện bên dưới tấm thiệp" value={message} onChange={(e) => setMessage(e.target.value)} />

          <label className="lbl" htmlFor="s">Đường dẫn riêng (không bắt buộc)</label>
          <input id="s" className="field" placeholder="vd: sinh-nhat-lan" value={slug} onChange={(e) => setSlug(e.target.value)} />
          <p className="hint">Để trống thì hệ thống tự tạo mã ngẫu nhiên, khó đoán hơn.</p>

          {error && <p className="err">{error}</p>}
          <button className="btn primary" style={{ width: '100%', marginTop: 16 }} disabled={busy || !file}>
            {busy ? 'Đang tải lên…' : 'Tạo thiệp + mã QR'}
          </button>
        </form>

        <section className="panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
            <h2>Thiệp đã tạo ({cards.length})</h2>
            <div className="colorrow" role="group" aria-label="Màu mã QR">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="qr-color"
                  style={{ background: c }}
                  aria-pressed={c === color}
                  aria-label={`Màu QR ${c}`}
                  onClick={() => chooseColor(c)}
                />
              ))}
            </div>
          </div>
          <div className="list">
            {cards.length === 0 && <p className="empty">Chưa có thiệp nào. Tải ảnh thiệp đầu tiên ở bên trái nhé.</p>}
            {cards.map((c) => (
              <CardItem key={c.slug} card={c} color={color} onDelete={remove} onToast={setToast} />
            ))}
          </div>
        </section>
      </div>

      {toast && <div className="toast" role="status">{toast}</div>}
      </div>
    </main>
  );
}
