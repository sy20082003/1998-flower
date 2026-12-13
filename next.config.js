/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  async headers() {
    return [
      {
        // Sổ đơn hàng là trang nội bộ: không cho Google lập chỉ mục / lưu bản sao
        source: '/donhang/:path*',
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
