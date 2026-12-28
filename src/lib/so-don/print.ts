// In hoá đơn (A5) và bill giao hoa (A6). Nội dung in nằm trong #printArea, chỉ hiện khi in.
import { esc } from './bill';
import { fmtDate, fmtTime, money, owed, pad, type LedgerOrder, type Shop } from './types';

const CS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
function doc3(n: number, full: boolean) {
  const tr = Math.floor(n / 100), c = Math.floor((n % 100) / 10), d = n % 10, w: string[] = [];
  if (full || tr > 0) w.push(CS[tr] + ' trăm');
  if (c > 1) {
    w.push(CS[c] + ' mươi');
    if (d === 1) w.push('mốt'); else if (d === 5) w.push('lăm'); else if (d > 0) w.push(CS[d]);
  } else if (c === 1) {
    w.push('mười');
    if (d === 5) w.push('lăm'); else if (d > 0) w.push(CS[d]);
  } else if (d > 0) {
    if (full || tr > 0) w.push('lẻ');
    w.push(CS[d]);
  }
  return w.join(' ');
}
/** 456000 -> "Bốn trăm năm mươi sáu nghìn đồng" */
export function docSo(value: number) {
  let x = Math.round(Number(value) || 0);
  if (x === 0) return 'Không đồng';
  const U = ['', 'nghìn', 'triệu', 'tỷ'], g: number[] = [];
  while (x > 0) { g.push(x % 1000); x = Math.floor(x / 1000); }
  const w: string[] = [];
  for (let i = g.length - 1; i >= 0; i--) {
    if (g[i]) w.push(doc3(g[i], w.length > 0) + (U[i] ? ' ' + U[i] : ''));
  }
  const s = w.join(' ') + ' đồng';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export const invoiceNo = (o: LedgerOrder) =>
  `HĐ${(o.gioDat || o.giao || '').slice(2, 10).replace(/-/g, '')}-${o.id.slice(-4).toUpperCase()}`;

function invoiceHtml(o: LedgerOrder, sh: Shop) {
  const gia = Number(o.gia) || 0, coc = Number(o.coc) || 0, conLai = owed(o), now = new Date();
  const contact = [sh.sdt && `ĐT: ${esc(sh.sdt)}`, sh.mxh && esc(sh.mxh)].filter(Boolean).join(' · ');
  return `<div class="inv">
  <div class="inv-head">
    <div class="inv-shop"><img class="inv-logo" src="/so-don/logo-hoadon.png" alt="${esc(sh.ten)}">${sh.diaChi ? `<div>${esc(sh.diaChi)}</div>` : ''}${contact ? `<div>${contact}</div>` : ''}</div>
    <div class="inv-no">Số<strong>${esc(invoiceNo(o))}</strong>Ngày in: ${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}</div>
  </div>
  <h2>HÓA ĐƠN BÁN HÀNG</h2>
  <div class="inv-info">
    <span>Khách đặt:</span><div><strong>${esc(o.nguoiDat)}</strong>${o.sdtDat ? ` · ${esc(o.sdtDat)}` : ''}${o.gioDat ? ` · đặt lúc ${fmtTime(o.gioDat)} ${fmtDate(o.gioDat)}` : ''}</div>
    <span>Người nhận:</span><div><strong>${esc(o.nguoiNhan || '—')}</strong>${o.sdt ? ` · ${esc(o.sdt)}` : ''}</div>
    <span>Giao tới:</span><div>${esc(o.diaChi || '—')}</div>
    <span>Thời gian giao:</span><div><strong>${o.giao ? `${fmtTime(o.giao)} · ${fmtDate(o.giao)}` : '—'}</strong></div>
  </div>
  <table>
    <thead><tr><th class="c" style="width:9mm">STT</th><th>Sản phẩm</th><th class="c" style="width:10mm">SL</th><th class="r" style="width:26mm">Thành tiền</th></tr></thead>
    <tbody><tr><td class="c">1</td><td>${esc(o.loaiHoa)}</td><td class="c">1</td><td class="r">${money(gia)}</td></tr></tbody>
  </table>
  <div class="inv-sum">
    <div><span>Tổng tiền hàng</span><span class="r">${money(gia)}</span></div>
    ${coc > 0 ? `<div><span>Đã cọc</span><span class="r">− ${money(coc)}</span></div>` : ''}
    ${o.daThanhToan && coc < gia ? `<div><span>Đã thanh toán</span><span class="r">− ${money(gia - coc)}</span></div>` : ''}
    <div class="big"><span>Còn phải thu</span><span class="r">${money(conLai)}</span></div>
  </div>
  <div class="inv-words">Bằng chữ (còn phải thu): ${docSo(conLai)}${o.daThanhToan ? '<span class="inv-stamp">ĐÃ THANH TOÁN</span>' : ''}</div>
  ${o.inChu ? `<div class="inv-card"><b>Nội dung thiệp</b>${esc(o.inChu).replace(/\n/g, '<br>')}</div>` : ''}
  <div class="inv-sign"><div>Khách hàng<i>(Ký, ghi rõ họ tên)</i></div><div>Người bán<i>(Ký, ghi rõ họ tên)</i></div></div>
  ${sh.camOn ? `<div class="inv-foot">${esc(sh.camOn)}</div>` : ''}
</div>`;
}

/** page: luật cỡ giấy. Kiểu ẩn/hiện chỉ gắn trong lúc in nên không ảnh hưởng trang khác của web. */
async function printHtml(html: string, page: string, title: string) {
  document.getElementById('printArea')?.remove();
  document.getElementById('printStyle')?.remove();
  const style = document.createElement('style');
  style.id = 'printStyle';
  style.textContent = `@page{${page}}
#printArea{display:none}
@media print{html,body{background:#fff!important}body>*:not(#printArea){display:none!important}#printArea{display:block!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
  const area = document.createElement('div');
  area.id = 'printArea';
  area.innerHTML = html;
  document.head.appendChild(style);
  document.body.appendChild(area);
  // Đợi logo tải xong (tối đa 2 giây) để không in ra khung trống; logo lỗi thì in tên shop
  await Promise.all([...area.querySelectorAll('img')].map((img) => img.complete ? null : new Promise((r) => {
    img.onload = img.onerror = r;
    setTimeout(r, 2000);
  })));
  await document.fonts?.ready;
  const old = document.title;
  document.title = title; // tên file khi lưu PDF
  window.addEventListener('afterprint', () => { document.title = old; }, { once: true });
  window.print();
}

export const printInvoice = (o: LedgerOrder, shop: Shop) =>
  printHtml(invoiceHtml(o, shop), 'size:A5 portrait;margin:8mm', `${invoiceNo(o)} - ${o.nguoiDat}`);
export const printBill = (html: string, dateKey: string) =>
  printHtml(html, 'size:105mm 148mm;margin:0', `Bill ngay ${dateKey}`);
