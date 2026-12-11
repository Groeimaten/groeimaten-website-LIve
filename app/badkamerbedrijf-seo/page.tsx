import type { Metadata } from "next"
import Link from "next/link"
import ScrollReveal from "@/components/ScrollReveal"
import AuthorBlock from "@/components/AuthorBlock"
import { ORG_ID } from "@/lib/entity"

export const metadata: Metadata = {
  title: "SEO voor badkamerbedrijven: gevonden op badkamerrenovatie in je regio",
  description:
    "SEO voor badkamerbedrijven: gevonden worden door klanten die zoeken op badkamerrenovatie of een nieuwe badkamer in je regio, in Google en in AI-zoekmachines. Zo pak je het aan.",
  alternates: {
    canonical: "https://groeimaten.com/badkamerbedrijf-seo",
  },
  openGraph: {
    title: "SEO voor badkamerbedrijven: gevonden op badkamerrenovatie in je regio",
    description:
      "Groeimaten verzorgt SEO voor badkamerbedrijven. Gevonden worden door koopklare klanten die zoeken naar badkamerrenovatie.",
    url: "https://groeimaten.com/badkamerbedrijf-seo",
  },
}

const arrowIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const checkIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO voor Badkamerbedrijven",
  provider: { "@id": ORG_ID },
  description:
    "SEO voor badkamerbedrijven: lokale en nationale zichtbaarheid voor keuken- en sanitairbedrijven in Nederland.",
  areaServed: { "@type": "Country", name: "Nederland" },
  url: "https://groeimaten.com/badkamerbedrijf-seo",
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://groeimaten.com" },
    {
      "@type": "ListItem",
      position: 2,
      name: "SEO voor badkamerbedrijven",
      item: "https://groeimaten.com/badkamerbedrijf-seo",
    },
  ],
}

const kortAntwoord =
  "SEO voor een keuken- of badkamerbedrijf draait om pagina's die elk één zoekvraag beantwoorden: per dienst, per plaats en per project. Bij Stoop Keukens groeide het aantal zoekopdrachten zonder merknaam in de top 10 van 0 in september 2025 naar 127 in november 2026."

const paginaTypes: [string, string, string][] = [
  ["Dienstpagina", "badkamer renoveren, inbouwkeuken laten plaatsen", "Wat je levert, voor wie, hoe het traject loopt en een directe link naar een afspraak"],
  ["Plaatspagina", "badkamerbedrijf Purmerend, keukenzaak Alphen", "De plaats en de omliggende kernen in je werkgebied, met projecten uit die regio"],
  ["Projectpagina", "voorbeelden inloopdouche, keuken met kookeiland", "Eigen foto's van uitgevoerd werk met materiaal, maten en plaats"],
  ["Showroompagina", "badkamer showroom, keukenshowroom in de buurt", "Adres, openingstijden en hoe je een afspraak maakt, gelijk aan je Google-bedrijfsprofiel"],
  ["Vraagpagina", "wat kost een nieuwe badkamer", "Eén vraag, bovenaan een kort antwoord, daaronder de uitleg en een FAQ"],
]

const stoopRijen: [string, string, string][] = [
  ["Vertoningen in Google", "630", "6.568"],
  ["Klikken uit Google", "11", "69"],
  ["Verschillende zoekopdrachten", "31", "265"],
  ["Zoekopdrachten zonder merknaam in de top 10", "0", "127"],
]

const faqs = [
  {
    q: "Wat is SEO voor een keuken- of badkamerbedrijf?",
    a: "SEO is ervoor zorgen dat je bedrijf in Google en in AI-zoekmachines verschijnt als iemand zoekt op een nieuwe keuken of badkamer in jouw regio. Bij een keuken- of badkamerbedrijf gaat het vooral om dienstpagina's, pagina's per plaats, projectpagina's met eigen foto's en een volledig Google-bedrijfsprofiel.",
  },
  {
    q: "Hoe lang duurt het voordat SEO resultaat oplevert?",
    a: "Reken in maanden, niet in weken. Bij Stoop Keukens zaten er zes maanden tussen de eerste volledige meetmaand (september 2025, 11 klikken) en de beste maand tot nu toe (maart 2026, 122 klikken). Meta Ads en Google Ads leveren sneller aanvragen op; SEO bouwt een ingang op die blijft.",
  },
  {
    q: "Welke pagina's heeft een badkamerbedrijf nodig om gevonden te worden?",
    a: "Minimaal een pagina per dienst die je wilt verkopen, een pagina per plaats in je werkgebied, projectpagina's met eigen foto's en een showroompagina met dezelfde gegevens als je Google-bedrijfsprofiel. Elke pagina richt zich op één zoekvraag, zodat je eigen pagina's niet met elkaar concurreren.",
  },
  {
    q: "Is SEO voor een keukenzaak anders dan voor een badkamerbedrijf?",
    a: "De aanpak is hetzelfde, de zoekwoorden verschillen per bedrijf en per regio. Daarom maken we per bedrijf een eigen lijst met zoekwoorden op basis van Search Console: de zoekopdrachten waarop de site al verschijnt, gecombineerd met de diensten waar het bedrijf aan verdient en de plaatsen in het werkgebied.",
  },
  {
    q: "Waarom stijgen de vertoningen terwijl de klikken achterblijven?",
    a: "Omdat de site op veel meer zoekopdrachten verschijnt, maar op een deel daarvan nog lager dan plek 10. Bij Stoop Keukens stegen de vertoningen tussen september 2025 en november 2026 van 630 naar 6.568, terwijl de klikken in november 2026 met 69 onder de piek van maart lagen. De volgende stap is dan titels en pagina's aanscherpen voor de zoekopdrachten die al dichtbij de top staan.",
  },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://groeimaten.com/badkamerbedrijf-seo",
  name: "SEO voor badkamerbedrijven",
  description: kortAntwoord,
  dateModified: "2026-12-11",
  inLanguage: "nl-NL",
  publisher: { "@id": ORG_ID },
}

const proseStyle = { color: "oklch(78% 0 0)", lineHeight: 1.75, fontSize: "1.02rem" } as const
const h2Style = { color: "oklch(95% 0 0)", fontSize: "1.6rem", fontWeight: 600, margin: "48px 0 12px" } as const
const linkStyle = { color: "oklch(72% 0.09 75)" } as const
const thStyle = { textAlign: "left" as const, padding: "10px 12px", borderBottom: "1px solid oklch(30% 0 0)", color: "oklch(92% 0 0)", fontWeight: 600 }
const tdStyle = { padding: "10px 12px", borderBottom: "1px solid oklch(22% 0 0)", verticalAlign: "top" as const }

export default function BadkamerbedrijfSeoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />

      <section className="page-hero page-hero--split">
        <div className="page-hero__glow page-hero__glow--1" aria-hidden="true" />
        <div className="page-hero__glow page-hero__glow--2" aria-hidden="true" />
        <div className="container">
          <div className="page-hero__inner">
            <ScrollReveal>
              <div className="page-hero__content">
                <span className="section-label">SEO voor de sanitairbranche</span>
                <h1 className="page-hero__title">
                  SEO voor badkamerbedrijven:
                  <br />
                  <em>gevonden door koopklare klanten.</em>
                </h1>
                <p className="page-hero__subtitle">
                  Mensen die zoeken op &ldquo;badkamerrenovatie [stad]&rdquo; zijn klaar om te investeren.
                  Groeimaten zorgt dat jij er staat op het moment dat ze zoeken.
                </p>
                <p className="page-hero__subtitle" style={{ fontSize: "1rem", marginTop: "16px" }}>
                  <strong>Kort antwoord:</strong> {kortAntwoord}
                </p>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "28px" }}>
                  <Link href="/afspraak" className="btn btn--blue btn--lg">
                    Gratis SEO-check {arrowIcon}
                  </Link>
                  <Link href="/diensten#seo" className="btn btn--ghost btn--lg">
                    Meer over SEO
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="service-detail">
        <div className="container">
          <div className="service-detail__inner">
            <ScrollReveal>
              <div className="service-detail__content">
                <span className="section-label">Wat wij doen</span>
                <h2 className="section-title section-title--white">
                  SEO voor badkamerbedrijven die structureel willen groeien
                </h2>
                <p>
                  SEO voor badkamerbedrijven is anders dan generieke SEO. Klanten oriënteren lokaal en
                  regionaal, het koopproces duurt weken tot maanden, en vertrouwen is cruciaal voordat
                  iemand een afspraak maakt. Wij kennen die dynamiek en passen onze aanpak daar op aan.
                </p>
                <p>
                  Onze SEO voor badkamerbedrijven richt zich op de zoekwoorden die ertoe doen: lokale
                  zoekopdrachten per stad en regio, service-specifieke termen en merknamen. Geen generieke
                  teksten, maar content die aansluit bij wat jouw klant typt in de zoekbalk.
                </p>

                <div className="service-features">
                  <div className="service-feature">
                    <div className="service-feature__icon" aria-hidden="true">{checkIcon}</div>
                    <div>
                      <h3>Lokale SEO per stad en regio</h3>
                      <p>
                        Zichtbaar in Google voor &ldquo;badkamerbedrijf [jouw stad]&rdquo; en alle
                        omliggende plaatsen in jouw werkgebied.
                      </p>
                    </div>
                  </div>
                  <div className="service-feature">
                    <div className="service-feature__icon" aria-hidden="true">{checkIcon}</div>
                    <div>
                      <h3>Google Mijn Bedrijf optimalisatie</h3>
                      <p>
                        Een volledig en actief GMB-profiel dat bovenaan staat in de lokale zoekresultaten
                        en Maps.
                      </p>
                    </div>
                  </div>
                  <div className="service-feature">
                    <div className="service-feature__icon" aria-hidden="true">{checkIcon}</div>
                    <div>
                      <h3>Technische SEO en snelheid</h3>
                      <p>
                        Een snelle, technisch correcte website is de basis. We zorgen dat Google jouw
                        website goed kan lezen en indexeren.
                      </p>
                    </div>
                  </div>
                  <div className="service-feature">
                    <div className="service-feature__icon" aria-hidden="true">{checkIcon}</div>
                    <div>
                      <h3>AI-zoekoptimalisatie</h3>
                      <p>
                        Zichtbaar in ChatGPT, Gemini en Copilot. De toekomst van zoeken is nu, wij
                        bereiden jouw badkamerbedrijf voor.
                      </p>
                    </div>
                  </div>
                </div>

                <Link href="/afspraak" className="btn btn--blue btn--lg">
                  Plan een gratis SEO-gesprek {arrowIcon}
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              <div className="service-detail__visual">
                <div className="service-visual-card">
                  <div className="service-visual-card__glow" />
                  <div className="seo-ranking">
                    <div className="seo-ranking__item seo-ranking__item--1">
                      <span className="seo-rank">#1</span>
                      <span className="seo-term">badkamerbedrijf amsterdam</span>
                      <span className="seo-trend seo-trend--up">↑ 18</span>
                    </div>
                    <div className="seo-ranking__item seo-ranking__item--2">
                      <span className="seo-rank">#2</span>
                      <span className="seo-term">badkamerrenovatie offerte</span>
                      <span className="seo-trend seo-trend--up">↑ 11</span>
                    </div>
                    <div className="seo-ranking__item seo-ranking__item--3">
                      <span className="seo-rank">#1</span>
                      <span className="seo-term">nieuwe badkamer laten plaatsen</span>
                      <span className="seo-trend seo-trend--up">↑ 14</span>
                    </div>
                    <div className="seo-ranking__item">
                      <span className="seo-rank">#3</span>
                      <span className="seo-term">badkamer showroom den haag</span>
                      <span className="seo-trend seo-trend--up">↑ 9</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section style={{ padding: "64px 0" }}>
        <div className="container" style={{ maxWidth: "860px" }}>
          <div style={proseStyle}>
            <h2 style={{ ...h2Style, marginTop: 0 }}>Welke pagina&apos;s een keuken- of badkamerbedrijf nodig heeft</h2>
            <p>
              Google toont bij een zoekopdracht de pagina die de vraag het best beantwoordt, niet de beste website. Een
              keuken- of badkamerbedrijf met alleen een homepage en een contactpagina heeft daardoor maar een paar
              ingangen. Elke zoekvraag met koopintentie verdient een eigen pagina. Dit zijn de vijf paginatypes waar een
              SEO-aanpak voor deze branche op rust:
            </p>
            <div style={{ overflowX: "auto", margin: "20px 0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
                <caption style={{ textAlign: "left", marginBottom: "8px", color: "oklch(68% 0 0)" }}>
                  Paginatypes voor SEO bij een keuken- of badkamerbedrijf
                </caption>
                <thead>
                  <tr>
                    <th scope="col" style={thStyle}>Paginatype</th>
                    <th scope="col" style={thStyle}>Voorbeeld van een zoekopdracht</th>
                    <th scope="col" style={thStyle}>Wat er op de pagina moet</th>
                  </tr>
                </thead>
                <tbody>
                  {paginaTypes.map(([type, voorbeeld, inhoud]) => (
                    <tr key={type}>
                      <th scope="row" style={{ ...tdStyle, color: "oklch(90% 0 0)", textAlign: "left" }}>{type}</th>
                      <td style={tdStyle}>{voorbeeld}</td>
                      <td style={tdStyle}>{inhoud}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Eén pagina per zoekvraag is de regel. Staan er twee pagina&apos;s op dezelfde vraag, dan concurreren ze met
              elkaar en verliezen ze vaak allebei. Voor AI-zoekmachines zoals ChatGPT en Google AI Overviews zetten we
              bovenaan elke pagina een kort antwoord dat los te citeren is, zoals bovenaan deze pagina.
            </p>

            <h2 style={h2Style}>Wat SEO opleverde bij een keukenzaak: Stoop Keukens</h2>
            <p>
              Stoop Keukens is een keukenbedrijf met showroom. Naast Meta Ads verzorgt Groeimaten de website en de SEO.
              Dit zijn de Search Console-cijfers van september 2025, de eerste volledige meetmaand, tegenover november
              2026:
            </p>
            <div style={{ overflowX: "auto", margin: "20px 0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
                <caption style={{ textAlign: "left", marginBottom: "8px", color: "oklch(68% 0 0)" }}>
                  Stoop Keukens in Google, september 2025 tegenover november 2026
                </caption>
                <thead>
                  <tr>
                    <th scope="col" style={thStyle}>Meting</th>
                    <th scope="col" style={thStyle}>September 2025</th>
                    <th scope="col" style={thStyle}>November 2026</th>
                  </tr>
                </thead>
                <tbody>
                  {stoopRijen.map(([label, van, naar]) => (
                    <tr key={label}>
                      <th scope="row" style={{ ...tdStyle, color: "oklch(90% 0 0)", textAlign: "left" }}>{label}</th>
                      <td style={tdStyle}>{van}</td>
                      <td style={tdStyle}>{naar}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              De belangrijkste regel is de laatste. In september 2025 stond de site op geen enkele zoekopdracht zonder
              de bedrijfsnaam in de top 10. In november 2026 waren dat er 127. Dat zijn mensen die Stoop nog niet
              kenden en die zochten op een keuken, een showroom of een plaats.
            </p>
            <p>
              Er is ook een kanttekening. De beste maand tot nu toe was maart 2026, met 122 klikken. Daarna zakte het
              aantal klikken naar 69 in november, terwijl de vertoningen bleven stijgen. De site verschijnt op veel meer
              zoekopdrachten, maar op een deel daarvan nog onder plek 10, en de Google-update van 19 november 2026 speelde
              mee. Het grootste deel van de klikken komt nog via zoekopdrachten met de bedrijfsnaam. De volgende stap is
              dus de pagina&apos;s die net buiten de top 10 staan aanscherpen, niet meer pagina&apos;s maken.
            </p>
            <p style={{ fontSize: "0.88rem", color: "oklch(62% 0 0)" }}>
              Bron: Google Search Console via het Groeimaten-dashboard, volledige kalendermaanden, opgehaald 11 december
              2026. Alleen totalen. Zoekopdrachten = zoekopdrachten waarvoor Google de tekst toont; zeer zeldzame
              zoekopdrachten laat Google weg. Meer in de{" "}
              <Link href="/cases/stoop-keukens" style={linkStyle}>case Stoop Keukens</Link> en de{" "}
              <Link href="/cases/ter-haar-tegeltechniek" style={linkStyle}>case Ter Haar Tegeltechniek</Link>.
            </p>
            <p>
              SEO is één kanaal naast Meta Ads, Google Ads en de website. Hoe die samen naar showroomafspraken sturen, lees
              je op{" "}
              <Link href="/online-marketing-badkamerbedrijven" style={linkStyle}>online marketing voor badkamerbedrijven</Link>{" "}
              en{" "}
              <Link href="/online-marketing-keukenzaken" style={linkStyle}>online marketing voor keukenzaken</Link>.
            </p>

            <h2 style={h2Style}>Veelgestelde vragen over SEO voor keuken- en badkamerbedrijven</h2>
            {faqs.map((f) => (
              <div key={f.q} style={{ marginBottom: "20px" }}>
                <h3 style={{ color: "oklch(92% 0 0)", fontSize: "1.1rem", fontWeight: 600, margin: "0 0 6px" }}>{f.q}</h3>
                <p style={{ margin: 0 }}>{f.a}</p>
              </div>
            ))}

            <AuthorBlock authors={["thomas"]} updated="11 december 2026" />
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
              <h2 className="cta-title">Gratis SEO-analyse voor jouw badkamerbedrijf</h2>
              <p className="cta-subtitle">
                We bekijken je huidige vindbaarheid en vertellen je eerlijk wat er beter kan. Geen
                verplichtingen.
              </p>
              <Link href="/afspraak" className="btn btn--blue btn--xl">
                Plan een gratis gesprek {arrowIcon}
              </Link>
              <p className="cta-disclaimer">Geen verplichtingen. Wel eerlijk advies.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
