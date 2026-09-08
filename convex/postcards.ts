import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const paperValidator = v.union(
  v.literal("aged"),
  v.literal("airmail"),
  v.literal("paravion"),
);

/** Mirrors the caps the form enforces, because a form can be bypassed. */
const MAX_CITY = 40;
const MAX_NAME = 28;
const MAX_MESSAGE = 90;
const MAX_SIGNATURE = 4000;

/** Three cards an hour from one address is plenty for a guestbook. */
const WINDOW_MS = 60 * 60 * 1000;
const PER_WINDOW = 3;

export const RATE_LIMITED = "rate-limited";
export const TOO_LONG = "too-long";

/**
 * Off by default: cards go straight to the wall. Set POSTCARD_MODERATION=on to
 * hold new cards for review instead. The admin queue keeps working either way,
 * so anything already published can still be taken down.
 */
function moderationOn() {
  return process.env.POSTCARD_MODERATION === "on";
}

/**
 * approve, remove and listPending are reachable by anyone who knows the
 * deployment URL, and that URL ships to the browser — so they carry a secret.
 */
function requireAdmin(secret: string) {
  const expected = process.env.POSTCARD_ADMIN_SECRET;
  if (!expected || secret !== expected) throw new Error("unauthorised");
}

export const listApproved = query({
  args: {},
  handler: async (ctx) => {
    const rows = await ctx.db
      .query("postcards")
      .withIndex("by_status", (q) => q.eq("status", "approved"))
      .order("desc")
      .collect();
    // ipHash never leaves the server.
    return rows.map((r) => ({
      id: r._id,
      createdAt: r._creationTime,
      city: r.city,
      name: r.name,
      message: r.message,
      signature: r.signature,
      paper: r.paper,
    }));
  },
});

export const listPending = query({
  args: { secret: v.string() },
  handler: async (ctx, { secret }) => {
    requireAdmin(secret);
    const rows = await ctx.db
      .query("postcards")
      .withIndex("by_status", (q) => q.eq("status", "pending"))
      .order("desc")
      .collect();
    return rows.map((r) => ({
      id: r._id,
      createdAt: r._creationTime,
      city: r.city,
      name: r.name,
      message: r.message,
      signature: r.signature,
      paper: r.paper,
    }));
  },
});

export const submit = mutation({
  args: {
    city: v.string(),
    name: v.string(),
    message: v.string(),
    signature: v.string(),
    paper: paperValidator,
    ipHash: v.string(),
  },
  handler: async (ctx, args) => {
    const city = args.city.trim();
    const name = args.name.trim();
    const message = args.message.trim();

    if (!city) throw new Error(TOO_LONG);
    if (
      city.length > MAX_CITY ||
      name.length > MAX_NAME ||
      message.length > MAX_MESSAGE ||
      args.signature.length > MAX_SIGNATURE
    ) {
      throw new Error(TOO_LONG);
    }

    // Bounded read: only the newest few rows for this address are examined.
    const recent = await ctx.db
      .query("postcards")
      .withIndex("by_ip", (q) => q.eq("ipHash", args.ipHash))
      .order("desc")
      .take(PER_WINDOW);
    if (
      recent.length >= PER_WINDOW &&
      recent[recent.length - 1]._creationTime > Date.now() - WINDOW_MS
    ) {
      throw new Error(RATE_LIMITED);
    }

    await ctx.db.insert("postcards", {
      city,
      name,
      message,
      signature: args.signature,
      paper: args.paper,
      // Decided here rather than passed in: submit is a public function, so a
      // caller must never be able to publish itself.
      status: moderationOn() ? "pending" : "approved",
      ipHash: args.ipHash,
    });
  },
});

export const approve = mutation({
  args: { id: v.id("postcards"), secret: v.string() },
  handler: async (ctx, { id, secret }) => {
    requireAdmin(secret);
    await ctx.db.patch(id, { status: "approved" });
  },
});

export const remove = mutation({
  args: { id: v.id("postcards"), secret: v.string() },
  handler: async (ctx, { id, secret }) => {
    requireAdmin(secret);
    await ctx.db.delete(id);
  },
});
