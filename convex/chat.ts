import { v } from "convex/values";
import { mutation } from "./_generated/server";

/**
 * Claims one slot against a named window, in the database rather than in a
 * serverless instance's memory. Returns false once the window is spent.
 *
 * This is a public mutation, but calling it directly only spends your own
 * allowance — it never grants one. Keys are salted hashes, so a caller cannot
 * work out anyone else's key and burn it for them.
 */
export const take = mutation({
  args: {
    key: v.string(),
    limit: v.number(),
    windowMs: v.number(),
  },
  handler: async (ctx, { key, limit, windowMs }) => {
    const now = Date.now();
    const row = await ctx.db
      .query("chatUsage")
      .withIndex("by_key", (q) => q.eq("key", key))
      .unique();

    // First call, or the previous window has run out: start a fresh one.
    if (!row || row.resetAt <= now) {
      const next = { key, count: 1, resetAt: now + windowMs };
      if (row) await ctx.db.patch(row._id, next);
      else await ctx.db.insert("chatUsage", next);
      return { allowed: true, remaining: limit - 1 };
    }

    if (row.count >= limit) return { allowed: false, remaining: 0 };

    await ctx.db.patch(row._id, { count: row.count + 1 });
    return { allowed: true, remaining: limit - row.count - 1 };
  },
});
