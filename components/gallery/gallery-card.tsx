import type { Doc } from "@/convex/_generated/dataModel";

export function GalleryCard({ entry }: { entry: Doc<"galleryMessages"> }) {
  return (
    <div className="font-terminal text-sm border border-dashed border-warm-ink/30 rounded p-4 bg-warm-bg">
      <p className="opacity-90 mb-2">
        {entry.mood ? `${entry.mood} ` : ""}
        {entry.message}
      </p>
      <p className="opacity-70 text-xs">— {entry.name ?? "anonymous"}</p>
    </div>
  );
}
