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
    <main className="tq login">
      <form onSubmit={submit}>
        <h1>{title}</h1>
        <p>1998 Flower</p>
        <p>{hint}</p>
        <label className="lbl" htmlFor="pw">Mật khẩu</label>
        <input
          id="pw"
          className="field"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
        />
        {error && <p className="err">{error}</p>}
        <button className="btn primary" disabled={busy || !password}>
          {busy ? 'Đang vào…' : 'Đăng nhập'}
        </button>
      </form>
    </main>
  );
}
