"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { products } from "@/data/products";

// Trang hoa tang lễ (danh mục + từng sản phẩm tang lễ) KHÔNG hiện tuyết cho phù hợp.
const FUNERAL_SLUGS = new Set(products.funeral.map((p) => p.slug));
const noSnowPath = (path: string) =>
  path.startsWith("/danh-muc/hoa-tang-le") ||
  path.startsWith("/thiep/") || // trang thiệp QR có pháo giấy riêng
  path.startsWith("/dat-hang-thanh-cong") || // không để tuyết che mã QR thanh toán
  path.startsWith("/quan-ly-thiep") ||
  path.startsWith("/quan-ly-don") ||
  (path.startsWith("/san-pham/") && FUNERAL_SLUGS.has(path.slice("/san-pham/".length).replace(/\/$/, "")));

// Hiệu ứng tuyết rơi nhẹ (Giáng sinh).
// - Muốn tắt hẳn: xoá <Snowfall /> trong src/app/layout.tsx.
// - Tự dừng sau ngày SNOW_UNTIL (không cần sửa code khi hết mùa).
// - Chỉ bắt đầu sau khi trang tải xong (không làm chậm điểm tốc độ), tự tắt nếu người dùng bật "giảm chuyển động",
//   tạm dừng khi chuyển tab, không chặn bấm chuột (pointer-events: none).
const SNOW_UNTIL = new Date("2027-01-05T00:00:00+07:00");

type Flake = { x: number; y: number; r: number; vy: number; ph: number; sw: number; a: number };

export default function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname() || "";
  const noSnow = noSnowPath(pathname);

  useEffect(() => {
    if (noSnow) return;
    if (Date.now() > SNOW_UNTIL.getTime()) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, raf = 0, last = 0, started = false;
    let flakes: Flake[] = [];

    const make = (initial: boolean): Flake => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -10,
      r: 1.6 + Math.random() * 2.8,
      vy: 25 + Math.random() * 45,        // px / giây
      ph: Math.random() * Math.PI * 2,
      sw: 8 + Math.random() * 18,         // biên độ lắc ngang
      a: 0.65 + Math.random() * 0.35,
    });

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const n = w < 640 ? 40 : w < 1100 ? 65 : 90;
      flakes = Array.from({ length: n }, () => make(true));
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((t - (last || t)) / 1000, 0.05);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.ph += dt * 1.2;
        const x = f.x + Math.sin(f.ph) * f.sw;
        if (f.y > h + 10) { Object.assign(f, make(false)); }
        // viền xanh nhạt để thấy được cả trên nền sáng, lõi trắng
        ctx.beginPath(); ctx.arc(x, f.y, f.r + 1.2, 0, 6.2832);
        ctx.fillStyle = `rgba(150,190,240,${0.42 * f.a})`; ctx.fill();
        ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.2832);
        ctx.fillStyle = `rgba(255,255,255,${f.a})`; ctx.fill();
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
  }, [noSnow]);

  if (noSnow) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 150 }}
    />
  );
}
