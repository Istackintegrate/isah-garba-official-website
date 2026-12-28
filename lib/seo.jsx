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
    image: `${url}/isah-garba-v5.webp`,
    disambiguatingDescription: "Katsina-based Nigerian full-stack developer and founder of Istack Integrated Solutions Ltd.",
    mainEntityOfPage: `${url}/isah`,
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
    sameAs: [socials.linkedin, socials.facebook, socials.x, socials.instagram, socials.tiktok, socials.github, "https://gasrefil.ng"].filter(Boolean),
  };
}

export const isahFaq = [
  { q: "Who is Isah Garba Isah?", a: "Isah Garba Isah is a Nigerian full-stack developer and technology entrepreneur based in Katsina. He is the founder and CEO of Istack Integrated Solutions Ltd. and co-founder and Chief Operating Officer of Gradepy Technologies Ltd." },
  { q: "What does Isah Garba Isah do?", a: "He designs and builds complete web products, from the interface to the APIs, databases and deployment. He also runs digital services and ICT training, and leads Istack's own products: GasRefil, CodeLab Academy, QRVault, ClimaSense AI and HydroCore." },
  { q: "Where is he based?", a: "Katsina, Katsina State, Nigeria. He studied Biochemistry at Federal University Dutsin-Ma and works with businesses, schools and organisations across Northern Nigeria." },
  { q: "Is he the same person as other people called Isah Garba?", a: "No. This page is about the Katsina-based developer and founder of Istack Integrated Solutions. Other people share a similar name, including academics and public figures, and they are not connected to this site." },
  { q: "How can I contact Isah Garba Isah?", a: "Email istackintegrated@gmail.com, message him on WhatsApp, or send a project request through istackintegrated.com/partners. His official accounts are listed on his Find me online section." },
];

export function profilePageJsonLd() {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}/isah#profile`,
    url: `${url}/isah`,
    name: "Isah Garba Isah · Full-stack developer and founder",
    inLanguage: "en-NG",
    isPartOf: { "@id": `${url}/#organization` },
    mainEntity: { "@id": `${url}/isah#person` },
  };
}

export function faqJsonLd(list) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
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
