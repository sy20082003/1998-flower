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

// Bông hoa 5 cánh (dùng cho dấu niêm phong và trang trí)
function Blossom({ cx, cy, r, fill, center }: { cx: number; cy: number; r: number; fill: string; center: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={cx} cy={cy - r * 0.62} rx={r * 0.42} ry={r * 0.62} fill={fill} transform={`rotate(${a} ${cx} ${cy})`} />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.28} fill={center} />
    </g>
  );
}

// Cành hoa nhỏ ở góc phong bì
function Sprig({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 120 70" aria-hidden="true">
      <path d="M2 68 C28 56 52 44 78 26 S108 8 118 4" stroke="#b8924a" strokeWidth="1.2" fill="none" />
      <path d="M40 50 C44 40 52 36 58 34" stroke="#b8924a" strokeWidth="1" fill="none" />
      {[
        [18, 60, -35], [34, 52, 30], [52, 42, -40], [64, 34, 25], [86, 20, -30], [98, 14, 30],
      ].map(([x, y, rot], i) => (
        <ellipse key={i} cx={x} cy={y} rx="7" ry="2.8" fill={i % 2 ? '#b9c4a4' : '#9fae8a'} transform={`rotate(${rot} ${x} ${y})`} />
      ))}
      <Blossom cx={58} cy={33} r={9} fill="#f4c6d2" center="#d9b25e" />
      <Blossom cx={78} cy={25} r={6.5} fill="#f9dbe3" center="#d9b25e" />
      <Blossom cx={110} cy={7} r={5} fill="#f4c6d2" center="#d9b25e" />
      <circle cx="44" cy="46" r="2.2" fill="#f4c6d2" />
      <circle cx="92" cy="16" r="1.8" fill="#e7cf95" />
    </svg>
  );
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
    }, 1500);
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
        <div className={`inner envelope-wrap${stage === 'opening' ? ' is-opening' : ''}`}>
          <p>Bạn có một tấm thiệp</p>
          <h1>{title}</h1>
          <span className="ornament" aria-hidden="true">
            <svg viewBox="0 0 40 40"><Blossom cx={20} cy={20} r={16} fill="#e7cf95" center="#fff3d6" /></svg>
          </span>
          <button
            className={`envelope${stage === 'opening' ? ' opening' : ''}`}
            onClick={open}
            aria-label="Mở thiệp"
          >
            <span className="back" />
            <span className="letter">
              <svg viewBox="0 0 120 40" aria-hidden="true">
                <path d="M4 20 H44 M76 20 H116" stroke="#b8924a" strokeWidth="1" />
                <Blossom cx={60} cy={20} r={12} fill="#f4c6d2" center="#d9b25e" />
              </svg>
            </span>
            <span className="front-w"><span className="front" /></span>
            <span className="trim" />
            <Sprig className="sprig l" />
            <Sprig className="sprig r" />
            <span className="flap-w"><span className="flap" /></span>
            <span className="seal">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <Blossom cx={20} cy={20} r={16} fill="rgba(110, 78, 25, .45)" center="rgba(255, 240, 200, .7)" />
              </svg>
            </span>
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
