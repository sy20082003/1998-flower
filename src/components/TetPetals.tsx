"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { products } from "@/data/products";

// Trang hoa tang lễ (danh mục + từng sản phẩm tang lễ) KHÔNG hiện hoa Tết cho phù hợp.
const FUNERAL_SLUGS = new Set(products.funeral.map((p) => p.slug));
const hidePath = (path: string) =>
  path.startsWith("/danh-muc/hoa-tang-le") ||
  path.startsWith("/thiep/") || // trang thiệp QR có pháo giấy riêng
  path.startsWith("/dat-hang-thanh-cong") || // không để cánh hoa che mã QR thanh toán
  path.startsWith("/quan-ly-thiep") ||
  path.startsWith("/quan-ly-don") ||
  (path.startsWith("/san-pham/") && FUNERAL_SLUGS.has(path.slice("/san-pham/".length).replace(/\/$/, "")));

// Hiệu ứng Tết: hoa mai vàng, hoa đào hồng và cánh hoa bay nhẹ.
// - Muốn tắt hẳn: xoá <TetPetals /> trong src/app/layout.tsx.
// - Tự dừng sau ngày TET_UNTIL (rằm tháng Giêng Đinh Mùi là 20/02/2027).
// - Chỉ bắt đầu sau khi trang tải xong (không làm chậm điểm tốc độ), tự tắt nếu người dùng bật "giảm chuyển động",
//   tạm dừng khi chuyển tab, không chặn bấm chuột (pointer-events: none).
const TET_UNTIL = new Date("2027-02-21T00:00:00+07:00");

type Petal = {
  img: number; size: number; x: number; y: number; vy: number;
  sway: number; phase: number; rot: number; spin: number; flip: number; flipSpeed: number;
};

const SPRITE = 96; // cỡ hình vẽ sẵn, thu nhỏ khi bay nên luôn nét

// [cánh ngoài, cánh trong, viền, nhuỵ]
const MAI = ["#ffc91f", "#ffe680", "#e39a00", "#c2560c"];
const DAO = ["#f77fa3", "#ffd3df", "#dd5580", "#b3224f"];

/** Một cánh hoa, gốc ở (0,0), hướng lên trên */
function drawPetal(c: CanvasRenderingContext2D, len: number, wid: number, [outer, inner, line]: string[]) {
  const g = c.createLinearGradient(0, 0, 0, -len);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  c.beginPath();
  c.moveTo(0, 0);
  c.bezierCurveTo(-wid, -len * 0.3, -wid * 0.95, -len, 0, -len * 0.94);
  c.bezierCurveTo(wid * 0.95, -len, wid, -len * 0.3, 0, 0);
  c.fillStyle = g;
  c.fill();
  c.strokeStyle = line;
  c.lineWidth = 1.6;
  c.stroke();
}

/** Vẽ sẵn 4 hình: hoa mai, cánh mai, hoa đào, cánh đào */
function makeSprites() {
  return [MAI, DAO].flatMap((color) => [true, false].map((whole) => {
    const el = document.createElement("canvas");
    el.width = el.height = SPRITE;
    const c = el.getContext("2d")!;
    c.translate(SPRITE / 2, whole ? SPRITE / 2 : SPRITE * 0.86);
    if (!whole) {
      drawPetal(c, SPRITE * 0.72, SPRITE * 0.34, color);
      return el;
    }
    for (let i = 0; i < 5; i++) {
      drawPetal(c, SPRITE * 0.46, SPRITE * 0.25, color);
      c.rotate((Math.PI * 2) / 5);
    }
    // nhuỵ hoa
    c.strokeStyle = c.fillStyle = color[3];
    c.lineWidth = 1.5;
    for (let i = 0; i < 10; i++) {
      const r = SPRITE * (i % 2 ? 0.13 : 0.18);
      c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r); c.stroke();
      c.beginPath(); c.arc(0, -r, 2.4, 0, 6.2832); c.fill();
      c.rotate(Math.PI / 5);
    }
    c.beginPath(); c.arc(0, 0, 4.5, 0, 6.2832); c.fill();
    return el;
  }));
}

export default function TetPetals() {
  const ref = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname() || "";
  const hidden = hidePath(pathname);

  useEffect(() => {
    if (hidden) return;
    if (Date.now() > TET_UNTIL.getTime()) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprites = makeSprites();
    let w = 0, h = 0, raf = 0, last = 0, started = false;
    let petals: Petal[] = [];

    const make = (initial: boolean): Petal => {
      const whole = Math.random() < 0.4; // còn lại là cánh rời
      return {
        img: (Math.random() < 0.5 ? 0 : 2) + (whole ? 0 : 1),
        size: whole ? 18 + Math.random() * 12 : 11 + Math.random() * 7,
        x: Math.random() * w,
        y: initial ? Math.random() * h : -30,
        vy: 28 + Math.random() * 34, // px / giây
        sway: 16 + Math.random() * 30,
        phase: Math.random() * 6.28,
        rot: Math.random() * 6.28,
        spin: (Math.random() - 0.5) * 1.6,
        flip: Math.random() * 6.28,
        flipSpeed: whole ? 0.6 : 1.2 + Math.random() * 1.4, // cánh rời lật nhanh hơn
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const wide = window.innerWidth !== w;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Cuộn trên điện thoại làm đổi chiều cao khung nhìn: giữ nguyên hoa đang bay
      if (wide) petals = Array.from({ length: w < 640 ? 14 : w < 1100 ? 24 : 34 }, () => make(true));
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((t - (last || t)) / 1000, 0.05);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const p of petals) {
        p.y += p.vy * dt;
        p.phase += dt * 0.9;
        p.rot += p.spin * dt;
        p.flip += p.flipSpeed * dt;
        if (p.y > h + 30) Object.assign(p, make(false));
        ctx.save();
        ctx.translate(p.x + Math.sin(p.phase) * p.sway, p.y);
        ctx.rotate(p.rot);
        ctx.scale(0.45 + 0.55 * Math.abs(Math.cos(p.flip)), 1); // lật nghiêng như cánh hoa thật
        ctx.drawImage(sprites[p.img], -p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    };

    const start = () => {
      if (started) return;
      started = true;
      resize();
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => { cancelAnimationFrame(raf); started = false; };
    const onVis = () => (document.hidden ? stop() : start());

    // Chờ trang rảnh rồi mới chạy
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const timer = window.setTimeout(() => (idle ? idle(start, { timeout: 2000 }) : start()), 1500);

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.clearTimeout(timer);
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [hidden]);

  if (hidden) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 150 }}
    />
  );
}
