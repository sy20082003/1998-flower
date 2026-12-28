import type { Metadata } from 'next';
import { isAdmin } from '@/lib/thiep/auth';
import { listCards } from '@/lib/thiep/cards';
import Login from './Login';
import Dashboard from './Dashboard';
import '../quan-ly-don/orders.css';
import './cards.css';

// Trang nội bộ: tải ảnh thiệp, lấy mã QR. Mật khẩu = biến THIEP_ADMIN_PASSWORD.
export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const metadata: Metadata = {
  title: 'Quản lý thiệp QR — 1998 Flower',
  robots: { index: false, follow: false },
};

export default async function QuanLyThiepPage() {
  if (!isAdmin()) return <Login />;
  const cards = await listCards();
  return <Dashboard initial={cards} />;
}
