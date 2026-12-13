import type { Metadata } from 'next';
import { getCard } from '@/lib/thiep/cards';
import Reveal from './Reveal';
import '../thiep.css';

// Trang khách mở khi quét mã QR trên thiệp: /thiep/<ma-thiep>
export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const card = await getCard(params.slug);
  if (!card) return { title: 'Không tìm thấy thiệp — 1998 Flower', robots: { index: false } };
  const description = card.message || 'Bạn nhận được một tấm thiệp từ 1998 Flower. Chạm để mở nhé!';
  return {
    title: `${card.title} — 1998 Flower`,
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: null },
    openGraph: { title: card.title, description, images: [card.imageUrl], type: 'website' },
    twitter: { card: 'summary_large_image', title: card.title, description, images: [card.imageUrl] },
  };
}

export default async function ThiepPage({ params }: Props) {
  const card = await getCard(params.slug);

  if (!card) {
    return (
      <main className="tq notfound">
        <div>
          <h1>Ôi, không thấy thiệp</h1>
          <p>Mã QR này không còn hoạt động hoặc thiệp đã bị xoá.</p>
          <p style={{ marginTop: 16 }}>
            <a href="/" style={{ textDecoration: 'underline' }}>Ghé 1998 Flower</a>
          </p>
        </div>
      </main>
    );
  }

  return <Reveal title={card.title} message={card.message} imageUrl={card.imageUrl} />;
}
