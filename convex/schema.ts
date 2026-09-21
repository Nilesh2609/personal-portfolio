import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  postcards: defineTable({
    city: v.string(),
    name: v.string(),
    message: v.string(),
    signature: v.string(),
    paper: v.union(
      v.literal("aged"),
      v.literal("airmail"),
      v.literal("paravion"),
    ),
    status: v.union(v.literal("pending"), v.literal("approved")),
    /**
     * Salted hash, never a raw address, and only ever used to rate limit.
     * Optional because it is cleared once the card is older than the window it
     * guards — see convex/retention.ts. A card outlives the hash on it.
     */
    ipHash: v.optional(v.string()),
  })
    .index("by_status", ["status"])
    .index("by_ip", ["ipHash"]),

  /**
   * One counter per window, so a limit survives a serverless instance dying.
   * `key` is either a salted address hash or a calendar day — see lib/chat-limit.
   */
  chatUsage: defineTable({
    key: v.string(),
    count: v.number(),
    resetAt: v.number(),
  })
    .index("by_key", ["key"])
    /** Lets the sweep find spent windows without reading the live ones. */
    .index("by_reset", ["resetAt"]),
});
