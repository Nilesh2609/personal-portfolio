import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SIGN_AREA } from "@/components/postcard/back";
import { isConfigured, listApproved, listPending } from "@/lib/postcard-store";
import type { StoredPostcard } from "@/lib/postcard-store";
import { adminPassword, isSignedIn } from "./auth";

/** Moderation queue must never be cached, prerendered, or indexed. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Moderation",
  robots: { index: false, follow: false },
};

const BUTTON =
  "border px-3 py-1.5 font-mono text-[11px] tracking-[.12em] uppercase";

/** The whole card, since a signature can be drawn anywhere on it. */
const SIGN_VIEW = `${SIGN_AREA.x} ${SIGN_AREA.y} ${SIGN_AREA.w} ${SIGN_AREA.h}`;

function Row({
  card,
  approvable,
}: {
  card: StoredPostcard;
  approvable: boolean;
}) {
  return (
    <li className="border-taupe/40 flex flex-col gap-3 border p-4">
      <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] tracking-[.08em]">
        <span className="text-ink">{card.city}</span>
        <span className="text-taupe-deep">{card.paper}</span>
        <span className="text-taupe-deep">
          {new Date(card.createdAt).toISOString().slice(0, 16)}
        </span>
      </div>

      {card.message && (
        <p className="text-ink m-0 text-[15px] leading-[1.6] italic">
          {card.message}
        </p>
      )}

      {card.signature && (
        <svg
          viewBox={SIGN_VIEW}
          role="img"
          aria-label="Drawn signature"
          className="border-taupe/30 h-[120px] w-[188px] border"
        >
          <path
            d={card.signature}
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      <span className="text-taupe-deep text-[14px]">
        {card.name || "unsigned"}
      </span>

      <div className="flex gap-3">
        {approvable && (
          <form method="post" action="/admin/session">
            <input type="hidden" name="op" value="approve" />
            <input type="hidden" name="id" value={card.id} />
            <button
              type="submit"
              className={`${BUTTON} border-ink bg-ink text-paper`}
            >
              Approve
            </button>
          </form>
        )}
        <form method="post" action="/admin/session">
          <input type="hidden" name="op" value="delete" />
          <input type="hidden" name="id" value={card.id} />
          <button type="submit" className={`${BUTTON} border-seal text-seal`}>
            Delete
          </button>
        </form>
      </div>
    </li>
  );
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ e?: string }>;
}) {
  // No password configured means the route does not exist at all.
  if (!adminPassword()) notFound();

  const { e } = await searchParams;

  const shell = (children: React.ReactNode) => (
    <main id="content" className="mx-auto flex max-w-[820px] flex-col gap-8 px-6 py-14">
      <h1 className="m-0 font-mono text-[13px] tracking-[.18em] uppercase">
        Postcard moderation
      </h1>
      {children}
    </main>
  );

  if (!(await isSignedIn())) {
    return shell(
      <form
        method="post"
        action="/admin/session"
        className="flex max-w-[280px] flex-col gap-3"
      >
        <input type="hidden" name="op" value="login" />
        <label className="flex flex-col gap-1.5">
          <span className="text-taupe-deep font-mono text-[11px] tracking-[.14em] uppercase">
            Password
          </span>
          <input
            type="password"
            name="password"
            autoFocus
            required
            className="border-taupe/50 text-ink bg-paper border px-3 py-2 text-[15px] outline-none"
          />
        </label>
        <button
          type="submit"
          className={`${BUTTON} border-ink bg-ink text-paper`}
        >
          Sign in
        </button>
        {e === "wrong" && (
          <span role="alert" className="text-seal font-mono text-[11px]">
            Wrong password.
          </span>
        )}
      </form>,
    );
  }

  const signOut = (
    <form method="post" action="/admin/session">
      <input type="hidden" name="op" value="logout" />
      <button type="submit" className={`${BUTTON} border-taupe/50`}>
        Sign out
      </button>
    </form>
  );

  if (!isConfigured()) {
    return shell(
      <>
        <p className="text-seal m-0 max-w-[52ch] text-[14px] leading-[1.7]">
          The postcard store is not connected. Run <code>npx convex dev</code>,
          then set <code>NEXT_PUBLIC_CONVEX_URL</code>.
        </p>
        {signOut}
      </>,
    );
  }

  const [pending, published] = await Promise.all([
    listPending(),
    listApproved(),
  ]);

  return shell(
    <>
      <div className="flex items-center justify-between gap-4">
        <span className="text-taupe-deep font-mono text-[11px] tracking-[.12em]">
          {pending.length} pending · {published.length} on the wall
        </span>
        {signOut}
      </div>

      {e === "failed" && (
        <span role="alert" className="text-seal font-mono text-[11px]">
          That did not go through. Try again.
        </span>
      )}

      <section className="flex flex-col gap-4">
        <h2 className="text-taupe-deep m-0 font-mono text-[11px] tracking-[.16em] uppercase">
          Waiting
        </h2>
        {pending.length === 0 ? (
          <p className="text-taupe-deep m-0 text-[14px]">Nothing waiting.</p>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {pending.map((card) => (
              <Row key={card.id} card={card} approvable />
            ))}
          </ul>
        )}
      </section>

      {/* Publishing is reversible: anything on the wall can still come down. */}
      <section className="flex flex-col gap-4">
        <h2 className="text-taupe-deep m-0 font-mono text-[11px] tracking-[.16em] uppercase">
          On the wall
        </h2>
        {published.length === 0 ? (
          <p className="text-taupe-deep m-0 text-[14px]">Nothing published.</p>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {published.map((card) => (
              <Row key={card.id} card={card} approvable={false} />
            ))}
          </ul>
        )}
      </section>
    </>,
  );
}
