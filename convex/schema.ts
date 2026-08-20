import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  galleryMessages: defineTable({
    name: v.optional(v.string()),
    message: v.string(),
    mood: v.optional(v.string()),
    approved: v.boolean(),
  }).index("by_approved", ["approved"]),
});
