// Tạo mã VietQR chuyển khoản (chuẩn EMVCo/NAPAS) ngay trên server, không qua bên thứ ba.
// Tài khoản nhận tiền đặt ở Vercel > Settings > Environment Variables (không ghi vào code):
//   BANK_CODE     mã ngân hàng, ví dụ VCB, MB, TCB, ACB (danh sách bên dưới)
//   BANK_ACCOUNT  số tài khoản
//   BANK_HOLDER   tên chủ tài khoản, ví dụ NGUYEN VAN A
// Thiếu hoặc sai một trong ba thì website không hiện QR, shop gửi thông tin chuyển khoản qua điện thoại như cũ.
import QRCode from 'qrcode';

// Mã BIN theo https://api.vietqr.io/v2/banks
const BANKS: Record<string, [bin: string, name: string]> = {
  VCB: ['970436', 'Vietcombank'],
  ICB: ['970415', 'VietinBank'],
  BIDV: ['970418', 'BIDV'],
  VBA: ['970405', 'Agribank'],
  TCB: ['970407', 'Techcombank'],
  MB: ['970422', 'MB Bank'],
  ACB: ['970416', 'ACB'],
  VPB: ['970432', 'VPBank'],
  TPB: ['970423', 'TPBank'],
  STB: ['970403', 'Sacombank'],
  HDB: ['970437', 'HDBank'],
  OCB: ['970448', 'OCB'],
  VIB: ['970441', 'VIB'],
  SHB: ['970443', 'SHB'],
  MSB: ['970426', 'MSB'],
  EIB: ['970431', 'Eximbank'],
  SCB: ['970429', 'SCB'],
  SEAB: ['970440', 'SeABank'],
  LPB: ['970449', 'LPBank'],
  NAB: ['970428', 'Nam A Bank'],
  BAB: ['970409', 'Bac A Bank'],
  ABB: ['970425', 'ABBANK'],
  VCCB: ['970454', 'BVBank'],
  NCB: ['970419', 'NCB'],
  PVCB: ['970412', 'PVcomBank'],
  KLB: ['970452', 'KienlongBank'],
  VAB: ['970427', 'VietABank'],
  VIETBANK: ['970433', 'VietBank'],
  PGB: ['970430', 'PGBank'],
  SGICB: ['970400', 'SaigonBank'],
  BVB: ['970438', 'BaoViet Bank'],
  SHBVN: ['970424', 'Shinhan Bank'],
  CAKE: ['546034', 'Cake'],
  TIMO: ['963388', 'Timo'],
};

export type BankInfo = { bin: string; bankName: string; account: string; holder: string };

export function getBank(): BankInfo | null {
  const bank = BANKS[(process.env.BANK_CODE || '').trim().toUpperCase()];
  const account = (process.env.BANK_ACCOUNT || '').replace(/[\s.-]/g, '');
  const holder = (process.env.BANK_HOLDER || '').trim();
  if (!bank || !/^[A-Za-z0-9]{4,19}$/.test(account) || !holder) return null;
  return { bin: bank[0], bankName: bank[1], account, holder };
}

const tlv = (id: string, value: string) => id + String(value.length).padStart(2, '0') + value;

export function crc16(s: string) {
  let crc = 0xffff;
  for (let i = 0; i < s.length; i++) {
    crc ^= s.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/** Nội dung chuyển khoản: bỏ dấu gạch vì nhiều ngân hàng tự xoá ký tự đặc biệt. DH261228-K7QF -> DH261228K7QF */
export const transferMemo = (orderId: string) => orderId.replace(/[^A-Za-z0-9]/g, '');

export function vietQrPayload(bank: Pick<BankInfo, 'bin' | 'account'>, amount: number, memo: string) {
  const receiver = tlv('00', bank.bin) + tlv('01', bank.account);
  const body =
    tlv('00', '01') +
    tlv('01', '12') +
    tlv('38', tlv('00', 'A000000727') + tlv('01', receiver) + tlv('02', 'QRIBFTTA')) +
    tlv('53', '704') +
    tlv('54', String(amount)) +
    tlv('58', 'VN') +
    tlv('62', tlv('08', memo)) +
    '6304';
  return body + crc16(body);
}

export const vietQrImage = (bank: BankInfo, amount: number, memo: string) =>
  QRCode.toDataURL(vietQrPayload(bank, amount, memo), { width: 600, margin: 3, errorCorrectionLevel: 'H' });
