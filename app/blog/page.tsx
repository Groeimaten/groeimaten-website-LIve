import type { Metadata } from "next"
import Link from "next/link"
import ScrollReveal from "@/components/ScrollReveal"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Praktische marketing kennis voor keuken-, badkamer- en bouwbedrijven. Artikelen over SEO, Google Ads, leadgeneratie en online groeistrategie.",
  alternates: {
    canonical: "https://groeimaten.com/blog",
  },
  openGraph: {
    title: "Blog | Groeimaten",
    description:
      "Praktische marketing kennis voor keuken-, badkamer- en bouwbedrijven.",
    url: "https://groeimaten.com/blog",
  },
}

const blogPosts = [
  {
    slug: "conversie-optimalisatie-keukenstudio",
    titel: "Conversie optimalisatie voor een keukenstudio: van bezoeker naar showroomafspraak",
    samenvatting:
      "Negen van de tien bezoekers verlaten een keukenstudiowebsite zonder contact op te nemen. Maar er is een groot verschil tussen een studio die 8 procent converteert en een studio die 1 procent converteert. Waar zit die kloof?",
    datum: "10 augustus 2026",
    keyphrase: "Conversie optimalisatie keukenstudio",
  },
  {
    slug: "meer-aanvragen-keukenstudio",
    titel: "Meer aanvragen voor je keukenstudio: drie plekken waar je winst pakt",
    samenvatting:
      "Een keukenstudio die zijn conversiepercentage van 0,8 naar 1,6 procent brengt, verdubbelt zijn showroomafspraken zonder extra bezoekers. Waar zit die winst precies?",
    datum: "10 augustus 2026",
    keyphrase: "Meer aanvragen keukenstudio",
  },
  {
    slug: "advertentiebureau-keuken-badkamer",
    titel: "Advertentiebureau keuken badkamer bouw: wat je echt zoekt in een partner",
    samenvatting:
      "Er zijn duizenden advertentiebureaus. De meeste werken voor iedereen. Wat maakt een bureau met specifieke sectorkennis zo bepalend voor het resultaat van advertenties?",
    datum: "13 juli 2026",
    keyphrase: "Advertentiebureau keuken badkamer bouw",
  },
  {
    slug: "google-ranking-keukenbedrijf",
    titel: "Google ranking keukenbedrijf verbeteren: de aanpak die structureel werkt",
    samenvatting:
      "Een betere Google ranking als keukenbedrijf levert aanvragen op van mensen die actief zoeken. Welke factoren bepalen jouw positie en hoe verbeter je die stap voor stap?",
    datum: "13 juli 2026",
    keyphrase: "Google ranking keukenbedrijf",
  },
  {
    slug: "badkamer-leads-genereren",
    titel: "Badkamer leads genereren: de aanpak die ook kwalitatieve aanvragen oplevert",
    samenvatting:
      "Veel badkamerbedrijven hebben aanvragen, maar te weinig afspraken die ook opdrachten worden. Het probleem zit in de kwaliteit, niet het aantal.",
    datum: "6 juli 2026",
    keyphrase: "Badkamer leads genereren",
  },
  {
    slug: "klanten-werven-badkamerbedrijf",
    titel: "Klanten werven voor een badkamerbedrijf: zo pak je het structureel aan",
    samenvatting:
      "Een badkamerrenovatie kost 8.000 tot 25.000 euro en vraagt maanden voorbereiding. Hoe zorg je als badkamerbedrijf voor een constante stroom nieuwe klanten?",
    datum: "29 juni 2026",
    keyphrase: "Klanten werven badkamerbedrijf",
  },
  {
    slug: "digital-marketing-bureau-keuken-badkamer",
    titel: "Digital marketing bureau voor keuken en badkamer: wat je echt nodig hebt",
    samenvatting:
      "De meeste bureaus zeggen dat ze voor iedereen werken. Dat is precies het probleem als jij een keukenstudio of badkamerbedrijf bent. Wat maakt een specialist anders?",
    datum: "22 juni 2026",
    keyphrase: "Digital marketing bureau keuken badkamer",
  },
  {
    slug: "website-laten-maken-keukenbedrijf",
    titel: "Website laten maken als keukenbedrijf: wat werkt en wat je kunt overslaan",
    samenvatting:
      "Veel keukenbedrijven betalen voor een mooie website die toch geen afspraken genereert. Het verschil zit zelden in het design. Wat telt wel?",
    datum: "22 juni 2026",
    keyphrase: "Website laten maken keukenbedrijf",
  },
  {
    slug: "leadgeneratie-keukenbranche",
    titel: "Leadgeneratie in de keukenbranche: waarom standaard marketing hier niet werkt",
    samenvatting:
      "Veel aanvragen, weinig kwalitatieve showroomafspraken. Dat is het probleem dat keukenstudio's beschrijven. Het ligt zelden aan het advertentiebudget.",
    datum: "22 juni 2026",
    keyphrase: "Leadgeneratie keukenbranche",
  },
  {
    slug: "seo-voor-keukenstudio",
    titel: "SEO voor keukenstudio's: zo word je gevonden door koopklare klanten",
    samenvatting:
      "Keukenstudio's die bovenaan Google staan trekken andere klanten aan dan studio's die op advertenties leunen. Hoe werkt dat precies en wat kun je eraan doen?",
    datum: "16 juni 2026",
    keyphrase: "SEO voor keukenstudio",
  },
  {
    slug: "google-ads-badkamerbedrijf",
    titel: "Google Ads voor je badkamerbedrijf: zo wordt elk euro goed besteed",
    samenvatting:
      "Google Ads is een van de meest directe manieren om klanten te bereiken die actief zoeken. Maar een slecht ingestelde campagne kost meer dan hij oplevert.",
    datum: "16 juni 2026",
    keyphrase: "Google Ads badkamerbedrijf",
  },
]

const arrowIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function BlogIndexPage() {
  return (
    <>
      <section className="page-hero page-hero--split">
        <div className="page-hero__glow page-hero__glow--1" aria-hidden="true" />
        <div className="page-hero__glow page-hero__glow--2" aria-hidden="true" />
        <div className="container">
          <div className="page-hero__inner">
            <ScrollReveal>
              <div className="page-hero__content">
                <span className="section-label">Kennisbank</span>
                <h1 className="page-hero__title">
                  Marketing inzichten voor
                  <br />
                  <em>keuken en sanitair.</em>
                </h1>
                <p className="page-hero__subtitle">
                  Praktische artikelen over SEO, Google Ads, leadgeneratie en online strategie, geschreven voor keuken-,
                  badkamer- en bouwbedrijven.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="service-detail" style={{ paddingTop: "60px", paddingBottom: "80px" }}>
        <div className="container">
          <nav aria-label="Online marketing per branche" style={{ marginBottom: "48px" }}>
            <h2 style={{ fontSize: "1.3rem", fontWeight: 700, color: "oklch(95% 0 0)", marginBottom: "16px" }}>Begin bij je branche</h2>
            <ul style={{ display: "flex", flexWrap: "wrap", gap: "12px", listStyle: "none", padding: 0, margin: 0 }}>
              {[
                ["/online-marketing-badkamerbedrijven", "Badkamerbedrijven"],
                ["/online-marketing-keukenzaken", "Keukenzaken"],
                ["/online-marketing-sanitairbedrijven", "Sanitairbedrijven"],
                ["/online-marketing-installateurs", "Installateurs"],
                ["/online-marketing-tegelbedrijven", "Tegelbedrijven"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} style={{ display: "inline-block", padding: "10px 18px", borderRadius: "999px", border: "1px solid oklch(65% 0.09 75)", color: "oklch(85% 0.05 75)", textDecoration: "none", fontWeight: 600 }}>
                    Online marketing voor {label.toLowerCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "32px",
              marginTop: "8px",
            }}
          >
            {blogPosts.map((post, i) => (
              <ScrollReveal key={post.slug} delay={((i % 3) + 1) as 1 | 2 | 3 | 4}>
                <article
                  style={{
                    backgroundColor: "oklch(12% 0 0)",
                    borderRadius: "12px",
                    padding: "32px",
                    border: "1px solid oklch(20% 0 0)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    height: "100%",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "oklch(65% 0.09 75)",
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    {post.datum}
                  </span>
                  <h2
                    style={{
                      fontSize: "clamp(1.1rem, 2.5vw, 1.3rem)",
                      fontWeight: 700,
                      color: "oklch(95% 0 0)",
                      lineHeight: "1.35",
                      margin: 0,
                    }}
                  >
                    {post.titel}
                  </h2>
                  <p
                    style={{
                      color: "oklch(68% 0 0)",
                      fontSize: "0.95rem",
                      lineHeight: "1.65",
                      margin: 0,
                      flex: 1,
                    }}
                  >
                    {post.samenvatting}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      color: "oklch(65% 0.09 75)",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      textDecoration: "none",
                      marginTop: "auto",
                    }}
                  >
                    Lees meer {arrowIcon}
                  </Link>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-section__glow cta-section__glow--1" aria-hidden="true" />
        <div className="cta-section__glow cta-section__glow--2" aria-hidden="true" />
        <div className="container">
          <ScrollReveal>
            <div className="cta-inner">
              <span className="section-label section-label--blue">Klaar om te starten?</span>
              <h2 className="cta-title">Laten we kennismaken</h2>
              <p className="cta-subtitle">
                Plan een gratis strategiegesprek en ontdek wat Groeimaten voor jouw bedrijf kan betekenen.
              </p>
              <Link href="/afspraak" className="btn btn--blue btn--xl">
                Plan je gratis gesprek
                {arrowIcon}
              </Link>
              <p className="cta-disclaimer">Geen verplichtingen. Wel eerlijk advies.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
