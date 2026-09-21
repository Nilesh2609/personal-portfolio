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
export const WINDOW_MS = 60 * 60 * 1000;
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
 * Every function here is public in Convex's sense: reachable by anyone who
 * knows the deployment URL, and that URL ships to the browser. So each write
 * carries the secret that only the site's own server holds.
 *
 * submit needs it as much as the admin calls do. Without it a caller could
 * post straight to the wall, skipping the route's signature and size checks,
 * and hand itself a fresh ipHash on every call — which would leave the rate
 * limit below doing nothing at all.
 */
function requireServer(secret: string) {
  const expected = process.env.POSTCARD_ADMIN_SECRET;
  if (!expected || secret !== expected) throw new Error("unauthorised");
}

/**
 * The wall is server-rendered into the page, so an unbounded read would grow
 * the HTML without limit. Newest first, capped.
 */
const WALL_LIMIT = 60;

export const listApproved = query({
  args: {},
  handler: async (ctx) => {
    const rows = await ctx.db
      .query("postcards")
      .withIndex("by_status", (q) => q.eq("status", "approved"))
      .order("desc")
      .take(WALL_LIMIT);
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
    requireServer(secret);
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
    secret: v.string(),
  },
  handler: async (ctx, args) => {
    requireServer(args.secret);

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

    // Trustworthy only because of the gate above: ipHash is derived from the
    // real address in lib/postcard-store, never chosen by the submitter.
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
      // Decided here rather than passed in: publishing is never the
      // submitter's call, whatever the request body says.
      status: moderationOn() ? "pending" : "approved",
      ipHash: args.ipHash,
    });
  },
});

export const approve = mutation({
  args: { id: v.id("postcards"), secret: v.string() },
  handler: async (ctx, { id, secret }) => {
    requireServer(secret);
    await ctx.db.patch(id, { status: "approved" });
  },
});

export const remove = mutation({
  args: { id: v.id("postcards"), secret: v.string() },
  handler: async (ctx, { id, secret }) => {
    requireServer(secret);
    await ctx.db.delete(id);
  },
});
