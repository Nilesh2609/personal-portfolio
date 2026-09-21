import { internalMutation } from "./_generated/server";
import { WINDOW_MS } from "./postcards";

/**
 * Bounded so a sweep cannot grow without limit as the tables do. Both passes
 * make guaranteed progress: the rows they touch leave the range they query, so
 * a later run always reaches rows an earlier one did not.
 */
const BATCH = 200;

/**
 * Deletes what the site has no further use for. Two things expire here:
 *
 * The hash of a sender's address on a postcard, which only exists to stop the
 * same address posting four cards in an hour. Once the card is older than that
 * window the hash cannot affect any decision, so it is removed and the card
 * keeps only what the sender typed. The privacy policy says this happens.
 *
 * Spent rate-limit counters, which are dead the moment their window closes.
 */
export const sweep = internalMutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();

    // Rows still carrying a hash: undefined sorts below every string, so a
    // lower bound of "" selects exactly the ones left to clear.
    const hashed = await ctx.db
      .query("postcards")
      .withIndex("by_ip", (q) => q.gt("ipHash", ""))
      .take(BATCH);
    let cleared = 0;
    for (const card of hashed) {
      if (card._creationTime > now - WINDOW_MS) continue;
      await ctx.db.patch(card._id, { ipHash: undefined });
      cleared++;
    }

    const spent = await ctx.db
      .query("chatUsage")
      .withIndex("by_reset", (q) => q.lt("resetAt", now))
      .take(BATCH);
    for (const row of spent) await ctx.db.delete(row._id);

    return { cleared, deleted: spent.length };
  },
});
