import type { ReactNode } from "react";

const SEAL_MARK = "text-seal font-medium";

export function Statement({
  text,
  highlight,
  markClassName = SEAL_MARK,
}: {
  text: string;
  /** Fragments of `text` to mark, in the order they appear. */
  highlight?: string | string[];
  markClassName?: string;
}) {
  const marks =
    highlight === undefined
      ? []
      : typeof highlight === "string"
        ? [highlight]
        : highlight;
  if (marks.length === 0) return <>{text}</>;

  const parts: ReactNode[] = [];
  let rest = text;
  marks.forEach((mark, i) => {
    const at = rest.indexOf(mark);
    if (at < 0) return;
    parts.push(rest.slice(0, at));
    parts.push(
      <span key={i} className={markClassName}>
        {mark}
      </span>,
    );
    rest = rest.slice(at + mark.length);
  });
  parts.push(rest);
  return <>{parts}</>;
}
