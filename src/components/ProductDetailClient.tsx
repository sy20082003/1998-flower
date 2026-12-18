"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/data/products";
import OrderModal from "./OrderModal";
import OrderForm from "./OrderForm";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [showModal, setShowModal] = useState(false);
  // Form đặt hàng thu gọn: chỉ xổ ra khi khách bấm "Đặt hàng ngay" (hoặc vào từ nút ĐẶT HÀNG ở thẻ sản phẩm: link có #dat-hang)
  const [orderOpen, setOrderOpen] = useState(false);
  const openOrder = () => setOrderOpen(true);

  useEffect(() => {
    if (window.location.hash === "#dat-hang") setOrderOpen(true);
  }, []);
  useEffect(() => {
    if (!orderOpen) return;
    const t = window.setTimeout(() => document.getElementById("dat-hang")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    return () => window.clearTimeout(t);
  }, [orderOpen]);

  return (
    <>
      <div className="productDetail">
        {/* Image */}
        <div>
          {product.disc && (
            <div
              className="discountBadge"
              style={{ position: "relative", display: "inline-block", marginBottom: 12 }}
            >
              Giảm {product.disc}
            </div>
          )}
          {/* Ảnh sản phẩm: tải ưu tiên vì là ảnh lớn đầu trang (giúp điểm tốc độ LCP) */}
          {product.image && (
            <div className="product-detail-image" style={{ textAlign: "center", marginBottom: "20px" }}>
              <Image
                src={product.image}
                alt={product.name}
                width={900}
                height={1200}
                priority
                sizes="(max-width: 640px) 100vw, 450px"
                style={{
                  width: "100%",
                  maxWidth: "450px", // Giới hạn chiều rộng tối đa để ảnh không bị quá to
                  height: "auto",
                  objectFit: "cover",
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
              />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="productDetailInfo">
          <div className="breadcrumb">
            <Link href="/">Trang chủ</Link> › <span>{product.name}</span>
          </div>

          <h1>{product.name}</h1>

          <div className="productDetailPrice">
            <span className="detailPriceCurrent">{product.price}</span>
            {product.old && <span className="detailPriceOld">{product.old}</span>}
          </div>

          <div className="detailStock">✅ Đặt online, giao trong 60 phút</div>

          <div className="detailBadges">
            <span className="detailBadge">🚚 Giao trong 60 phút</span>
            <span className="detailBadge">🌸 Hoa tươi trong ngày</span>
            <span className="detailBadge">🎀 Tặng kèm thiệp + banner + túi giấy</span>
          </div>

          <p>
            Mẫu hoa <strong>{product.name}</strong> được thiết kế tinh tế từ những bông hoa tươi
            nhập về trong ngày. Phù hợp làm quà tặng trong các dịp đặc biệt như sinh nhật, kỷ
            niệm, khai trương và nhiều dịp khác.
          </p>
          <p>
            ⚡ 1998 Flower cam kết giao hoa <strong>đúng giờ trong 60 phút. Chụp ảnh hoa
            gửi khách trước khi giao theo yêu cầu.</strong>
          </p>

          {/* Nút mua chính: kéo xuống form đặt hàng ngay trên trang (Google yêu cầu khách mua được trên web) */}
          <div className="detailCtas">
            <a href="#dat-hang" className="productDetailCta" onClick={(e) => { e.preventDefault(); openOrder(); }}>🛒 Đặt hàng ngay</a>
            <button type="button" className="detailZaloBtn" onClick={() => setShowModal(true)}>
              💬 Hoặc nhắn Zalo 0976 848 744
            </button>
          </div>
          <p style={{ fontSize: 12, color: "#aaa", marginTop: 8 }}>
            📌 Lưu ý: Do hoa tươi theo mùa và tình trạng nhập mỗi ngày,
            sản phẩm thực tế có thể <strong>giống mẫu khoảng 90%</strong>. Shop cam kết phối hoa <strong>đúng tone màu, kiểu dáng và tổng thể thiết kế như hình</strong>, đảm bảo thành phẩm đẹp và hài hòa nhất khi giao đến khách hàng. 💐
          </p>

          <div hidden={!orderOpen}>
            <OrderForm product={product} />
          </div>
        </div>
      </div>

      {showModal && (
        <OrderModal productName={product.name} slug={product.slug} price={product.price} image={product.image} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
