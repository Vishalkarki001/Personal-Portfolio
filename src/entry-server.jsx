import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { services, servicePath, DEFAULT_PROCESS } from "./data/services";
import { HOME_META } from "./data/meta";
import { SERVICES_INDEX_META } from "./pages/ServicesIndex";
import { SITE_NAME, SITE_URL, JOB_TITLE, EMAIL, SOCIAL_LINKS, absoluteUrl } from "./data/site";

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: SITE_NAME,
  url: SITE_URL,
  email: `mailto:${EMAIL}`,
  jobTitle: JOB_TITLE,
  image: absoluteUrl("/og-image.png"),
  address: { "@type": "PostalAddress", addressLocality: "Almora", addressRegion: "Uttarakhand", addressCountry: "IN" },
  sameAs: Object.values(SOCIAL_LINKS).filter((u) => u && !u.endsWith("x.com/")),
  knowsAbout: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "Supabase", "Tailwind CSS", "Claude API", "Progressive Web Apps"],
};

const business = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: `${SITE_NAME} — Freelance Web Developer`,
  url: SITE_URL,
  image: absoluteUrl("/og-image.png"),
  email: EMAIL,
  founder: { "@id": `${SITE_URL}/#person` },
  areaServed: "Worldwide",
  address: person.address,
  description: HOME_META.description,
};

/** Every route that gets a static HTML file, with its head tags + JSON-LD. */
export const routes = [
  {
    path: "/",
    title: HOME_META.title,
    description: HOME_META.description,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        person,
        business,
        { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, publisher: { "@id": `${SITE_URL}/#person` } },
      ],
    },
  },
  {
    path: "/services",
    title: SERVICES_INDEX_META.title,
    description: SERVICES_INDEX_META.description,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: SERVICES_INDEX_META.title,
      url: absoluteUrl("/services"),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.short, url: absoluteUrl(servicePath(s.slug)) })),
      },
    },
  },
  ...services.map((s) => ({
    path: servicePath(s.slug),
    title: s.metaTitle,
    description: s.metaDescription,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": `${absoluteUrl(servicePath(s.slug))}#service`,
          name: s.short,
          serviceType: s.short,
          description: s.metaDescription,
          url: absoluteUrl(servicePath(s.slug)),
          provider: { "@id": `${SITE_URL}/#business` },
          areaServed: "Worldwide",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${s.short} deliverables`,
            itemListElement: s.deliverables.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d } })),
          },
        },
        {
          "@type": "FAQPage",
          mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services") },
            { "@type": "ListItem", position: 3, name: s.short, item: absoluteUrl(servicePath(s.slug)) },
          ],
        },
        {
          "@type": "HowTo",
          name: `How ${s.short.toLowerCase()} projects run with ${SITE_NAME}`,
          step: (s.process || DEFAULT_PROCESS).map((p, i) => ({ "@type": "HowToStep", position: i + 1, name: p.title, text: p.text })),
        },
      ],
    },
  })),
];

export { SITE_URL };
