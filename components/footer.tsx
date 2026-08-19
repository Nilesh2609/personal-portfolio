import { LocalClock } from "@/components/local-clock";
import { SOCIAL_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="px-6 md:px-12 max-w-4xl mx-auto py-16 border-t border-warm-ink/10 flex flex-col gap-6">
      <div className="flex flex-wrap gap-6 font-terminal text-sm">
        <a
          href={`mailto:${SOCIAL_LINKS.email}`}
          className="hover:text-warm-accent"
        >
          email
        </a>
        <a
          href={SOCIAL_LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-warm-accent"
        >
          linkedin
        </a>
        <a href={SOCIAL_LINKS.resume} className="hover:text-warm-accent">
          resume
        </a>
      </div>
      <LocalClock />
    </footer>
  );
}
