import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

// GITHUB_PAGES is set only by the Pages workflow. Local dev stays a server build.
const isGitHubPages = process.env.GITHUB_PAGES === "true";

// configure-pages base_path, for example /OpenRealmDocs. Empty on a custom domain.
function githubPagesBasePath() {
  const raw = (process.env.PAGES_BASE_PATH ?? "").trim().replace(/\/$/, "");
  if (raw === "" || raw === "/") return "";
  return raw.startsWith("/") ? raw : `/${raw}`;
}

const basePath = isGitHubPages ? githubPagesBasePath() : "";

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(isGitHubPages
    ? {
        output: "export",
        ...(basePath
          ? {
              basePath,
              assetPrefix: basePath,
            }
          : {}),
        images: {
          unoptimized: true,
        },
        trailingSlash: true,
      }
    : {}),
  ...(!isGitHubPages
    ? {
        async rewrites() {
          return [
            {
              source: "/docs/:path*.md",
              destination: "/llms.mdx/docs/:path*.md",
            },
            {
              source: "/docs/:path*.txt",
              destination: "/llms.mdx/docs/:path*.txt",
            },
          ];
        },
      }
    : {}),
};

export default withMDX(config);
