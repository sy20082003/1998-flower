'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login({ title = 'Thiệp QR', hint = 'Đăng nhập để tải thiệp và lấy mã QR.' }: { title?: string; hint?: string }) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const res = await fetch('/api/thiep/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    setBusy(false);
    if (res.ok) router.refresh();
    else setError((await res.json().catch(() => ({}))).error || 'Không đăng nhập được');
  }

  return (
    <main className="od od-gate">
      <form onSubmit={submit}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logoweb.png" alt="1998 Flower" />
        <h1>{title}</h1>
        <p>{hint}</p>
        <label>Mật khẩu
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus />
        </label>
        {error && <p className="od-note bad" role="alert">{error}</p>}
        <button className="od-btn main" disabled={busy || !password}>{busy ? 'Đang vào…' : 'Đăng nhập'}</button>
      </form>
    </main>
  );
}
