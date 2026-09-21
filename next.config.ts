import type { NextConfig } from "next";

/**
 * Everything this site loads comes from its own origin: fonts are self-hosted by
 * next/font, images are local and served through next/image, and Convex is only
 * ever reached from the server. The one external origin set is link targets,
 * which a policy does not govern. So the whole policy is 'self'.
 *
 * `'unsafe-inline'` on scripts is unavoidable without a per-request nonce, and a
 * nonce would force every page out of static rendering. It is kept for styles too,
 * because the design sets inline `style` attributes throughout. The directives
 * that still do real work here are frame-ancestors, object-src, base-uri and
 * form-action — the ones that stop clickjacking, plugin embedding and form
 * hijacking regardless of what script-src allows.
 *
 * If a Convex query ever moves into a client component, connect-src needs that
 * deployment's https origin and its wss: counterpart or the page will break.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  // data: covers the blur placeholders next/image inlines.
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  // Belt and braces with frame-ancestors, for anything that predates CSP 2.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  /** Serves app/global-not-found.tsx for URLs that match no route. */
  experimental: { globalNotFound: true },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
