import crypto from 'crypto';
import { cookies } from 'next/headers';

// Mật khẩu trang /quan-ly-thiep: biến môi trường THIEP_ADMIN_PASSWORD trên Vercel
export const COOKIE = 'thiep_admin';

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

export function adminToken() {
  const pw = process.env.THIEP_ADMIN_PASSWORD;
  if (!pw) throw new Error('Chưa đặt biến THIEP_ADMIN_PASSWORD');
  return crypto.createHmac('sha256', pw).update('thiep-qr-admin-v1').digest('hex');
}

export function checkPassword(input: string) {
  const pw = process.env.THIEP_ADMIN_PASSWORD || '';
  return pw.length > 0 && safeEqual(input, pw);
}

export function isAdmin() {
  const value = cookies().get(COOKIE)?.value;
  if (!value || !process.env.THIEP_ADMIN_PASSWORD) return false;
  return safeEqual(value, adminToken());
}
