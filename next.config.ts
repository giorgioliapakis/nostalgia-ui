import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // CLAUDE.md is maintained by hand; stop `next dev` generating an AGENTS.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return [
      // The old /preview/* pages were replaced by the /components docs.
      { source: "/preview", destination: "/components", permanent: true },
      {
        source: "/preview/:slug",
        destination: "/components/:slug",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
