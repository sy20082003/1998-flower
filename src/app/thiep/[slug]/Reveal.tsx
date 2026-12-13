'use client';

import '../thiep.css';
import { useEffect, useState } from 'react';

const PALETTE = ['#f9a8c9', '#ffd36e', '#d4607a', '#ffffff', '#ff8fab', '#b9f6ca', '#f9e8ec'];

type Piece = { left: number; delay: number; dur: number; color: string; dx: number; rot: number };

function makeConfetti(n = 70): Piece[] {
  return Array.from({ length: n }, () => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.8,
    dur: 2.6 + Math.random() * 2.2,
    color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    dx: (Math.random() - 0.5) * 240,
    rot: (Math.random() - 0.5) * 1080,
  }));
}

export default function Reveal({ title, message, imageUrl }: { title: string; message: string; imageUrl: string }) {
  const [stage, setStage] = useState<'closed' | 'opening' | 'open'>('closed');
  const [confetti, setConfetti] = useState<Piece[]>([]);
  const [saving, setSaving] = useState(false);

  // Tải sẵn ảnh trong lúc khách còn nhìn phong bì
  useEffect(() => {
    const img = new Image();
    img.src = imageUrl;
  }, [imageUrl]);

  function open() {
    if (stage !== 'closed') return;
    setStage('opening');
    setTimeout(() => {
      setStage('open');
      setConfetti(makeConfetti());
    }, 750);
  }

  async function save() {
    setSaving(true);
    try {
      const res = await fetch(imageUrl);
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = href;
      a.download = `${title || 'thiep'}.${blob.type.includes('png') ? 'png' : 'jpg'}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(href), 4000);
    } catch {
      window.open(imageUrl, '_blank');
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="tq stage">
      <div className="bg" style={{ backgroundImage: `url("${imageUrl}")` }} />

      {stage !== 'open' ? (
        <div className="inner envelope-wrap">
          <p>Bạn có một tấm thiệp</p>
          <h1>{title}</h1>
          <button
            className={`envelope${stage === 'opening' ? ' opening' : ''}`}
            onClick={open}
            aria-label="Mở thiệp"
          >
            <span className="body" />
            <span className="flap" />
            <span className="seal">♥</span>
          </button>
          <span className="tap">Chạm vào phong bì để mở</span>
        </div>
      ) : (
        <div className="inner card-view">
          <img src={imageUrl} alt={title} />
          {message && <p className="msg">{message}</p>}
          <div className="row">
            <button className="btn primary" onClick={save} disabled={saving}>
              {saving ? 'Đang lưu…' : 'Lưu thiệp về máy'}
            </button>
            <button className="btn" onClick={() => { setConfetti([]); setStage('closed'); }}>Mở lại</button>
          </div>
          <small>Hoặc nhấn giữ vào ảnh để lưu</small>
          <a className="tq-brand" href="/">
            <img src="/logoweb.png" alt="1998 Flower" />
            <span>Hoa tươi giao nhanh · Tân Phú</span>
          </a>
        </div>
      )}

      {confetti.length > 0 && (
        <div className="confetti" aria-hidden="true">
          {confetti.map((p, i) => (
            <i
              key={i}
              style={{
                left: `${p.left}%`,
                background: p.color,
                animationDuration: `${p.dur}s`,
                animationDelay: `${p.delay}s`,
                ['--dx' as string]: `${p.dx}px`,
                ['--rot' as string]: `${p.rot}deg`,
              }}
            />
          ))}
        </div>
      )}
    </main>
  );
}
