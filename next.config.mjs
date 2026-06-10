/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "i.ibb.co.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "firebasestorage.googleapis.com" },
      { protocol: "https", hostname: "img.freepik.com" },
    ],
  },
  async rewrites() {
    // Backend origin is configurable per environment.
    const apiHost = process.env.BACKEND_URL || "http://localhost:5000";
    return [
      {
        source: "/api/:path*",
        destination: `${apiHost}/api/:path*`,
      },
      {
        source: "/courts/:path*",
        destination: `${apiHost}/api/courts/:path*`,
      },
      {
        source: "/bookings/:path*",
        destination: `${apiHost}/api/bookings/:path*`,
      },
      {
        source: "/coupons/:path*",
        destination: `${apiHost}/api/coupons/:path*`,
      },
      {
        source: "/announcements/:path*",
        destination: `${apiHost}/api/announcements/:path*`,
      },
      {
        source: "/users/:path*",
        destination: `${apiHost}/api/users/:path*`,
      },
      {
        source: "/jwt",
        destination: `${apiHost}/api/jwt`,
      },
      {
        source: "/logout",
        destination: `${apiHost}/api/logout`,
      },
      {
        source: "/admin-stats",
        destination: `${apiHost}/api/admin-stats`,
      },
      {
        source: "/apply-coupon",
        destination: `${apiHost}/api/apply-coupon`,
      },
      {
        source: "/recent-event-announcements",
        destination: `${apiHost}/api/recent-event-announcements`,
      },
      {
        source: "/active-coupon",
        destination: `${apiHost}/api/active-coupon`,
      },
      {
        source: "/public-announcements",
        destination: `${apiHost}/api/public-announcements`,
      },
      {
        source: "/payments",
        destination: `${apiHost}/api/payments`,
      },
      {
        source: "/upadte-announcements",
        destination: `${apiHost}/api/upadte-announcements`,
      },
      {
        source: "/create-payment-intent",
        destination: `${apiHost}/api/create-payment-intent`,
      },
    ];
  },
};

export default nextConfig;
