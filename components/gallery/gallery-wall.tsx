import { getConvexClient } from "@/lib/convex/client";
import { api } from "@/convex/_generated/api";
import { GalleryCard } from "@/components/gallery/gallery-card";

export const revalidate = 60;

export async function GalleryWall() {
  const convex = getConvexClient();
  const entries = await convex.query(api.gallery.listApproved, {});

  if (entries.length === 0) {
    return (
      <p className="font-terminal text-sm opacity-70">
        no notes yet — be the first.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {entries.map((entry) => (
        <GalleryCard key={entry._id} entry={entry} />
      ))}
    </div>
  );
}
