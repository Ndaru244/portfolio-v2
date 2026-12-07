import { Profile } from "@/types";
import { toSafeJsonLd } from "@/lib/sanitize-firestore";
import { SEO_DATA } from "@/lib/seed-data";

interface JsonLdProps {
  profile: Profile;
}

export default function JsonLd({ profile }: JsonLdProps) {
  const base = SEO_DATA.canonicalBase;
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: base,
    image: profile.avatar_url
      ? profile.avatar_url.startsWith("http")
        ? profile.avatar_url
        : `${base}${profile.avatar_url}`
      : undefined,
    jobTitle: profile.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location,
      addressCountry: "ID",
    },
    description: profile.bio_short,
    sameAs: [
      profile.socials?.linkedin || "",
      profile.socials?.github || "",
      profile.socials?.dribbble || "",
    ].filter(Boolean),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${profile.name} Portfolio`,
    url: base,
    description: profile.bio_short,
    inLanguage: ["en", "id"],
    author: { "@type": "Person", name: profile.name },
  };

  return (
    <>
      <script
        id="json-ld-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toSafeJsonLd(personSchema) }}
      />
      <script
        id="json-ld-website"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toSafeJsonLd(websiteSchema) }}
      />
    </>
  );
}
