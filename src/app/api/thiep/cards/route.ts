import { NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { isAdmin } from '@/lib/thiep/auth';
import { cleanSlug, getCard, listCards, newSlug, saveCard, type Card } from '@/lib/thiep/cards';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

const MAX = 4_400_000; // giới hạn body của Vercel Function là 4.5MB

export async function GET() {
  if (!isAdmin()) return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
  return NextResponse.json(await listCards());
}

export async function POST(req: Request) {
  if (!isAdmin()) return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });

  const form = await req.formData();
  const file = form.get('image');
  if (!(file instanceof File) || !file.type.startsWith('image/')) {
    return NextResponse.json({ error: 'Chưa chọn ảnh thiệp' }, { status: 400 });
  }
  if (file.size > MAX) {
    return NextResponse.json({ error: 'Ảnh quá lớn (tối đa ~4MB)' }, { status: 400 });
  }

  const title = String(form.get('title') || '').trim().slice(0, 120) || 'Thiệp';
  const message = String(form.get('message') || '').trim().slice(0, 1000);

  let slug = cleanSlug(String(form.get('slug') || ''));
  if (slug) {
    if (await getCard(slug)) {
      return NextResponse.json({ error: `Đường dẫn "${slug}" đã có thiệp khác dùng` }, { status: 409 });
    }
  } else {
    slug = newSlug();
  }

  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
  const image = await put(`thiep/images/${slug}.${ext}`, file, {
    access: 'public',
    addRandomSuffix: true,
    contentType: file.type,
  });

  const card: Card = {
    slug,
    title,
    message,
    imageUrl: image.url,
    createdAt: new Date().toISOString(),
  };
  await saveCard(card);
  return NextResponse.json(card);
}
