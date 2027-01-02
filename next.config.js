/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async redirects() {
    // Sổ đơn hoa cũ đã gộp vào trang Quản lý đơn
    return [
      ...['/donhang', '/donhang/:path*'].map((source) => ({ source, destination: '/quan-ly-don', permanent: false })),
      // Sản phẩm đã xóa: chuyển khách và Google về danh mục
      { source: '/san-pham/rong-bay-phuong-mua', destination: '/danh-muc/gio-hoa', permanent: true },
      // Danh mục Hoa Cưới Cầm Tay đã bỏ
      { source: '/danh-muc/hoa-cuoi-cam-tay', destination: '/danh-muc/chu-de', permanent: false },
    ];
  },
  async headers() {
    return [
      {
        // Quản lý đơn là trang nội bộ: không cho Google lập chỉ mục / lưu bản sao
        source: '/quan-ly-don',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }],
      },
      {
        // Thiệp QR là thiệp riêng của khách, trang quản lý thiệp là nội bộ
        source: '/:path(thiep|quan-ly-thiep)/:rest*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }],
      },
    ];
  },
};

module.exports = nextConfig;
