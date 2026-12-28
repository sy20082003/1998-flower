import type { WebOrder } from '@/lib/orders';

// Một đơn trong sổ (Firestore, collection "orders"). Tên trường giữ nguyên như Sổ đơn hoa cũ để đọc được đơn cũ.
export type Nguon = 'facebook' | 'zalo' | 'ngoai' | 'web';
export type LedgerBody = {
  nguoiDat: string;
  sdtDat?: string;
  gioDat: string; // giờ Việt Nam, dạng 2026-12-28T09:00
  nguon: Nguon;
  loaiHoa: string;
  gia: number;
  coc: number;
  giao: string;
  nguoiNhan: string;
  sdt: string; // SĐT người nhận
  diaChi: string;
  inChu: string;
  ghiChu?: string;
  hinh?: string;
  daXong: boolean;
  daIn: boolean;
  daGiao: boolean;
  daThanhToan: boolean;
  taoLuc?: string;
  taoBoi?: string;
  suaLuc?: string;
  suaBoi?: string;
};
export type LedgerOrder = LedgerBody & { id: string };
export type Shop = { ten: string; sdt: string; mxh: string; diaChi: string; camOn: string };

export const SRC: Record<string, string> = { facebook: 'Facebook', zalo: 'Zalo', ngoai: 'Khách ngoài', web: 'Web' };
export const SHOP_DEF: Shop = {
  ten: '1998 Flower',
  sdt: '',
  mxh: 'shophoa1998flower.com',
  diaChi: '272 Nguyễn Sơn, Tân Phú, TP.HCM',
  camOn: 'Cảm ơn quý khách đã tin chọn hoa của shop!',
};

export const pad = (n: number | string) => String(n).padStart(2, '0');
export const toLocal = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
export const money = (n: unknown) => (Number(n) || 0).toLocaleString('vi-VN') + 'đ';
export const parseMoney = (s: string) => Number(s.replace(/\D/g, '')) || 0;
export const dayKey = (s?: string) => (s || '').slice(0, 10);
export const fmtTime = (s?: string) => (s && s.length >= 16 ? s.slice(11, 16) : '--:--');
export const fmtDate = (s?: string) => (s ? s.slice(0, 10).split('-').reverse().join('/') : '');
/** Tiền còn phải thu */
export const owed = (o: Pick<LedgerBody, 'gia' | 'coc' | 'daThanhToan'>) =>
  o.daThanhToan ? 0 : Math.max((Number(o.gia) || 0) - (Number(o.coc) || 0), 0);

// Đổi một mốc thời gian sang giờ Việt Nam, không phụ thuộc múi giờ của máy
const vnTime = (ms: number) => new Date(ms + 7 * 3600 * 1000).toISOString().slice(0, 16);

/** Đơn khách đặt trên web -> đơn trong sổ */
export function fromWeb(w: WebOrder): LedgerBody {
  const m = /(\d{2})\/(\d{2})\/(\d{4}) lúc (\d{2}:\d{2})/.exec(w.deliveryTime);
  const placed = Date.parse(w.createdAt);
  return {
    nguoiDat: w.customerName,
    sdtDat: w.customerPhone,
    gioDat: vnTime(placed),
    nguon: 'web',
    loaiHoa: w.quantity > 1 ? `${w.product.name} (${w.quantity} bó)` : w.product.name,
    gia: w.total,
    coc: 0,
    giao: m ? `${m[3]}-${m[2]}-${m[1]}T${m[4]}` : vnTime(placed + 3600 * 1000),
    nguoiNhan: w.receiverName || w.customerName,
    sdt: w.receiverPhone || w.customerPhone,
    diaChi: w.address,
    inChu: w.cardMessage,
    ghiChu: w.note,
    hinh: w.product.image,
    daXong: false,
    daIn: false,
    daGiao: false,
    daThanhToan: !!w.paid,
  };
}
