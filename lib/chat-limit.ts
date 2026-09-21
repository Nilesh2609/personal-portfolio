import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";
import { clientIp } from "@/lib/client-ip";

/** Per address, per minute. */
export const PER_IP = { limit: 8, windowMs: 60_000 };

/**
 * The actual spend ceiling. Every reply costs roughly 8k input tokens because
 * the whole knowledge base goes with it, so this is the number that decides the
 * worst-case bill for a day. Raise it deliberately, not by accident.
 */
export const PER_DAY = { limit: 400, windowMs: 24 * 60 * 60 * 1000 };

/**
 * Without a salt the keys would be guessable, and anyone could burn through
 * someone else's allowance for them. A missing salt is a misconfiguration, but
 * it must not take the endpoint down, so this falls back to a per-process
 * random one: counters fragment across instances, yet stay unguessable.
 */
const SALT =
  process.env.POSTCARD_ADMIN_SECRET ??
  (() => {
    console.warn("POSTCARD_ADMIN_SECRET is not set; chat limits will fragment");
    return randomBytes(32).toString("hex");
  })();

/** Never store an address: the counter only needs a stable, unguessable key. */
function keyFor(value: string): string {
  return createHash("sha256")
    .update(`chat:${value}:${SALT}`)
    .digest("hex")
    .slice(0, 32);
}

/**
 * The fallback for when Convex is unreachable or not yet deployed. It resets
 * whenever the instance does, which is exactly why it is not the primary — but
 * it is strictly better than letting the request through unmetered.
 */
const local = new Map<string, { count: number; resetAt: number }>();

function takeLocally(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();

  // Bounded: without this the map grows for every address ever seen.
  if (local.size > 5_000) {
    for (const [k, v] of local) if (v.resetAt <= now) local.delete(k);
  }

  const row = local.get(key);
  if (!row || row.resetAt <= now) {
    local.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (row.count >= limit) return false;
  row.count += 1;
  return true;
}

async function take(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number },
): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (url) {
    try {
      const convex = new ConvexHttpClient(url);
      const result = await convex.mutation(anyApi.chat.take, {
        key,
        limit,
        windowMs,
      });
      return result.allowed;
    } catch (error) {
      // Degrade to the in-memory count rather than take the endpoint down.
      console.error("chat rate limit unavailable, counting locally", error);
    }
  }
  return takeLocally(key, limit, windowMs);
}

export type LimitVerdict = "ok" | "ip" | "day";

/**
 * Call this only once a request is known to be well formed and about to reach a
 * provider. A malformed request costs nothing, so it must not spend the budget.
 *
 * The caller's own allowance is claimed first, so someone already being
 * throttled cannot go on draining the day's budget for everyone else.
 */
export async function claimChatSlot(request: Request): Promise<LimitVerdict> {
  if (!(await take(`ip:${keyFor(clientIp(request))}`, PER_IP))) return "ip";

  const today = new Date().toISOString().slice(0, 10);
  if (!(await take(`day:${today}`, PER_DAY))) return "day";

  return "ok";
}
