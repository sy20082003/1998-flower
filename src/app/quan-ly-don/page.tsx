import type { Metadata } from 'next';
import { isAdmin } from '@/lib/thiep/auth';
import { listOrders } from '@/lib/orders';
import Login from '../quan-ly-thiep/Login';
import OrdersBoard from './OrdersBoard';
import '../thiep/thiep.css';
import './orders.css';
import './print.css';

// Trang nội bộ: xem đơn khách đặt trên website. Dùng chung mật khẩu với trang thiệp (THIEP_ADMIN_PASSWORD).
export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const metadata: Metadata = {
  title: 'Quản lý đơn — 1998 Flower',
  manifest: '/so-don/app.webmanifest',
  robots: { index: false, follow: false },
};

export default async function QuanLyDonPage() {
  if (!isAdmin()) return <Login title="Quản lý đơn" hint="Đăng nhập để xem và ghi đơn." />;
  const orders = await listOrders();
  return <OrdersBoard initial={orders} />;
}
