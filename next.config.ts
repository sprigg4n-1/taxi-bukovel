import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // The next-intl proxy redirects "/" with a 307, which search engines treat as
  // temporary and index "/" as a duplicate of "/ua". Make it permanent (308).
  async redirects() {
    return [{ source: "/", destination: "/ua", permanent: true }];
  },
};

export default withNextIntl(nextConfig);
