'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Thanh trên dùng chung cho các trang nội bộ. Thêm trang mới thì thêm một dòng vào đây.
const PAGES = [
  { href: '/quan-ly-don', name: 'Quản lý đơn', icon: 'M7 3h10a1 1 0 0 1 1 1v17l-3-2-3 2-3-2-3 2V4a1 1 0 0 1 1-1zM9 8h6M9 12h6' },
  { href: '/quan-ly-thiep', name: 'Thiệp QR', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2' },
];

export default function AdminTop() {
  const path = usePathname();
  return (
    <header className="od-top">
      <div className="od-wrap">
        <Link href="/" className="od-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logoweb.png" alt="1998 Flower, về trang chủ" />
        </Link>
        <nav className="od-nav" aria-label="Chuyển trang quản lý">
          {PAGES.map((p) => (
            <Link key={p.href} href={p.href} aria-current={path === p.href ? 'page' : undefined}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={p.icon} /></svg>
              {p.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
