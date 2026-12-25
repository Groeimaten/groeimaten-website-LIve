import type { Metadata } from "next"
import Link from "next/link"
import ScrollReveal from "@/components/ScrollReveal"
import AuthorBlock from "@/components/AuthorBlock"
import { CASES } from "@/lib/cases"

export const metadata: Metadata = {
  title: "Meer aanvragen keukenstudio: waar laat je ze liggen?",
  description:
    "We bekeken 12 homepages van keukenzaken en rekenden door wat meer oplevert: een betere website of betere opvolging. Met rekentabel.",
  alternates: {
    canonical: "https://groeimaten.com/blog/meer-aanvragen-keukenstudio",
  },
  openGraph: {
    title: "Meer aanvragen voor je keukenstudio: drie plekken waar je winst pakt",
    description:
      "Waar keukenstudio's de meeste winst pakken als het gaat om meer aanvragen en showroomafspraken.",
    url: "https://groeimaten.com/blog/meer-aanvragen-keukenstudio",
  },
}

const arrowIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://groeimaten.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://groeimaten.com/blog" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Meer aanvragen keukenstudio",
      item: "https://groeimaten.com/blog/meer-aanvragen-keukenstudio",
    },
  ],
}

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Meer aanvragen voor je keukenstudio: drie plekken waar je winst pakt",
  description:
    "Waar keukenstudio's de meeste winst pakken als het gaat om meer aanvragen en showroomafspraken.",
  author: { "@type": "Person", "@id": "https://groeimaten.com/over-ons/thomas-ghobadi#person", name: "Thomas Ghobadi", url: "https://groeimaten.com/over-ons/thomas-ghobadi", sameAs: "https://www.linkedin.com/in/thomasghobadi/" },
  publisher: { "@type": "Organization", "@id": "https://groeimaten.com/#organization", name: "Groeimaten", url: "https://groeimaten.com" },
  datePublished: "2026-08-10",
  dateModified: "2026-12-25",
  url: "https://groeimaten.com/blog/meer-aanvragen-keukenstudio",
}

// Rekentabel: 2.000 bezoekers per maand is een rekenvoorbeeld. De verhouding van aanvraag naar afspraak komt uit
// de publieke casecijfers in lib/cases.ts (stand 27 september 2026): de hoogste en de laagste van de vier cases.
const VERHOUDINGEN = CASES.flatMap((c) => (c.meta ? [c.meta.afspraken / c.meta.aanvragen] : []))
const HOOGSTE = Math.max(...VERHOUDINGEN)
const LAAGSTE = Math.min(...VERHOUDINGEN)
const komma = (n: number) => n.toFixed(1).replace(".", ",")
const SCENARIOS = [
  { naam: "Website 0,8 procent, hoge verhouding", aanvragen: 16, verhouding: HOOGSTE },
  { naam: "Website 0,8 procent, lage verhouding", aanvragen: 16, verhouding: LAAGSTE },
  { naam: "Website 1,6 procent, lage verhouding", aanvragen: 32, verhouding: LAAGSTE },
  { naam: "Website 1,6 procent, hoge verhouding", aanvragen: 32, verhouding: HOOGSTE },
].map((r) => ({ ...r, perAfspraak: komma(1 / r.verhouding), afspraken: komma(r.aanvragen * r.verhouding) }))

// Eigen telling op 25 december 2026: de ruwe HTML van de homepage van 12 Nederlandse keukenzaken.
const HOMEPAGES = [
  ["Knop voor een afspraak of adviesgesprek", "12 van de 12"],
  ["Een keukenontwerp, zelf online of gratis in 3D", "9 van de 12"],
  ["Magazine, brochure of inspiratieboek aanvragen", "9 van de 12"],
  ["Het woord vrijblijvend", "5 van de 12"],
  ["Offerte van een ander laten checken of vergelijken", "4 van de 12"],
  ["Telefoonnummer waarop je direct kunt klikken", "4 van de 12"],
]

const faqs = [
  {
    q: "Hoe krijg je meer aanvragen voor je keukenstudio?",
    a: "Begin met tellen: bezoekers, aanvragen en afspraken per maand. Komen er weinig aanvragen uit veel bezoekers, pak dan de website aan. Komen er weinig afspraken uit veel aanvragen, pak dan de opvolging aan. Bij vier klanten van Groeimaten waren 6,9 tot 20,9 aanvragen nodig voor één afspraak (stand 27 september 2026).",
  },
  {
    q: "Hoeveel aanvragen haalt een keukenstudio uit 2.000 bezoekers?",
    a: "Dat hangt af van het conversiepercentage: het deel van de bezoekers dat een aanvraag doet. Bij 0,8 procent zijn het er 16, bij 1,6 procent 32. Dit is een rekenvoorbeeld, geen marktgemiddelde. Je eigen percentage bereken je door het aantal aanvragen van een maand te delen door het aantal bezoekers.",
  },
  {
    q: "Wat zet je op de homepage van een keukenstudio?",
    a: "Een afspraakknop, en daarnaast een kleinere stap voor wie nog niet zover is. Op 25 december 2026 hadden 12 van de 12 bekeken homepages van keukenzaken een afspraakknop. 11 van de 12 boden ook iets kleiners aan, zoals een magazine, een 3D-ontwerp of een offertecheck.",
  },
  {
    q: "Hoe snel moet je reageren op een keukenaanvraag?",
    a: "Binnen een uur. In Amerikaans onderzoek in Harvard Business Review (maart 2011) hadden bedrijven die binnen een uur contact zochten bijna zeven keer zo vaak een inhoudelijk gesprek als bedrijven die een uur later belden. Het gaat om meerdere branches, dus niet om keukenzaken alleen.",
  },
  {
    q: "Moet je eerst meer bezoekers halen of eerst je website verbeteren?",
    a: "Kijk eerst wat er met je huidige aanvragen gebeurt. In onze rekentabel leveren 16 aanvragen met een hoge verhouding 2,3 afspraken op, en 32 aanvragen met een lage verhouding 1,5. Extra bezoekers of een betere website betalen zich dus pas uit als de opvolging in de keukenzaak staat.",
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

const h2Style = { fontSize: "1.5rem", fontWeight: 700, marginBottom: "16px", marginTop: "48px" } as const
const pStyle = { lineHeight: "1.8", marginBottom: "20px" } as const
const linkStyle = { color: "oklch(72% 0.09 75)" } as const
const thStyle = { textAlign: "left", padding: "10px 12px", borderBottom: "1px solid oklch(30% 0 0)", color: "oklch(92% 0 0)" } as const
const tdStyle = { padding: "10px 12px", borderBottom: "1px solid oklch(20% 0 0)", verticalAlign: "top" } as const
const noteStyle = { fontSize: "0.85rem", color: "oklch(65% 0 0)", marginTop: "8px", lineHeight: "1.6" } as const

export default function BlogMeerAanvragenKeukenstudioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="page-hero page-hero--split" style={{ paddingBottom: "48px" }}>
        <div className="page-hero__glow page-hero__glow--1" aria-hidden="true" />
        <div className="page-hero__glow page-hero__glow--2" aria-hidden="true" />
        <div className="container">
          <div style={{ maxWidth: "780px", paddingTop: "120px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
              <Link href="/blog" style={{ color: "oklch(65% 0.09 75)", textDecoration: "none", fontSize: "0.85rem" }}>
                Blog
              </Link>
              <span style={{ color: "oklch(45% 0 0)", fontSize: "0.85rem" }}>›</span>
              <span style={{ color: "oklch(55% 0 0)", fontSize: "0.85rem" }}>Meer aanvragen keukenstudio</span>
            </div>
            <span className="section-label">Keukenmarketing</span>
            <h1
              className="page-hero__title"
              style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", lineHeight: "1.2", marginTop: "12px" }}
            >
              Meer aanvragen voor je keukenstudio: drie plekken waar je winst pakt
            </h1>
            <p className="page-hero__subtitle" style={{ marginTop: "20px" }}>
              De meeste keukenstudio&apos;s kijken naar hun aantal bezoekers als er te weinig aanvragen binnenkomen. Vaak gaat het pas daarna mis: op de website, of nadat iemand het formulier heeft ingevuld.
            </p>
          <p style={{ color: "oklch(55% 0 0)", fontSize: "0.88rem", marginTop: "12px" }}>
            Thomas Ghobadi · 10 augustus 2026 · bijgewerkt 25 december 2026 · 7 min lezen
          </p>
          </div>
        </div>
      </section>

      <section style={{ padding: "0 0 80px" }}>
        <div className="container">
          <div style={{ maxWidth: "720px" }}>

            <div
              style={{
                backgroundColor: "oklch(14% 0 0)",
                borderLeft: "3px solid oklch(65% 0.09 75)",
                borderRadius: "8px",
                padding: "20px 24px",
                marginBottom: "32px",
              }}
            >
              <p style={{ margin: 0 }}>
                <strong style={{ color: "oklch(92% 0 0)" }}>Kort antwoord:</strong> meer aanvragen voor je keukenstudio haal je uit beter verkeer, een website met een kleine eerste stap en snelle opvolging. Meet eerst waar je verliest: bij vier klanten van Groeimaten waren 6,9 tot 20,9 aanvragen nodig voor één afspraak (stand 27 september 2026).
              </p>
            </div>
            <p style={pStyle}>
              <strong>In het kort</strong>
            </p>
            <ul style={{ paddingLeft: "20px" }}>
              <li>16 aanvragen waarvan er veel een afspraak worden, leveren in onze rekentabel meer op dan 32 waarvan er weinig een afspraak worden.</li>
              <li>Alle 12 homepages van keukenzaken die we bekeken hebben een afspraakknop. 11 bieden ook een kleinere stap.</li>
              <li>Maar 4 van de 12 hebben een telefoonnummer waarop je direct kunt klikken.</li>
              <li>Bel een aanvraag binnen een uur terug.</li>
            </ul>

            <h2 style={h2Style}>Wat levert meer op: een betere website of betere opvolging?</h2>
            <p style={pStyle}>
              Dat hangt af van waar je nu verliest. Een keukenstudio met 2.000 bezoekers per maand en een conversiepercentage van 0,8 procent krijgt 16 aanvragen. Bij 1,6 procent zijn het er 32. Dat lijkt een verdubbeling van je resultaat, maar een aanvraag is nog geen klant aan tafel.
            </p>
            <p style={pStyle}>
              Daarom rekenen we door tot de afspraak. Voor de stap van aanvraag naar afspraak gebruiken we de hoogste en de laagste verhouding uit onze vier publieke cases.
            </p>
            <div style={{ overflowX: "auto", marginTop: "24px", marginBottom: "8px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.98rem" }}>
                <caption style={{ textAlign: "left", paddingBottom: "8px" }}>Van 2.000 bezoekers naar showroomafspraken per maand</caption>
                <thead>
                  <tr>
                    <th scope="col" style={thStyle}>Situatie</th>
                    <th scope="col" style={thStyle}>Aanvragen</th>
                    <th scope="col" style={thStyle}>Aanvragen per afspraak</th>
                    <th scope="col" style={thStyle}>Afspraken</th>
                  </tr>
                </thead>
                <tbody>
                  {SCENARIOS.map((r) => (
                    <tr key={r.naam}>
                      <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 400 }}>{r.naam}</th>
                      <td style={tdStyle}>{r.aanvragen}</td>
                      <td style={tdStyle}>{r.perAfspraak}</td>
                      <td style={tdStyle}>{r.afspraken}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={noteStyle}>
              Rekenvoorbeeld. Bezoekers en conversiepercentage zijn gekozen getallen, geen marktgemiddelde. De verhoudingen komen uit onze <Link href="/cases" style={linkStyle}>cases</Link>, stand 27 september 2026. Die aanvragen kwamen uit Meta Ads. Een aanvraag via je eigen website kan anders uitpakken.
            </p>
            <p style={pStyle}>
              De verrassing zit in de eerste en de derde rij. De studio met de slechtere website houdt meer afspraken over dan de studio met de betere website, zolang een groter deel van de aanvragen een afspraak wordt. Wie alleen de website verdubbelt, verdubbelt ook het aantal mensen dat afhaakt.
            </p>
            <p style={pStyle}>
              De verhouding is niet alleen een kwestie van bellen. Regio, prijsklasse en het type aanvraag tellen mee. Per klant staat het uitgewerkt op de pagina over <Link href="/meer-showroomafspraken" style={linkStyle}>meer showroomafspraken</Link>.
            </p>

            <h2 style={h2Style}>Wat vragen andere keukenzaken op hun homepage?</h2>
            <p style={pStyle}>
              Allemaal een afspraak, en bijna allemaal ook iets kleiners. Op 25 december 2026 haalden we de homepage op van 12 Nederlandse keukenzaken, van landelijke ketens tot een zelfstandige studio, en telden we wat een bezoeker er kan doen.
            </p>
            <div style={{ overflowX: "auto", marginTop: "24px", marginBottom: "8px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.98rem" }}>
                <caption style={{ textAlign: "left", paddingBottom: "8px" }}>Wat 12 keukenzaken op hun homepage aanbieden</caption>
                <thead>
                  <tr>
                    <th scope="col" style={thStyle}>Op de homepage</th>
                    <th scope="col" style={thStyle}>Aantal</th>
                  </tr>
                </thead>
                <tbody>
                  {HOMEPAGES.map(([wat, aantal]) => (
                    <tr key={wat}>
                      <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 400 }}>{wat}</th>
                      <td style={tdStyle}>{aantal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={noteStyle}>
              Eigen telling in de broncode van de homepage, zonder JavaScript. Wat pas na het laden verschijnt, telt niet mee. Klanten van Groeimaten zitten er niet bij. Sommige ketens horen bij hetzelfde moederbedrijf, dus dit is een steekproef en geen marktonderzoek. Hoeveel aanvragen elke knop oplevert, is van buitenaf niet te zien.
            </p>
            <p style={pStyle}>
              Voor een zelfstandige keukenstudio zitten hier twee lessen in. Een afspraakknop onderscheidt je niet, want iedereen heeft er een. En wie nog aan het vergelijken is, krijgt bij de ketens een magazine of een 3D-ontwerp. Heb jij alleen een afspraakknop, dan vertrekt die bezoeker zonder dat je weet wie het was.
            </p>
            <p style={pStyle}>
              Je hebt daar geen ontwerpprogramma voor nodig. Aanbieden om een bestaande offerte na te kijken kan met een gewoon formulier. 4 van de 12 zaken doen dat. Zo iemand heeft al een offerte op zak en is dus dicht bij een keuze.
            </p>

            <h2 style={h2Style}>Welke bezoekers vragen echt een keuken aan?</h2>
            <p style={pStyle}>
              Mensen die zoeken op een aankoop, niet op een idee. Wie &ldquo;keuken inspiratie&rdquo; intypt, is aan het oriënteren. Wie &ldquo;keuken laten plaatsen offerte&rdquo; intypt, is veel verder. Betaal je in Google Ads voor allebei, dan zakt je conversiepercentage terwijl er met je website niets mis is.
            </p>
            <p style={pStyle}>
              Bekijk daarom elke maand het zoektermenrapport in Google Ads. Daar staat wat mensen echt intypten voordat ze klikten. Sluit termen uit die niets met een aankoop te maken hebben. Hoe je dat inricht, lees je bij <Link href="/keukenbedrijf-google-ads" style={linkStyle}>Google Ads voor keukenbedrijven</Link>.
            </p>

            <h2 style={h2Style}>Wat moet er op de website van een keukenstudio staan?</h2>
            <p style={pStyle}>
              Drie dingen: een reden om voor jou te kiezen, bewijs van klanten en een stap die past bij hoe ver iemand is. &ldquo;Al 20 jaar ervaring&rdquo; kan elke keukenzaak schrijven. Vertel liever wie de keuken inmeet, wie hem plaatst en wie je belt als er na de montage iets niet klopt.
            </p>
            <p style={pStyle}>
              Zet recensies naast de afspraakknop in plaats van op een aparte pagina, en noem de plaats en het soort keuken erbij. Schrijf bij de knop wat er gebeurt: hoe lang het gesprek duurt, wat iemand meeneemt en of het vrijblijvend is. Dat woord stond maar op 5 van de 12 homepages. Zorg ook dat je telefoonnummer op een mobiel aan te tikken is.
            </p>

            <h2 style={h2Style}>Hoe snel moet je een keukenaanvraag opvolgen?</h2>
            <p style={pStyle}>
              Binnen een uur. In{" "}
              <a href="https://hbr.org/2011/03/the-short-life-of-online-sales-leads" target="_blank" rel="noopener noreferrer" style={linkStyle}>onderzoek in Harvard Business Review</a>{" "}
              (maart 2011) hadden bedrijven die binnen een uur contact zochten bijna zeven keer zo vaak een inhoudelijk gesprek als bedrijven die het een uur later probeerden. Van 2.241 geteste Amerikaanse bedrijven reageerde 37 procent binnen een uur. 23 procent reageerde nooit.
            </p>
            <p style={pStyle}>
              Dat onderzoek is oud, Amerikaans en gaat over meer branches dan keukens. Neem dus niet het getal over, wel de richting. Stuur direct een automatische bevestiging en spreek af wie er belt, ook op zaterdag als de showroom vol staat.
            </p>

            <h2 style={h2Style}>Waar begin je als er te weinig aanvragen binnenkomen?</h2>
            <p style={pStyle}>
              Met drie getallen van de afgelopen drie maanden: bezoekers, aanvragen en afspraken. Daarna is de volgorde simpel.
            </p>
            <ol style={{ paddingLeft: "20px", lineHeight: "1.8", marginBottom: "20px" }}>
              <li><strong>Meer dan 20 aanvragen per afspraak?</strong> Dan zit je slechter dan drie van onze vier publieke cases. Begin bij de opvolging en bij de vragen in je formulier.</li>
              <li><strong>Rond de 7 aanvragen per afspraak?</strong> Dan loopt de opvolging. Nu loont het om de website te verbeteren.</li>
              <li><strong>Loopt allebei?</strong> Haal dan pas meer bezoekers binnen, met advertenties of via Google.</li>
            </ol>
            <p style={pStyle}>
              Controleer eerst wat je meet. Op onze eigen site telde Google Analytics tot december 2026 elke klik op de afspraakknop als resultaat, niet de geboekte afspraak. Dat zag er beter uit dan het was. Daarom hebben we in december 2026 een aparte meting voor de boeking ingebouwd. Kijk dus of jouw &ldquo;conversie&rdquo; een verzonden aanvraag is of alleen een klik.
            </p>

            <h2 style={h2Style}>Wanneer geldt dit niet?</h2>
            <p style={pStyle}>
              Krijg je maar een handvol aanvragen per maand, dan zegt een verhouding weinig. Eén afspraak meer of minder verandert dan alles. Kijk in dat geval per aanvraag wat er gebeurde. Overweeg je aanvragen in te kopen, bekijk dan eerst de rekensom in{" "}
              <Link href="/blog/leadgeneratie-keukenbranche" style={linkStyle}>leads kopen of zelf werven</Link>.
            </p>

            <h2 style={h2Style}>Veelgestelde vragen over meer aanvragen voor een keukenstudio</h2>
            {faqs.map((f) => (
              <div key={f.q} style={{ marginBottom: "24px" }}>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "8px" }}>{f.q}</h3>
                <p style={{ lineHeight: "1.8", margin: 0 }}>{f.a}</p>
              </div>
            ))}

            <ScrollReveal>
              <p style={{ ...pStyle, marginTop: "48px" }}>
                Groeimaten is een marketingbureau voor badkamer-, keuken-, sanitair-, installatie- en tegelbedrijven. Wat we voor keukenzaken doen, staat op de pagina over{" "}
                <Link href="/online-marketing-keukenzaken" style={linkStyle}>online marketing voor keukenzaken</Link>. Neem je drie getallen mee naar een gesprek, dan rekenen we ze samen door.
              </p>
              <div style={{ marginTop: "32px" }}>
                <Link
                  href="/afspraak"
                  className="btn btn--primary"
                  style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
                >
                  Plan een gratis gesprek {arrowIcon}
                </Link>
              </div>
            </ScrollReveal>

            <AuthorBlock authors={["thomas"]} />
          </div>
        </div>
      </section>
    </>
  )
}
