import { allProducts } from '@/data/products';
import { SITE, abs, priceNumber } from '@/lib/site';

// Nguồn cấp sản phẩm cho Google Merchant Center: https://www.shophoa1998flower.com/merchant-feed.xml
// Giá, giá giảm, link và tình trạng luôn lấy từ chính dữ liệu website nên không bao giờ lệch với trang sản phẩm.
export const dynamic = 'force-static';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Bỏ emoji khỏi tên (Google không thích ký tự trang trí trong tiêu đề)
const cleanTitle = (s: string) => s.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();

export function GET() {
  const items = Object.values(allProducts)
    .filter((p) => p.image && priceNumber(p.price) > 0)
    .map((p) => {
      const sale = priceNumber(p.price);
      const list = p.old ? priceNumber(p.old) : 0;
      const title = cleanTitle(p.name);
      const desc = p.description || `${title} - hoa tươi thiết kế trong ngày tại ${SITE.fullName}. Miễn phí giao hoa TP.HCM, giao trong 60 phút.`;
      const priceTags =
        list > sale
          ? `<g:price>${list} VND</g:price><g:sale_price>${sale} VND</g:sale_price>`
          : `<g:price>${sale} VND</g:price>`;
      return `<item>
<g:id>${esc(p.slug)}</g:id>
<g:title>${esc(title)}</g:title>
<g:description>${esc(desc)}</g:description>
<g:link>${esc(abs(`/san-pham/${p.slug}`))}</g:link>
<g:image_link>${esc(abs(p.image))}</g:image_link>
<g:availability>in_stock</g:availability>
<g:condition>new</g:condition>
${priceTags}
<g:brand>${esc(SITE.name)}</g:brand>
<g:identifier_exists>no</g:identifier_exists>
<g:google_product_category>2899</g:google_product_category>
<g:shipping><g:country>VN</g:country><g:price>0 VND</g:price></g:shipping>
</item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>${esc(SITE.fullName)}</title>
<link>${abs('/')}</link>
<description>Sản phẩm hoa tươi ${esc(SITE.name)}</description>
${items}
</channel>
</rss>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
