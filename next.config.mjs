const isGitHubPages =
  process.env.GITHUB_PAGES === "true" || process.env.BASE_PATH === "true";

const basePath = isGitHubPages ? "/sadiq-portfolio" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;