import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  experimental: {
    // Roadmap tasks own the upgrades and the CI audit reports advisories, so Next.js must not
    // print upgrade reminders or add instructions for agents to AGENTS.md.
    agentUpgrade: false,
  },
  async headers() {
    return [
      {
        source: "/sign-in",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
        ],
      },
    ];
  },
};
const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
