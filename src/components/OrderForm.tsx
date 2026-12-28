"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/data/products";

const num = (s: string) => Number(s.replace(/\D/g, "")) || 0;
const vnd = (n: number) => n.toLocaleString("en-US") + "₫";

// Form đặt hoa ngay trên trang sản phẩm: khách điền thông tin -> gửi đơn -> sang trang "Đặt hàng thành công".
export default function OrderForm({ product }: { product: Product }) {
  const router = useRouter();
  const unit = num(product.price);
  const [qty, setQty] = useState(1);
  const [when, setWhen] = useState<"now" | "later">("now");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [pay, setPay] = useState<"cod" | "transfer">("cod");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    if (when === "later" && (!date || !time)) {
      setError("Vui lòng chọn ngày và giờ giao hoa.");
      return;
    }
    const deliveryTime =
      when === "now"
        ? "Giao ngay (trong 60 phút)"
        : `${date.split("-").reverse().join("/")} lúc ${time}`;
    setBusy(true);
    try {
      const res = await fetch("/api/dat-hang", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: product.slug,
          quantity: qty,
          customerName: f.get("customerName"),
          customerPhone: f.get("customerPhone"),
          receiverName: f.get("receiverName"),
          receiverPhone: f.get("receiverPhone"),
          address: f.get("address"),
          cardMessage: f.get("cardMessage"),
          note: f.get("note"),
          website: f.get("website"),
          deliveryTime,
          payMethod: pay,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Chưa gửi được đơn, bạn thử lại nhé.");
      const q = new URLSearchParams({
        ma: data.id,
        sp: product.name,
        sl: String(qty),
        tong: String(data.total ?? unit * qty),
        tt: pay,
      });
      router.push(`/dat-hang-thanh-cong?${q.toString()}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Chưa gửi được đơn, bạn thử lại nhé.");
      setBusy(false);
    }
  }

  return (
    <form id="dat-hang" className="orderForm" onSubmit={submit}>
      <h2 className="orderFormTitle">🛒 Đặt hàng</h2>

      <div className="orderRow orderQtyRow">
        <span className="orderLabel">Số lượng</span>
        <div className="orderQty">
          <button type="button" aria-label="Giảm" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
          <span aria-live="polite">{qty}</span>
          <button type="button" aria-label="Tăng" onClick={() => setQty((q) => Math.min(20, q + 1))}>+</button>
        </div>
        <span className="orderTotal">Tạm tính: <b>{vnd(unit * qty)}</b></span>
      </div>

      <div className="orderGrid">
        <label className="orderField">
          <span>Tên người đặt *</span>
          <input name="customerName" required maxLength={80} autoComplete="name" />
        </label>
        <label className="orderField">
          <span>SĐT người đặt *</span>
          <input name="customerPhone" required type="tel" inputMode="tel" maxLength={20} autoComplete="tel" />
        </label>
        <label className="orderField">
          <span>Tên người nhận</span>
          <input name="receiverName" maxLength={80} placeholder="Bỏ trống nếu là bạn" />
        </label>
        <label className="orderField">
          <span>SĐT người nhận</span>
          <input name="receiverPhone" type="tel" inputMode="tel" maxLength={20} />
        </label>
      </div>

      <label className="orderField">
        <span>Địa chỉ giao hoa *</span>
        <input name="address" required minLength={6} maxLength={300} autoComplete="street-address" placeholder="Số nhà, đường, phường, quận" />
      </label>

      <div className="orderField">
        <span>Thời gian giao</span>
        <div className="orderChoices">
          <label className={when === "now" ? "on" : ""}>
            <input type="radio" name="when" checked={when === "now"} onChange={() => setWhen("now")} />
            Giao ngay (60 phút)
          </label>
          <label className={when === "later" ? "on" : ""}>
            <input type="radio" name="when" checked={when === "later"} onChange={() => setWhen("later")} />
            Hẹn ngày giờ
          </label>
        </div>
        {when === "later" && (
          <div className="orderGrid">
            <input type="date" aria-label="Ngày giao" value={date} onChange={(e) => setDate(e.target.value)} />
            <input type="time" aria-label="Giờ giao" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
        )}
      </div>

      <label className="orderField">
        <span>Lời nhắn trên thiệp</span>
        <textarea name="cardMessage" rows={2} maxLength={300} placeholder="Ví dụ: Chúc mừng sinh nhật em yêu!" />
      </label>
      <label className="orderField">
        <span>Ghi chú cho shop</span>
        <textarea name="note" rows={2} maxLength={300} placeholder="Đổi màu giấy gói, giao giờ hành chính…" />
      </label>

      <div className="orderField">
        <span>Thanh toán</span>
        <div className="orderChoices">
          <label className={pay === "cod" ? "on" : ""}>
            <input type="radio" name="pay" checked={pay === "cod"} onChange={() => setPay("cod")} />
            Tiền mặt khi nhận (COD)
          </label>
          <label className={pay === "transfer" ? "on" : ""}>
            <input type="radio" name="pay" checked={pay === "transfer"} onChange={() => setPay("transfer")} />
            Chuyển khoản QR
          </label>
        </div>
        <p className="orderPayHint">
          {pay === "cod"
            ? "Người nhận hoa trả tiền mặt cho shipper. Nếu bạn đặt tặng người khác, nên chọn chuyển khoản."
            : "Sau khi bấm đặt hàng, thông tin chuyển khoản sẽ được gửi cho bạn kèm mã đơn."}
        </p>
      </div>

      {/* Ô ẩn chống spam: người thật không thấy, không điền */}
      <input name="website" tabIndex={-1} autoComplete="off" className="orderHp" aria-hidden="true" />

      {error && <p className="orderError" role="alert">{error}</p>}

      <button type="submit" className="productDetailCta orderSubmit" disabled={busy}>
        {busy ? "Đang gửi đơn…" : `Đặt hàng · ${vnd(unit * qty)}`}
      </button>
      <p className="orderHint">Miễn phí giao hoa toàn TP.HCM. Shop sẽ gọi xác nhận đơn trong vài phút.</p>
    </form>
  );
}
