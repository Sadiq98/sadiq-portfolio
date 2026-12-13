/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  basePath: '/sadiq-portfolio',
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

// /** @type {import('next').NextConfig} */
// export default {
//   reactStrictMode: true,
//   poweredByHeader: false,
//   async headers() {
//     return [{ source: "/(.*)", headers: [
//       { key: "X-Content-Type-Options", value: "nosniff" },
//       { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
//     ] }];
//   },
// };
