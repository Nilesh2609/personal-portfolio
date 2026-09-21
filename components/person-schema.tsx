import { SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/constants";

/**
 * Ties the site to a person by name, so a search for "Nilesh Suvarna" can
 * connect this domain to the LinkedIn profile behind it.
 */
export function PersonSchema({
  jobTitle,
  description,
}: {
  jobTitle: string;
  description: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_NAME,
    url: SITE_URL,
    jobTitle,
    description,
    email: `mailto:${SOCIAL_LINKS.email}`,
    sameAs: [SOCIAL_LINKS.linkedin],
  };

  return (
    <script
      type="application/ld+json"
      // Serialised JSON with no user input in it; React would escape the quotes.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
