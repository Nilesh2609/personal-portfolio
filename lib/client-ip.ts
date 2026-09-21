/**
 * Vercel sets both of these itself and a client cannot forge them. Plain
 * `x-forwarded-for` can be prepended to by the caller, so its first entry is
 * attacker-controlled — take the last, which the nearest trusted proxy added.
 *
 * Every rate limit on the site keys off this, so getting it wrong hands anyone
 * an unlimited number of identities.
 */
export function clientIp(request: Request): string {
  const trusted =
    request.headers.get("x-vercel-forwarded-for") ??
    request.headers.get("x-real-ip");
  if (trusted) return trusted.trim();

  const chain = request.headers.get("x-forwarded-for");
  if (chain) {
    const hops = chain
      .split(",")
      .map((hop) => hop.trim())
      .filter(Boolean);
    if (hops.length) return hops[hops.length - 1];
  }
  return "unknown";
}
