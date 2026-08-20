import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import {
  GALLERY_MESSAGE_MAX_LENGTH,
  GALLERY_NAME_MAX_LENGTH,
  GALLERY_MOODS,
} from "../lib/constants";

export const submitMessage = mutation({
  args: {
    name: v.optional(v.string()),
    message: v.string(),
    mood: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const message = args.message.trim();
    if (message.length === 0 || message.length > GALLERY_MESSAGE_MAX_LENGTH) {
      throw new Error("Message must be between 1 and 280 characters.");
    }
    const name = args.name?.trim();
    if (name && name.length > GALLERY_NAME_MAX_LENGTH) {
      throw new Error(`Name must be ${GALLERY_NAME_MAX_LENGTH} characters or fewer.`);
    }
    const mood = args.mood?.trim();
    if (mood && !(GALLERY_MOODS as readonly string[]).includes(mood)) {
      throw new Error("Invalid mood.");
    }
    await ctx.db.insert("galleryMessages", {
      name: name && name.length > 0 ? name : undefined,
      message,
      mood: mood && mood.length > 0 ? mood : undefined,
      approved: false,
    });
    return null;
  },
});

export const listApproved = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("galleryMessages")
      .withIndex("by_approved", (q) => q.eq("approved", true))
      .order("desc")
      .take(50);
  },
});
