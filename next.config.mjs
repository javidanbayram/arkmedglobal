const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ?? (isStaticExport ? "/arkmedglobal" : "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isStaticExport ? { output: "export" } : {}),
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
