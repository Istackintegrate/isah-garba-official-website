import { siteUrl } from "./site";
import { person } from "./content";
import { socials } from "./istack";

// Structured data (schema.org) so search engines understand who Isah is.
export function personJsonLd() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${url}/isah#person`,
    name: "Isah Garba Isah",
    alternateName: ["Isah Garba", "Engr Isah Garba", "Engineer Isah Garba", "Engr. Isah Garba Isah", "Isah Garba Isah Katsina", "@istackintegrate"],
    url: `${url}/isah`,
    image: `${url}/isah-garba.webp`,
    jobTitle: "Full-stack developer and founder",
    description:
      "Isah Garba Isah is a Nigerian full-stack developer and technology entrepreneur in Katsina, founder of Istack Integrated Solutions Ltd. and GasRefil, and co-founder and COO of Gradepy Technologies Ltd.",
    email: `mailto:${person.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Katsina", addressRegion: "Katsina State", addressCountry: "NG" },
    nationality: { "@type": "Country", name: "Nigeria" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Federal University Dutsin-Ma" },
    worksFor: [
      { "@type": "Organization", name: "Istack Integrated Solutions Ltd.", url },
      { "@type": "Organization", name: "Gradepy Technologies Ltd." },
      { "@type": "Organization", name: "Katsina Digital Innovation Hub" },
    ],
    knowsAbout: ["Full-stack web development", "React", "Next.js", "Node.js", "PostgreSQL", "Prisma", "UI/UX design", "Data collection and validation", "ICT training"],
    sameAs: [socials.linkedin, socials.facebook, socials.x, socials.instagram, socials.tiktok, socials.github, "https://gasrefil.ng"].filter(Boolean),
  };
}

export function organizationJsonLd() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${url}/#organization`,
    name: "Istack Integrated Solutions Ltd.",
    alternateName: "Istack",
    url,
    logo: `${url}/icon.svg`,
    description:
      "Nigerian technology company in Katsina building websites, custom software, school and organisation systems, data collection and reporting, and ICT training.",
    address: { "@type": "PostalAddress", addressLocality: "Katsina", addressRegion: "Katsina State", addressCountry: "NG" },
    email: person.email,
    telephone: person.phone,
    founder: { "@type": "Person", "@id": `${url}/isah#person`, name: "Isah Garba Isah", alternateName: "Isah Garba", url: `${url}/isah` },
    sameAs: [socials.x, socials.instagram, socials.github, "https://gasrefil.ng"],
  };
}

export function breadcrumbJsonLd(items) {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${url}${it.path}` })),
  };
}

export function servicesJsonLd(list) {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Istack services",
    itemListElement: list.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.body,
        serviceType: s.cat,
        areaServed: { "@type": "Country", name: "Nigeria" },
        provider: { "@type": "Organization", "@id": `${url}/#organization`, name: "Istack Integrated Solutions Ltd." },
      },
    })),
  };
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
