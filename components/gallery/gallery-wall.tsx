import { getConvexClient } from "@/lib/convex/client";
import { api } from "@/convex/_generated/api";
import { GalleryCard } from "@/components/gallery/gallery-card";
import { ScrollReveal } from "@/components/scroll-reveal";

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
      {entries.map((entry, i) => (
        <ScrollReveal key={entry._id} delay={Math.min(i, 6) * 0.05}>
          <GalleryCard entry={entry} />
        </ScrollReveal>
      ))}
    </div>
  );
}
