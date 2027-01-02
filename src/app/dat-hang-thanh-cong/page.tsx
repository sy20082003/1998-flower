import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TransferBox from "@/components/TransferBox";
import { getOrder } from "@/lib/orders";
import { SITE } from "@/lib/site";
import { getBank, transferMemo, vietQrImage } from "@/lib/vietqr";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";
export const metadata: Metadata = {
  title: "Đặt hàng thành công — 1998 Flower",
  robots: { index: false, follow: false },
};

type Props = { searchParams: Record<string, string | undefined> };

const vnd = (n: number) => n.toLocaleString("en-US") + "₫";

export default async function OrderSuccessPage({ searchParams }: Props) {
  const ma = String(searchParams.ma || "").slice(0, 20);
  // Số tiền trên QR luôn lấy từ đơn đã lưu, không lấy từ đường link (link có thể bị sửa)
  const order = await getOrder(ma).catch(() => null);
  const sp = order?.product.name ?? String(searchParams.sp || "").slice(0, 100);
  const sl = order?.quantity ?? (Number(searchParams.sl) || 1);
  const tong = order?.total ?? (Number(searchParams.tong) || 0);
  const transfer = (order?.payMethod ?? searchParams.tt) === "transfer";

  const bank = getBank();
  const canPay = order && transfer && !order.paid && order.status !== "cancel" && order.total > 0;
  const memo = transferMemo(ma);
  const qr = canPay && bank ? await vietQrImage(bank, order.total, memo).catch(() => "") : "";

  return (
    <>
      <Header />
      <main className="orderSuccess">
        <div className="orderSuccessIcon">🌸</div>
        <h1>Đặt hàng thành công!</h1>
        <p>Cảm ơn bạn đã đặt hoa tại {SITE.fullName}.</p>
        {ma && (
          <div className="orderSuccessBox">
            <div>Mã đơn: <b>{ma}</b></div>
            {sp && <div>Mẫu hoa: <b>{sp}</b> × {sl}</div>}
            {tong > 0 && <div>Tổng tiền: <b>{vnd(tong)}</b> (freeship trong bán kính 10km)</div>}
            <div>Thanh toán: <b>{transfer ? "Chuyển khoản" : "Tiền mặt khi nhận hoa (COD)"}</b></div>
            {order?.paid && <div>✅ Shop đã nhận được tiền</div>}
          </div>
        )}
        {qr && bank && (
          <TransferBox
            qr={qr}
            bankName={bank.bankName}
            account={bank.account}
            holder={bank.holder}
            amount={order!.total}
            memo={memo}
          />
        )}
        <p>
          Shop sẽ gọi cho bạn trong vài phút để xác nhận đơn
          {transfer && !qr && !order?.paid ? " và gửi thông tin chuyển khoản" : ""}.
        </p>
        <p>
          Cần gấp? Gọi <a href={`tel:${SITE.phone}`}><b>{SITE.phoneDisplay}</b></a> hoặc{" "}
          <a href={SITE.social.zalo} target="_blank" rel="noopener noreferrer"><b>nhắn Zalo</b></a>.
        </p>
        <Link href="/" className="productDetailCta" style={{ display: "inline-block", marginTop: 20 }}>
          Tiếp tục xem hoa
        </Link>
      </main>
      <Footer />
    </>
  );
}
