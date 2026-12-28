// Gửi tin báo cho shop qua Telegram.
// Trên Vercel cần: TELEGRAM_BOT_TOKEN (từ @BotFather) và TELEGRAM_CHAT_ID (từ @userinfobot).
const API = process.env.TELEGRAM_API_URL || 'https://api.telegram.org';

/** Trả về '' nếu gửi được, ngược lại là lý do bằng tiếng Việt (không bao giờ chứa token). */
export async function sendTelegram(text: string): Promise<string> {
  // Bỏ dấu cách, dấu nháy và chữ "bot" lỡ dán thừa
  const token = (process.env.TELEGRAM_BOT_TOKEN || '').replace(/[\s"']/g, '').replace(/^bot/i, '');
  const chat = (process.env.TELEGRAM_CHAT_ID || '').replace(/[\s"']/g, '');
  if (!token) return 'Web chưa thấy biến TELEGRAM_BOT_TOKEN. Kiểm tra tên biến, môi trường Production, rồi Redeploy.';
  if (!chat) return 'Web chưa thấy biến TELEGRAM_CHAT_ID. Kiểm tra tên biến, môi trường Production, rồi Redeploy.';
  if (!/^\d+:[\w-]{20,}$/.test(token)) {
    return 'TELEGRAM_BOT_TOKEN không đúng dạng số:chữ. Lấy lại ở @BotFather, dán vào Vercel rồi Redeploy.';
  }
  try {
    const res = await fetch(`${API}/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return '';
    const data = (await res.json().catch(() => null)) as { description?: string } | null;
    const why = data?.description || `mã lỗi ${res.status}`;
    if (res.status === 401 || res.status === 404) return 'Token sai hoặc đã bị đổi. Lấy lại ở @BotFather, dán vào Vercel rồi Redeploy.';
    if (/chat not found|initiate conversation/i.test(why)) return 'Bot chưa nhắn cho bạn được. Mở đúng con bot của shop trong Telegram, bấm Start rồi thử lại. Nếu vẫn lỗi thì TELEGRAM_CHAT_ID sai.';
    if (/blocked/i.test(why)) return 'Bạn đang chặn bot này. Mở bot trong Telegram, bỏ chặn rồi thử lại.';
    return `Telegram từ chối: ${why}`;
  } catch {
    return 'Không kết nối được Telegram, thử lại sau ít phút.';
  }
}
