'use client';

import '../thiep.css';
import { useEffect, useState } from 'react';

// Màu cánh hoa: trắng, hồng phấn, hồng đào, kem
const PETAL_COLORS = ['#ffffff', '#fff1f4', '#fde2ea', '#f9c9d7', '#f5b3c6', '#fff5ea'];

type Petal = { left: number; delay: number; dur: number; size: number; color: string; dx: number; rot: number };

function makePetals(n = 46): Petal[] {
  return Array.from({ length: n }, () => ({
    left: Math.random() * 100,
    delay: Math.random() * 4,
    dur: 6 + Math.random() * 4,
    size: 12 + Math.random() * 12,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    dx: (Math.random() - 0.5) * 220,
    rot: (Math.random() - 0.5) * 720,
  }));
}

export default function Reveal({ title, message, imageUrl }: { title: string; message: string; imageUrl: string }) {
  const [stage, setStage] = useState<'closed' | 'opening' | 'open'>('closed');
  const [petals, setPetals] = useState<Petal[]>([]);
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
      setPetals(makePetals());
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
            <button className="btn" onClick={() => { setPetals([]); setStage('closed'); }}>Mở lại</button>
          </div>
          <small>Hoặc nhấn giữ vào ảnh để lưu</small>
          <a className="tq-brand" href="/">
            <img src="/logoweb.png" alt="1998 Flower" />
            <span>Hoa tươi giao nhanh · Tân Phú</span>
          </a>
        </div>
      )}

      {petals.length > 0 && (
        <div className="petals" aria-hidden="true">
          {petals.map((p, i) => (
            <i
              key={i}
              style={{
                left: `${p.left}%`,
                width: `${p.size}px`,
                height: `${p.size * 0.8}px`,
                background: `radial-gradient(circle at 30% 30%, #ffffff, ${p.color})`,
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
