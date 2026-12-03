// Eén bron voor wie Groeimaten is. Deze tekst staat letterlijk gelijk op de homepage,
// /over-ons, in de footer, in het Organization-schema en in public/llms.txt.
// Wijzig hem alleen hier (en dan ook in public/llms.txt en public/llms-full.txt).

export const SITE_URL = "https://groeimaten.com"

export const OMSCHRIJVING =
  "Groeimaten is een marketingbureau voor badkamer-, keuken-, sanitair-, installatie- en tegelbedrijven in heel Nederland, opgericht door Jelle Westerbroek en Thomas Ghobadi. Met Meta Ads, Google Ads, SEO en snelle websites zorgen we voor geplande showroomafspraken. Bij vier klanten leverde dat samen ruim 1.100 aanvragen en meer dan 390.000 euro omzet op."

export const ORG_ID = `${SITE_URL}/#organization`

export const KVK = "42025801"

export const SAME_AS = [
  "https://www.linkedin.com/company/groeimaten/",
  "https://www.google.com/maps?cid=390254304839502817",
  `https://www.kvk.nl/zoeken/?source=all&q=${KVK}`,
  "https://www.instagram.com/groeimaten/",
  "https://www.facebook.com/groeimaten/",
]

export const KNOWS_ABOUT = [
  "Marketing voor badkamerbedrijven",
  "Marketing voor keukenzaken",
  "Marketing voor sanitairbedrijven",
  "Marketing voor installateurs",
  "Marketing voor tegelbedrijven",
  "Meta Ads",
  "Google Ads",
  "SEO",
  "Generative Engine Optimization (GEO)",
  "Website development",
  "Leadgeneratie",
  "Showroomafspraken",
]

export type AuthorKey = "thomas" | "jelle"

export const AUTHORS: Record<
  AuthorKey,
  {
    name: string
    slug: string
    url: string
    jobTitle: string
    photo: string
    linkedin?: string
    knowsAbout: string[]
    waarom: string
  }
> = {
  thomas: {
    name: "Thomas Ghobadi",
    slug: "thomas-ghobadi",
    url: `${SITE_URL}/over-ons/thomas-ghobadi`,
    jobTitle: "Co-founder van Groeimaten, website development en Google & AI Ranking",
    photo: "/images/thomas.webp",
    linkedin: "https://www.linkedin.com/in/thomasghobadi/",
    knowsAbout: ["Website development", "SEO", "Google & AI Ranking", "Conversie-optimalisatie", "Next.js"],
    waarom:
      "Thomas begon op zijn 14e met websites bouwen en specialiseert zich in website development en Google ranking voor keuken- en sanitairbedrijven, van technische SEO tot AI-zoekoptimalisatie. De cijfers in zijn stukken komen uit het Groeimaten-dashboard, waarin de Search Console- en GA4-data van onze klanten samenkomen.",
  },
  jelle: {
    name: "Jelle Westerbroek",
    slug: "jelle-westerbroek",
    url: `${SITE_URL}/over-ons/jelle-westerbroek`,
    jobTitle: "Co-founder van Groeimaten, Meta Ads en funnels",
    photo: "/images/jelle.webp",
    knowsAbout: ["Meta Ads", "Funnel-strategie", "Lead-opvolging", "Campagne-optimalisatie"],
    waarom:
      "Jelle begon op zijn 15e met advertentiecampagnes voor keuken- en sanitairbedrijven. Hij is specialist in Facebook- en Instagram-advertenties en geautomatiseerde opvolgsystemen, en stuurt op kosten per aanvraag en per showroomafspraak in plaats van op bereik.",
  },
}

export function personSchema(key: AuthorKey) {
  const a = AUTHORS[key]
  return {
    "@type": "Person",
    "@id": `${a.url}#person`,
    name: a.name,
    url: a.url,
    jobTitle: a.jobTitle,
    image: `${SITE_URL}${a.photo}`,
    worksFor: { "@id": ORG_ID },
    knowsAbout: a.knowsAbout,
    ...(a.linkedin ? { sameAs: [a.linkedin] } : {}),
  }
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "Organization"],
  "@id": ORG_ID,
  name: "Groeimaten",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/images/founders-hero.webp`,
  description: OMSCHRIJVING,
  email: "info@groeimaten.com",
  telephone: "+31629193444",
  founder: [personSchema("jelle"), personSchema("thomas")],
  areaServed: { "@type": "Country", name: "Nederland" },
  knowsAbout: KNOWS_ABOUT,
  identifier: { "@type": "PropertyValue", propertyID: "KvK", value: KVK },
  vatID: "NL869360309B01",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    url: `${SITE_URL}/afspraak`,
    email: "info@groeimaten.com",
    telephone: "+31629193444",
    areaServed: "NL",
    availableLanguage: "nl",
  },
  sameAs: SAME_AS,
}
