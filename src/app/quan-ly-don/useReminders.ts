'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { reminderEvents, reminderText, type RemindEvent } from '@/lib/so-don/bill';
import type { LedgerOrder } from '@/lib/so-don/types';

// Nhắc giờ giao: trước 30 phút và khi đúng giờ. Chỉ chạy khi trang đang mở. Có chuông, rung và thông báo của máy.
const SEEN = 'dh_nhac_v1';
const SOUND = 'dh_sound';
const RING_SEC = 15;

const load = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const save = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* bỏ qua */ } };

export function useReminders(orders: LedgerOrder[]) {
  const [events, setEvents] = useState<RemindEvent[]>([]);
  const [soundOn, setSoundOn] = useState(true);
  const [blocked, setBlocked] = useState(false); // trình duyệt chặn tiếng cho tới khi chạm vào trang
  const [askNotify, setAskNotify] = useState(false);
  const ctx = useRef<AudioContext | null>(null);
  const out = useRef<GainNode | null>(null);
  const hidden = useRef(new Set<string>());
  const sw = useRef<ServiceWorkerRegistration | null>(null);
  const sound = useRef(true);

  const stop = useCallback(() => {
    try { out.current?.disconnect(); } catch { /* đã dừng */ }
    out.current = null;
    navigator.vibrate?.(0);
  }, []);

  const ring = useCallback(async (sec: number, kind: 'pre' | 'now') => {
    try {
      ctx.current ??= new AudioContext();
      const c = ctx.current;
      if (c.state !== 'running') await Promise.race([c.resume(), new Promise((r) => setTimeout(r, 400))]);
      if ((c.state as string) !== 'running') return false;
      stop();
      const g = c.createGain();
      g.connect(c.destination);
      out.current = g;
      // trước 30 phút: 2 nốt; đúng giờ giao: 3 nốt cao hơn
      const notes = kind === 'now' ? [[1047, 0], [1319, 0.16], [1568, 0.32]] : [[880, 0], [1175, 0.2]];
      for (let t = 0; t <= sec - 0.4; t += 1.2) {
        for (const [f, dt] of notes) {
          const o = c.createOscillator(), v = c.createGain(), at = c.currentTime + 0.03 + t + dt;
          o.type = 'triangle';
          o.frequency.value = f;
          o.connect(v);
          v.connect(g);
          v.gain.setValueAtTime(0.0001, at);
          v.gain.exponentialRampToValueAtTime(0.5, at + 0.01);
          v.gain.exponentialRampToValueAtTime(0.0001, at + 0.13);
          o.start(at);
          o.stop(at + 0.16);
        }
      }
      return true;
    } catch {
      return false;
    }
  }, [stop]);

  useEffect(() => {
    const on = load(SOUND) !== 'off';
    sound.current = on;
    setSoundOn(on);
    setAskNotify('Notification' in window && Notification.permission === 'default');
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations()
        .then((l) => l.filter((r) => r.scope.endsWith('/donhang/')).forEach((r) => r.unregister())).catch(() => {});
      navigator.serviceWorker.register('/quan-ly-don-sw.js', { scope: '/quan-ly-don' })
        .then((r) => { sw.current = r; }).catch(() => {});
    }
    // Lần chạm đầu tiên vào trang mở khoá âm thanh
    const unlock = () => {
      try {
        ctx.current ??= new AudioContext();
        if (ctx.current.state !== 'running') ctx.current.resume().catch(() => {});
        setBlocked(false);
      } catch { /* máy không hỗ trợ */ }
    };
    document.addEventListener('pointerdown', unlock);
    document.addEventListener('keydown', unlock);
    return () => {
      document.removeEventListener('pointerdown', unlock);
      document.removeEventListener('keydown', unlock);
      stop();
    };
  }, [stop]);

  useEffect(() => {
    function check() {
      const now = Date.now();
      let seen: Record<string, number> = {};
      try { seen = JSON.parse(load(SEEN) || '{}'); } catch { /* dữ liệu hỏng thì bỏ */ }
      for (const k in seen) if (now - seen[k] > 3 * 864e5) delete seen[k];
      const evs = reminderEvents(orders, now);
      const fresh = evs.filter((e) => !seen[e.key]);
      fresh.forEach((e) => { seen[e.key] = now; });
      setEvents(evs.filter((e) => !hidden.current.has(e.key)));
      if (!fresh.length) return;
      save(SEEN, JSON.stringify(seen));
      if (sound.current) {
        ring(RING_SEC, fresh.some((e) => e.stage === 'now') ? 'now' : 'pre').then((ok) => { if (!ok) setBlocked(true); });
      }
      navigator.vibrate?.(Array.from({ length: 19 }, () => [500, 300]).flat());
      if ('Notification' in window && Notification.permission === 'granted') {
        fresh.forEach((e) => {
          const t = reminderText(e.o, now, e.stage);
          sw.current?.showNotification(t.title, { body: t.body, tag: e.key, icon: '/so-don/icon-192.png', requireInteraction: true }).catch(() => {});
        });
      }
    }
    check();
    const timer = setInterval(check, 20000);
    document.addEventListener('visibilitychange', check);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', check); };
  }, [orders, ring]);

  return {
    events, soundOn, blocked, askNotify,
    dismiss() { stop(); events.forEach((e) => hidden.current.add(e.key)); setEvents([]); },
    toggleSound() {
      const on = !sound.current;
      sound.current = on;
      setSoundOn(on);
      save(SOUND, on ? 'on' : 'off');
      if (on) ring(3, 'pre'); else stop();
    },
    async allowNotify() {
      try { await Notification.requestPermission(); } catch { /* bị chặn */ }
      setAskNotify(false);
    },
  };
}
