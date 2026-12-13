import crypto from 'crypto';
import { del, list, put } from '@vercel/blob';

export type Card = {
  slug: string;
  title: string;
  message: string;
  imageUrl: string;
  createdAt: string;
};

const PREFIX = 'thiep/cards/';
const SLUG_RE = /^[a-z0-9-]{1,60}$/;

export function newSlug() {
  return crypto.randomBytes(6).toString('base64url').toLowerCase().replace(/[^a-z0-9]/g, 'x');
}

/** "Chúc mừng sinh nhật Lan" -> "chuc-mung-sinh-nhat-lan" */
export function cleanSlug(input: string) {
  return input
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

async function findJson(slug: string) {
  const path = `${PREFIX}${slug}.json`;
  const { blobs } = await list({ prefix: path, limit: 5 });
  return blobs.find((b) => b.pathname === path);
}

async function readJson(url: string): Promise<Card | null> {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    return res.ok ? ((await res.json()) as Card) : null;
  } catch {
    return null;
  }
}

export async function getCard(slug: string) {
  if (!SLUG_RE.test(slug)) return null;
  const blob = await findJson(slug);
  return blob ? readJson(blob.url) : null;
}

export async function listCards() {
  const urls: string[] = [];
  let cursor: string | undefined;
  do {
    const res = await list({ prefix: PREFIX, cursor, limit: 1000 });
    urls.push(...res.blobs.map((b) => b.url));
    cursor = res.hasMore ? res.cursor : undefined;
  } while (cursor);

  const cards = await Promise.all(urls.map(readJson));
  return cards
    .filter((c): c is Card => !!c)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveCard(card: Card) {
  await put(`${PREFIX}${card.slug}.json`, JSON.stringify(card), {
    access: 'public',
    addRandomSuffix: false,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
  });
}

export async function deleteCard(slug: string) {
  const blob = await findJson(slug);
  if (!blob) return false;
  const card = await readJson(blob.url);
  await del(card ? [blob.url, card.imageUrl] : [blob.url]);
  return true;
}
