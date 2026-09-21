import "server-only";
import { createHash } from "node:crypto";
import { ConvexHttpClient } from "convex/browser";
import { anyApi } from "convex/server";
import type { PaperId } from "@/lib/postcards";

export type StoredPostcard = {
  id: string;
  createdAt: number;
  city: string;
  name: string;
  message: string;
  signature: string;
  paper: PaperId;
};

export type SubmitInput = {
  city: string;
  name: string;
  message: string;
  signature: string;
  paper: PaperId;
  ipHash: string;
};

export const RATE_LIMITED = "rate-limited";

/**
 * Null until `npx convex dev` has been run, so the site still builds and the
 * wall simply renders empty rather than the page failing outright.
 */
function client() {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;
  return url ? new ConvexHttpClient(url) : null;
}

/** Both are needed to store a card: somewhere to put it, and a salt to hash by. */
export function isConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_CONVEX_URL && process.env.POSTCARD_ADMIN_SECRET,
  );
}

function secret() {
  const value = process.env.POSTCARD_ADMIN_SECRET;
  if (!value) throw new Error("POSTCARD_ADMIN_SECRET is not set");
  return value;
}

/**
 * A salted hash, so a rate limit never costs us a table of real addresses.
 * Missing salt throws rather than defaulting: a known salt would make every
 * hash reversible by brute force, and doing that silently is the worst case.
 */
export function hashIp(ip: string) {
  return createHash("sha256")
    .update(`${ip}:${secret()}`)
    .digest("hex")
    .slice(0, 32);
}

/**
 * Fails soft: an unreachable store should leave the wall empty, never take the
 * whole page down with it. listPending deliberately does not do this — an
 * empty moderation queue must mean empty, not broken.
 */
export async function listApproved(): Promise<StoredPostcard[]> {
  const convex = client();
  if (!convex) return [];
  try {
    return await convex.query(anyApi.postcards.listApproved, {});
  } catch (error) {
    console.error("postcard wall unavailable", error);
    return [];
  }
}

export async function listPending(): Promise<StoredPostcard[]> {
  const convex = client();
  if (!convex) return [];
  return convex.query(anyApi.postcards.listPending, { secret: secret() });
}

export async function submit(input: SubmitInput) {
  const convex = client();
  if (!convex) throw new Error("store not configured");
  await convex.mutation(anyApi.postcards.submit, {
    ...input,
    secret: secret(),
  });
}

export async function approve(id: string) {
  const convex = client();
  if (!convex) throw new Error("store not configured");
  await convex.mutation(anyApi.postcards.approve, { id, secret: secret() });
}

export async function remove(id: string) {
  const convex = client();
  if (!convex) throw new Error("store not configured");
  await convex.mutation(anyApi.postcards.remove, { id, secret: secret() });
}
