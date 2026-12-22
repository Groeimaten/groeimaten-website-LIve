import type { Metadata } from "next"
import Link from "next/link"
import ScrollReveal from "@/components/ScrollReveal"
import ReviewsMarquee from "@/components/ReviewsMarquee"
import AuthorBlock from "@/components/AuthorBlock"
import { ORG_ID } from "@/lib/entity"
import { CASES } from "@/lib/cases"

export const metadata: Metadata = {
  title: "Meer Showroomafspraken voor Keukenstudio's",
  description:
    "Meer kwalitatieve showroomafspraken per maand voor keukenstudio's. Groeimaten genereert afspraken die ook echt opdagen, via gerichte advertenties en slimme kwalificatie.",
  alternates: {
    canonical: "https://groeimaten.com/meer-showroomafspraken",
  },
  openGraph: {
    title: "Meer Showroomafspraken voor Keukenstudio's | Groeimaten",
    description:
      "Meer kwalitatieve showroomafspraken per maand. Groeimaten is specialist voor keukenstudio's.",
    url: "https://groeimaten.com/meer-showroomafspraken",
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
  name: "Meer showroomafspraken voor keukenstudio's",
  provider: { "@id": ORG_ID },
  description:
    "Groeimaten helpt keukenstudio's meer kwalitatieve showroomafspraken te genereren via Meta Ads, Google Ads en slimme kwalificatiefunnels.",
  areaServed: { "@type": "Country", name: "Nederland" },
  url: "https://groeimaten.com/meer-showroomafspraken",
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://groeimaten.com" },
    { "@type": "ListItem", position: 2, name: "Meer showroomafspraken", item: "https://groeimaten.com/meer-showroomafspraken" },
  ],
}


// Verdieping 2026-12-22: van aanvraag naar showroomafspraak, berekend uit de publieke cases in lib/cases.ts.
const kortAntwoord =
  "Meer showroomafspraken krijg je door drie dingen tegelijk te regelen: advertenties die koopklare mensen in je regio bereiken, elke aanvraag snel nabellen en alleen bevestigde afspraken inplannen. Bij vier keuken- en badkamerklanten van Groeimaten waren 7 tot 21 aanvragen nodig voor één afspraak, afhankelijk van segment, regio en product."

const fmt1 = (n: number) => n.toLocaleString("nl-NL", { minimumFractionDigits: 1, maximumFractionDigits: 1 })

const trechterSlugs = ["stoop-keukens", "marquardt-kuchen-amersfoort", "bakker-tegels-en-badkamers", "grando-keukens-hazerswoude"]

const trechter = trechterSlugs.flatMap((slug) => {
  const c = CASES.find((x) => x.slug === slug)
  if (!c || !c.meta) return []
  const m = c.meta
  return [
    {
      slug: c.slug,
      naam: c.naam,
      periode: m.periode,
      aanvragen: m.aanvragen,
      afspraken: m.afspraken,
      perAfspraak: fmt1(m.aanvragen / m.afspraken),
      pctAfspraak: fmt1((m.afspraken / m.aanvragen) * 100),
      nieuweKlanten: m.nieuweKlanten,
    },
  ]
})

const faqs = [
  {
    q: "Hoeveel aanvragen heb je nodig voor één showroomafspraak?",
    a: "Bij de vier publieke cases van Groeimaten lag dat tussen 6,9 en 20,9 aanvragen per afspraak. Stoop Keukens kwam op 312 aanvragen en 45 showroombezoeken, Grando Keukens op 293 aanvragen en 14 afspraken. Reken voor je eigen planning dus niet met één vast getal, maar met je eigen verhouding na de eerste maanden.",
  },
  {
    q: "Waarom verschilt die verhouding zo per keuken- of badkamerzaak?",
    a: "De vier cases verschillen op punten die je zelf ook herkent. Marquardt Küchen zit in het hoogsegment, Grando Keukens in een regio met veel keukenzaken dicht op elkaar, Bakker Tegels en Badkamers verkoopt badkamers in plaats van keukens en Stoop Keukens draait het langst mee. Welke factor het zwaarst weegt, verschilt per zaak; daarom meten we het per klant.",
  },
  {
    q: "Wat kost een showroomafspraak via advertenties?",
    a: "Groeimaten publiceert geen vaste tarieven. Wat wel publiek is: bij Stoop Keukens kostte een showroombezoek 177 euro aan advertentiebudget, bij Bakker Tegels en Badkamers komt het uit op ongeveer 358 euro per afspraak (4.292 euro budget voor 12 afspraken). Wat het in jouw regio kost, rekenen we door in het gesprek.",
  },
  {
    q: "Hoeveel showroomafspraken worden een klant?",
    a: "Bij Stoop Keukens werden 45 showroombezoeken 13 nieuwe klanten, ongeveer 29 procent. Bij Bakker Tegels en Badkamers werden 12 afspraken 2 nieuwe klanten. Bij Marquardt Küchen en Grando Keukens heeft nog niet elke afspraak een uitkomst, dus daar is de verhouding nog niet definitief.",
  },
  {
    q: "Hoe snel komen de eerste showroomafspraken binnen?",
    a: "We zijn binnen 2 weken live. Wees in maand 1 realistisch: dan staan er meestal 0 tot 3 afspraken. Daarna bouwt het op, omdat de advertenties leren welke mensen echt een afspraak maken en de opvolging op elkaar ingespeeld raakt.",
  },
  {
    q: "Werkt dit ook voor badkamer- en tegelbedrijven?",
    a: "Ja. Bakker Tegels en Badkamers in Vlaardingen kreeg sinds april 2026 via Meta Ads 202 badkameraanvragen voor 21,25 euro per stuk, met 12 afspraken en 2 nieuwe klanten als resultaat. De aanpak is dezelfde: gerichte advertenties, snel nabellen en alleen bevestigde afspraken in de agenda.",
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
  name: "Meer showroomafspraken voor keuken- en badkamerzaken",
  url: "https://groeimaten.com/meer-showroomafspraken",
  description: kortAntwoord,
  dateModified: "2026-12-22",
  inLanguage: "nl-NL",
  publisher: { "@id": ORG_ID },
}

const proseStyle = { color: "oklch(78% 0 0)", lineHeight: 1.75, fontSize: "1.02rem" } as const
const h2Style = { color: "oklch(95% 0 0)", fontSize: "1.6rem", fontWeight: 600, margin: "48px 0 12px" } as const
const linkStyle = { color: "oklch(72% 0.09 75)" } as const
const thStyle = { textAlign: "left" as const, padding: "10px 12px", borderBottom: "1px solid oklch(30% 0 0)", color: "oklch(92% 0 0)", fontWeight: 600 }
const tdStyle = { padding: "10px 12px", borderBottom: "1px solid oklch(22% 0 0)", verticalAlign: "top" as const }

export default function MeerShowroomafsprakenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="page-hero page-hero--split">
        <div className="page-hero__glow page-hero__glow--1" aria-hidden="true" />
        <div className="page-hero__glow page-hero__glow--2" aria-hidden="true" />
        <div className="container">
          <div className="page-hero__inner">
            <ScrollReveal>
              <div className="page-hero__content">
                <span className="section-label">Meer afspraken</span>
                <h1 className="page-hero__title">
                  Meer showroomafspraken.
                  <br />
                  <em>Die ook echt opdagen.</em>
                </h1>
                <p className="page-hero__subtitle">
                  Het gaat niet om het aantal aanvragen. Het gaat om het aantal kwalitatieve showroomafspraken per maand. Groeimaten bouwt systemen die dat onderscheid maken. Daarom bellen we elke aanvraag zelf na en plannen we alleen bevestigde afspraken.
                </p>
                <p className="page-hero__subtitle" style={{ fontSize: "1rem", marginTop: "16px" }}>
                  <strong>Kort antwoord:</strong> {kortAntwoord}
                </p>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "28px" }}>
                  <Link href="/afspraak" className="btn btn--blue btn--lg">
                    Gratis strategiegesprek {arrowIcon}
                  </Link>
                  <Link href="/cases" className="btn btn--ghost btn--lg">
                    Bekijk cases
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* REVIEWS: hoog op de pagina */}
      <ReviewsMarquee />

      <section className="service-detail">
        <div className="container">
          <div className="service-detail__inner">
            <ScrollReveal>
              <div className="service-detail__content">
                <span className="section-label">Hoe het werkt</span>
                <h2 className="section-title section-title--white">
                  Van aanvraag naar showroomafspraak die opdaagt
                </h2>
                <p>
                  Veel keukenstudio&apos;s hebben hetzelfde probleem: er komen aanvragen binnen maar een groot deel verschijnt niet in de showroom. Of de mensen die komen zijn nog lang niet klaar om te kopen. Dat kost tijd, geld en energie.
                </p>
                <p>
                  Groeimaten lost dit op met een combinatie van gerichte advertenties, kwalificatie voor de afspraak en geautomatiseerde opvolging. Alleen aanvragers die voldoen aan jouw criteria komen in jouw agenda. En die weten ook waarom ze komen.
                  De basis daarvoor is een website die bezoekers naar een afspraak leidt, zie{" "}
                  <Link href="/blog/website-laten-maken-keukenbedrijf" style={{ color: "oklch(65% 0.09 75)" }}>
                    website laten maken als keukenbedrijf
                  </Link>
                  .
                </p>

                <div className="service-features">
                  <div className="service-feature">
                    <div className="service-feature__icon" aria-hidden="true">{checkIcon}</div>
                    <div>
                      <h3>Kwalificerende funnel</h3>
                      <p>
                        Aanvragers beantwoorden kwalificatievragen voor de afspraak. Slechte leads haken af, goede leads staan in jouw agenda.
                      </p>
                    </div>
                  </div>
                  <div className="service-feature">
                    <div className="service-feature__icon" aria-hidden="true">{checkIcon}</div>
                    <div>
                      <h3>Geautomatiseerde opvolging</h3>
                      <p>
                        Bevestigingen, herinneringen en follow-ups via SMS en e-mail, zodat afspraken ook echt doorgaan.
                      </p>
                    </div>
                  </div>
                  <div className="service-feature">
                    <div className="service-feature__icon" aria-hidden="true">{checkIcon}</div>
                    <div>
                      <h3>Meta en Google Ads</h3>
                      <p>
                        Gerichte advertenties op het juiste moment voor mensen met de juiste koopintentie in jouw regio.
                      </p>
                    </div>
                  </div>
                  <div className="service-feature">
                    <div className="service-feature__icon" aria-hidden="true">{checkIcon}</div>
                    <div>
                      <h3>Maandelijkse rapportage</h3>
                      <p>
                        Inzicht in het aantal afspraken, het opkomstpercentage en de kosten per kwalitatieve afspraak.
                      </p>
                    </div>
                  </div>
                </div>

                <Link href="/afspraak" className="btn btn--blue btn--lg">
                  Plan een gratis strategiegesprek {arrowIcon}
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              <div className="service-detail__visual">
                <div className="service-visual-card">
                  <div className="service-visual-card__glow" />
                  <div className="service-visual-card__stat">
                    <span className="service-visual-card__number">35x</span>
                    <span className="service-visual-card__label">ROAS bij Stoop Keukens</span>
                  </div>
                  <div className="service-visual-card__bar">
                    <div className="bar" style={{ width: "90%" }} />
                  </div>
                  <div className="service-visual-card__stat">
                    <span className="service-visual-card__number">13</span>
                    <span className="service-visual-card__label">Nieuwe klanten uit ads (Stoop Keukens)</span>
                  </div>
                  <div className="service-visual-card__bar bar--green">
                    <div className="bar" style={{ width: "92%" }} />
                  </div>
                  <div className="service-visual-card__stat">
                    <span className="service-visual-card__number">100+</span>
                    <span className="service-visual-card__label">Afspraken gegenereerd</span>
                  </div>
                  <div className="service-visual-card__bar">
                    <div className="bar" style={{ width: "100%" }} />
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
            <h2 style={{ ...h2Style, marginTop: 0 }}>Hoeveel aanvragen worden een showroomafspraak?</h2>
            <p>
              De vraag die elke keuken- of badkamerzaak stelt, is niet hoeveel aanvragen een campagne oplevert, maar
              hoeveel mensen er uiteindelijk in de showroom zitten. Die verhouding verschilt sterk per bedrijf. Hieronder
              staat hij voor de vier klanten waarvan de cijfers publiek op onze{" "}
              <Link href="/cases" style={linkStyle}>casepagina</Link> staan. Alle cijfers komen uit Meta Ads-campagnes met
              opvolging door ons eigen belteam; de verhoudingen hebben we zelf uit die cijfers berekend.
            </p>
            <div style={{ overflowX: "auto", margin: "20px 0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
                <caption style={{ textAlign: "left", marginBottom: "8px", color: "oklch(68% 0 0)" }}>
                  Van aanvraag naar afspraak bij vier klanten van Groeimaten (stand 27 september 2026)
                </caption>
                <thead>
                  <tr>
                    <th scope="col" style={thStyle}>Bedrijf</th>
                    <th scope="col" style={thStyle}>Periode</th>
                    <th scope="col" style={thStyle}>Aanvragen</th>
                    <th scope="col" style={thStyle}>Afspraken</th>
                    <th scope="col" style={thStyle}>Aanvragen per afspraak</th>
                    <th scope="col" style={thStyle}>Nieuwe klanten</th>
                  </tr>
                </thead>
                <tbody>
                  {trechter.map((r) => (
                    <tr key={r.slug}>
                      <th scope="row" style={{ ...tdStyle, color: "oklch(90% 0 0)", textAlign: "left" }}>
                        <Link href={`/cases/${r.slug}`} style={linkStyle}>{r.naam}</Link>
                      </th>
                      <td style={tdStyle}>{r.periode}</td>
                      <td style={tdStyle}>{r.aanvragen}</td>
                      <td style={tdStyle}>{r.afspraken} ({r.pctAfspraak}%)</td>
                      <td style={tdStyle}>{r.perAfspraak}</td>
                      <td style={tdStyle}>{r.nieuweKlanten}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Bij Marquardt Küchen en Grando Keukens heeft nog niet elke afspraak een uitkomst. Het aantal nieuwe klanten
              daar is dus een ondergrens, geen eindstand.
            </p>

            <h2 style={h2Style}>Wat de cijfers laten zien</h2>
            <ul style={{ paddingLeft: "20px", margin: "0 0 16px" }}>
              <li style={{ marginBottom: "8px" }}>
                <strong>Het verschil tussen zaken is groot.</strong> Stoop Keukens had 6,9 aanvragen nodig voor een
                showroombezoek, Grando Keukens 20,9. Een gemiddelde uit de branche zegt daarom weinig over jouw zaak.
              </li>
              <li style={{ marginBottom: "8px" }}>
                <strong>Goedkope aanvragen zijn niet automatisch goedkope afspraken.</strong> Grando Keukens had de laagste
                prijs per aanvraag (maximaal 14,65 euro), maar ook de meeste aanvragen per afspraak. Kijk daarom naar de kosten
                per afspraak en per klant, niet per aanvraag.
              </li>
              <li style={{ marginBottom: "8px" }}>
                <strong>De langst lopende case heeft de beste verhouding.</strong> Stoop Keukens loopt sinds augustus 2025 en
                haalt 14,4 procent van de aanvragen naar de showroom. Of dat door de looptijd komt, is met vier cases niet te
                bewijzen; het is wel wat we per klant blijven meten.
              </li>
            </ul>

            <h2 style={h2Style}>Waar showroomafspraken weglekken</h2>
            <p>
              Tussen een ingevuld formulier en iemand aan je tafel zitten drie momenten waarop het mis kan gaan. Op elk
              moment werkt een andere maatregel:
            </p>
            <ol style={{ paddingLeft: "20px", margin: "0 0 16px" }}>
              <li style={{ marginBottom: "8px" }}>
                <strong>De advertentie trekt de verkeerde mensen.</strong> Een actie of korting levert veel aanvragen van
                mensen die nog rondkijken. Een advertentie over een compleet project trekt minder, maar betere aanvragen.
              </li>
              <li style={{ marginBottom: "8px" }}>
                <strong>De aanvraag wordt te laat opgevolgd.</strong> Wie een dag moet wachten op een telefoontje, heeft
                vaak al bij een andere zaak gekeken. Daarom belt ons belteam elke aanvraag snel na en checkt het of er echt
                een project, een budget en een planning is.
              </li>
              <li style={{ marginBottom: "8px" }}>
                <strong>De afspraak staat, maar de klant komt niet.</strong> Een bevestiging en herinneringen per sms en
                e-mail voor de afspraak zorgen dat de afspraak ook echt doorgaat.
              </li>
            </ol>
            <p>
              Hoe dit per niche uitpakt, lees je op{" "}
              <Link href="/online-marketing-keukenzaken" style={linkStyle}>online marketing voor keukenzaken</Link>,{" "}
              <Link href="/online-marketing-badkamerbedrijven" style={linkStyle}>online marketing voor badkamerbedrijven</Link>{" "}
              en{" "}
              <Link href="/online-marketing-tegelbedrijven" style={linkStyle}>online marketing voor tegelbedrijven</Link>.
            </p>

            <h2 style={h2Style}>Veelgestelde vragen over meer showroomafspraken</h2>
            {faqs.map((f) => (
              <div key={f.q} style={{ marginBottom: "20px" }}>
                <h3 style={{ color: "oklch(92% 0 0)", fontSize: "1.1rem", fontWeight: 600, margin: "0 0 6px" }}>{f.q}</h3>
                <p style={{ margin: 0 }}>{f.a}</p>
              </div>
            ))}

            <AuthorBlock authors={["jelle"]} updated="22 december 2026" />
          </div>
        </div>
      </section>

      <section className="service-detail service-detail--alt">
        <div className="container">
          <ScrollReveal>
            <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
              <span className="section-label">Resultaat</span>
              <h2 className="section-title section-title--white">
                Voorspelbare groei in plaats van toevallig druk zijn
              </h2>
              <p style={{ color: "oklch(68% 0 0)", lineHeight: "1.75", marginBottom: "24px" }}>
                Een keukenstudio die structureel twaalf kwalitatieve showroomafspraken per maand heeft, groeit anders dan een studio die afhankelijk is van mond-tot-mondreclame. Groeimaten bouwt het systeem dat die voorspelbaarheid geeft.
              </p>
              <Link href="/afspraak" className="btn btn--blue btn--lg">
                Plan een gratis strategiegesprek {arrowIcon}
              </Link>
              <p style={{ color: "oklch(50% 0 0)", fontSize: "0.85rem", marginTop: "12px" }}>
                Geen verplichtingen. Wel eerlijk advies.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
