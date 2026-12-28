"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const MAX = 4;
const STEP = 2.5; // mức phóng khi bấm/chạm hai lần

// Xem ảnh toàn màn hình.
// Máy tính: bấm vào ảnh để phóng, lăn chuột để phóng/thu, kéo để xem chỗ khác.
// Điện thoại: chụm hai ngón hoặc chạm hai lần để phóng, kéo một ngón để di chuyển.
// Đóng: nút X, phím Esc, bấm ra ngoài ảnh, hoặc nút Quay lại của điện thoại.
export default function ImageZoom({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const view = useRef({ s: 1, x: 0, y: 0 });
  const [scale, setScale] = useState(1);

  const apply = useCallback((s: number, x: number, y: number, smooth = false) => {
    const el = img.current, box = stage.current;
    if (!el || !box) return;
    s = Math.min(MAX, Math.max(1, s));
    // Không cho kéo ảnh ra khỏi khung nhìn
    const mx = Math.max(0, (el.offsetWidth * s - box.clientWidth) / 2);
    const my = Math.max(0, (el.offsetHeight * s - box.clientHeight) / 2);
    x = Math.min(mx, Math.max(-mx, x));
    y = Math.min(my, Math.max(-my, y));
    view.current = { s, x, y };
    el.style.transition = smooth ? "transform .22s ease" : "none";
    el.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    setScale(s);
  }, []);

  /** Phóng tới mức s, giữ nguyên điểm (cx, cy) dưới con trỏ. Không truyền điểm thì phóng ở giữa. */
  const zoomTo = useCallback((s: number, cx?: number, cy?: number, smooth = true) => {
    const r = stage.current!.getBoundingClientRect(), v = view.current;
    s = Math.min(MAX, Math.max(1, s));
    const px = cx === undefined ? 0 : cx - r.left - r.width / 2;
    const py = cy === undefined ? 0 : cy - r.top - r.height / 2;
    const k = s / v.s;
    apply(s, px - (px - v.x) * k, py - (py - v.y) * k, smooth);
  }, [apply]);

  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const d = dialog.current!, box = stage.current!;
    if (!d.open) d.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Nút Quay lại của điện thoại đóng ảnh thay vì rời trang
    let popped = false;
    const url = window.location.href;
    window.history.pushState(window.history.state, "", url);
    const onPop = () => { popped = true; close.current(); };
    window.addEventListener("popstate", onPop);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomTo(view.current.s * Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY, false);
    };
    box.addEventListener("wheel", onWheel, { passive: false });

    const pts = new Map<number, { x: number; y: number }>();
    let start = { x: 0, y: 0, t: 0 };
    let moved = false;
    let lastTap = { x: 0, y: 0, t: 0 };

    const down = (e: PointerEvent) => {
      if (e.button) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      box.setPointerCapture(e.pointerId);
      if (pts.size === 1) { start = { x: e.clientX, y: e.clientY, t: e.timeStamp }; moved = false; } else moved = true;
    };
    const move = (e: PointerEvent) => {
      const p = pts.get(e.pointerId);
      if (!p) return;
      const n = { x: e.clientX, y: e.clientY }, v = view.current;
      if (pts.size === 2) {
        const q = [...pts.entries()].find(([id]) => id !== e.pointerId)![1];
        const before = Math.hypot(p.x - q.x, p.y - q.y) || 1, after = Math.hypot(n.x - q.x, n.y - q.y);
        zoomTo(v.s * (after / before), (n.x + q.x) / 2, (n.y + q.y) / 2, false);
        const w = view.current;
        apply(w.s, w.x + (n.x - p.x) / 2, w.y + (n.y - p.y) / 2);
      } else if (pts.size === 1) {
        if (Math.hypot(n.x - start.x, n.y - start.y) > 8) moved = true;
        if (moved && v.s > 1) apply(v.s, v.x + n.x - p.x, v.y + n.y - p.y);
      }
      pts.set(e.pointerId, n);
    };
    const up = (e: PointerEvent) => {
      if (!pts.delete(e.pointerId) || pts.size || moved || e.type === "pointercancel") return;
      const r = img.current!.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) return close.current();
      const toggle = () => zoomTo(view.current.s > 1.05 ? 1 : STEP, e.clientX, e.clientY);
      if (e.pointerType === "mouse") return toggle();
      if (e.timeStamp - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 40) {
        lastTap.t = 0;
        toggle();
      } else lastTap = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    };
    const resize = () => apply(1, 0, 0);
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("resize", resize);
      box.removeEventListener("wheel", onWheel);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
      document.body.style.overflow = overflow;
      if (!popped && window.location.href === url) window.history.back();
    };
  }, [apply, zoomTo]);

  return (
    <dialog ref={dialog} className="zoomBox" aria-label={`Ảnh lớn: ${alt}`} onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <div ref={stage} className={`zoomStage ${scale > 1.05 ? "in" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={img} src={src} alt={alt} draggable={false} />
      </div>
      <button type="button" className="zoomBtn zoomClose" onClick={onClose} aria-label="Đóng ảnh" autoFocus>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <div className="zoomTools">
        <button type="button" className="zoomBtn" onClick={() => zoomTo(view.current.s / 1.5)} disabled={scale <= 1.01} aria-label="Thu nhỏ">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
        </button>
        <button type="button" className="zoomBtn" onClick={() => zoomTo(view.current.s * 1.5)} disabled={scale >= MAX - 0.01} aria-label="Phóng to">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg>
        </button>
      </div>
    </dialog>
  );
}
