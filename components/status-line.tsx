import { CURRENTLY_BUILDING } from "@/lib/constants";

export function StatusLine() {
  return (
    <p className="font-terminal text-sm text-warm-accent flex items-center gap-2">
      <span aria-hidden="true">{">"}</span>
      <span>currently building: {CURRENTLY_BUILDING}</span>
      <span
        aria-hidden="true"
        className="inline-block w-2 h-4 bg-current animate-pulse"
      />
    </p>
  );
}
