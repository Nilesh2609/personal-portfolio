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
    /** Salted hash, never a raw address — only used to rate limit. */
    ipHash: v.string(),
  })
    .index("by_status", ["status"])
    .index("by_ip", ["ipHash"]),
});
