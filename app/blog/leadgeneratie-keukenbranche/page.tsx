import type { Metadata } from "next"
import Link from "next/link"
import AuthorBlock from "@/components/AuthorBlock"
import { CASES } from "@/lib/cases"

export const metadata: Metadata = {
  title: "Leadgeneratie keukenbranche: leads kopen of zelf werven?",
  description:
    "Wat kost een lead voor een keukenzaak? Prijzen van leadplatforms naast de cijfers van drie keukenzaken, met een rekensom per nieuwe klant.",
  alternates: {
    canonical: "https://groeimaten.com/blog/leadgeneratie-keukenbranche",
  },
  openGraph: {
    title: "Leadgeneratie in de keukenbranche: waarom standaard marketing hier niet werkt",
    description:
      "Hoe genereer je de juiste leads in de keukenbranche? Groeimaten legt uit waarom een sectorspecifieke aanpak noodzakelijk is.",
    url: "https://groeimaten.com/blog/leadgeneratie-keukenbranche",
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
    { "@type": "ListItem", position: 3, name: "Leadgeneratie keukenbranche", item: "https://groeimaten.com/blog/leadgeneratie-keukenbranche" },
  ],
}

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Leadgeneratie in de keukenbranche: waarom standaard marketing hier niet werkt",
  description:
    "Hoe genereer je de juiste leads in de keukenbranche en waarom is een sectorspecifieke aanpak noodzakelijk?",
  author: { "@type": "Person", "@id": "https://groeimaten.com/over-ons/thomas-ghobadi#person", name: "Thomas Ghobadi", url: "https://groeimaten.com/over-ons/thomas-ghobadi", sameAs: "https://www.linkedin.com/in/thomasghobadi/" },
  publisher: { "@type": "Organization", "@id": "https://groeimaten.com/#organization", name: "Groeimaten", url: "https://groeimaten.com" },
  datePublished: "2026-06-22",
  dateModified: "2026-12-22",
  url: "https://groeimaten.com/blog/leadgeneratie-keukenbranche",
}

// Rekensommen op de publieke casecijfers uit lib/cases.ts (stand 27 september 2026).
// Budget per klant: Stoop 7.963 / 13. Marquardt 294 x 26,80 / 2 en Grando 293 x 14,65 / 2 zijn bovengrenzen,
// omdat de prijs per aanvraag een maximum is en nog niet elke afspraak een uitkomst heeft.
const BUDGET_PER_KLANT: Record<string, string> = {
  "stoop-keukens": "€613",
  "marquardt-kuchen-amersfoort": "hooguit €3.940, voorlopig",
  "grando-keukens-hazerswoude": "hooguit €2.146, voorlopig",
}

const keukenCases = CASES.flatMap((c) =>
  c.meta && BUDGET_PER_KLANT[c.slug]
    ? [
        {
          slug: c.slug,
          naam: c.naam,
          prijs: c.meta.kostenPerAanvraag,
          aanvragen: c.meta.aanvragen,
          klanten: c.meta.nieuweKlanten,
          perKlant: Math.round(c.meta.aanvragen / c.meta.nieuweKlanten),
          budget: BUDGET_PER_KLANT[c.slug],
        },
      ]
    : [],
)

const faqs = [
  {
    q: "Hoe krijg je meer leads als keukenzaak?",
    a: "Er zijn twee routes: leads kopen bij een platform of zelf aanvragen werven met advertenties en een goed vindbare website. Kopen start snel, maar je deelt de aanvraag vaak met andere zaken. Zelf werven vraagt opbouw. Stoop Keukens haalde zo tussen augustus 2025 en 27 september 2026 312 eigen aanvragen binnen.",
  },
  {
    q: "Wat kost een lead voor een keukenzaak?",
    a: "Bij drie keukenzaken die met Groeimaten via Meta Ads werven, kostte een aanvraag tussen maximaal 14,65 en maximaal 26,80 euro aan advertentiebudget (stand 27 september 2026). Slimster noemt voor gekochte leads een vanafprijs van 9,50 euro en OfferteAdviseur circa 15 euro, over alle branches samen (december 2026). Een aparte keukenprijs publiceren ze niet.",
  },
  {
    q: "Is leads kopen slim voor een keukenzaak?",
    a: "Dat hangt af van hoeveel gekochte leads klant worden. Bij 15 euro per lead mag je ongeveer 40 leads nodig hebben voor één klant om op hetzelfde bedrag uit te komen als Stoop Keukens, dat 613 euro advertentiebudget per klant betaalde. Heb je er meer nodig, dan is de goedkopere lead duurder.",
  },
  {
    q: "Wat doe je als je leads van slechte kwaliteit zijn?",
    a: "Zoek eerst uit waar het misgaat. Haken mensen af omdat ze pas over jaren een keuken willen, vraag dan in het formulier naar de gewenste opleverdatum en het budget. Zijn ze niet bereikbaar, kijk dan naar je eigen reactietijd. Blijven ze rondkijken, pas dan de advertentie aan: een kortingsactie trekt andere mensen dan een compleet project.",
  },
  {
    q: "Hoe kun je leadkwaliteit meten?",
    a: "Noteer per aanvraag vier dingen: de bron, of er een afspraak kwam, of de klant tekende en voor welk bedrag. Deel daarna het budget per bron door het aantal klanten. Bij Stoop Keukens werden 312 aanvragen 45 showroombezoeken en 13 klanten. Dat is 1 klant op 24 aanvragen.",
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

const h2Style = {
  color: "oklch(95% 0 0)",
  fontSize: "clamp(1.3rem, 3vw, 1.75rem)",
  fontWeight: 700,
  marginTop: "52px",
  marginBottom: "20px",
  lineHeight: "1.3",
} as const
const linkStyle = { color: "oklch(72% 0.09 75)" } as const
const thStyle = { textAlign: "left", padding: "10px 12px", borderBottom: "1px solid oklch(30% 0 0)", color: "oklch(92% 0 0)" } as const
const tdStyle = { padding: "10px 12px", borderBottom: "1px solid oklch(20% 0 0)", verticalAlign: "top" } as const
const noteStyle = { fontSize: "0.85rem", color: "oklch(65% 0 0)", marginTop: "8px" } as const

export default function BlogLeadgeneratieKeukenbranchePage() {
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
              <span style={{ color: "oklch(55% 0 0)", fontSize: "0.85rem" }}>Leadgeneratie keukenbranche</span>
            </div>
            <span className="section-label">Leadgeneratie</span>
            <h1
              className="page-hero__title"
              style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", lineHeight: "1.2", marginTop: "12px" }}
            >
              Leadgeneratie in de keukenbranche: waarom standaard marketing hier niet werkt
            </h1>
            <p className="page-hero__subtitle" style={{ marginTop: "20px" }}>
              Veel aanvragen, weinig kwalitatieve showroomafspraken. Dat is het probleem dat keukenstudio&apos;s beschrijven als ze voor het eerst over leadgeneratie praten. Het ligt zelden aan het advertentiebudget.
            </p>
            <p style={{ color: "oklch(55% 0 0)", fontSize: "0.88rem", marginTop: "12px" }}>
              Thomas Ghobadi · 22 juni 2026 · bijgewerkt 22 december 2026 · 8 min lezen
            </p>
          </div>
        </div>
      </section>

      <section className="service-detail" style={{ paddingTop: "20px", paddingBottom: "80px" }}>
        <div className="container">
          <article
            style={{
              maxWidth: "760px",
              color: "oklch(78% 0 0)",
              lineHeight: "1.85",
              fontSize: "1.05rem",
            }}
          >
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
                <strong style={{ color: "oklch(92% 0 0)" }}>Kort antwoord:</strong> een keukenzaak kan leads kopen of zelf werven. Platforms noemen vanafprijzen van 9,50 tot 15 euro (december 2026), vaak gedeeld met andere bedrijven. Stoop Keukens betaalde 25,52 euro per eigen aanvraag en had er 24 nodig voor één klant. Vergelijk daarom kosten per klant, niet per lead.
              </p>
            </div>
            <p>
              <strong>In het kort</strong>
            </p>
            <ul style={{ paddingLeft: "20px" }}>
              <li>Een standaard contactformulier zegt niets over koopmotivatie, budget of tijdshorizon.</li>
              <li>Tien kwalitatieve afspraken per maand zijn beter dan dertig waarvan twintig niet verschijnen of nooit een offerte aanvragen.</li>
              <li>Stuur op opkomstpercentage en offerteconversie, niet op het aantal aanvragen.</li>
              <li>Een gekochte lead van 15 euro is pas voordeliger dan de eigen aanvragen van Stoop Keukens als minstens 1 op de 40 klant wordt.</li>
            </ul>
            <p>
              Leadgeneratie in de keukenbranche heeft een fundamenteel probleem dat standaard marketingmethoden niet oplossen: de orderwaarde is hoog, het aankoopproces duurt lang en de klant vergelijkt intensief. Een campagne die veel aanvragen genereert maar geen kwalitatieve showroomafspraken oplevert is duurder dan geen campagne voeren. Je betaalt voor leads die nooit klant worden.
            </p>

            <h2 style={h2Style}>Leads kopen of zelf werven: wat kost het een keukenzaak?</h2>
            <p>
              Gekochte leads zijn per stuk goedkoper, eigen aanvragen zijn alleen van jou. Slimster en
              OfferteAdviseur publiceren vanafprijzen, maar geen prijs voor keukenleads. Vraag dus altijd naar het
              tarief voor jouw regio, en naar het aantal bedrijven dat dezelfde aanvraag krijgt.
            </p>
            <div style={{ overflowX: "auto", marginTop: "24px", marginBottom: "8px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.98rem" }}>
                <thead>
                  <tr>
                    <th scope="col" style={thStyle}>Route</th>
                    <th scope="col" style={thStyle}>Prijs per lead</th>
                    <th scope="col" style={thStyle}>Met wie deel je de aanvraag?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={tdStyle}><a href="https://slimster.nl/bedrijven/leads-kopen/" rel="noopener" style={linkStyle}>Slimster</a></td>
                    <td style={tdStyle}>vanaf €9,50, verschilt per product</td>
                    <td style={tdStyle}>maximaal 3 tot 5 bedrijven per aanvraag</td>
                  </tr>
                  <tr>
                    <td style={tdStyle}><a href="https://www.offerteadviseur.nl/over/leads-kopen/" rel="noopener" style={linkStyle}>OfferteAdviseur</a></td>
                    <td style={tdStyle}>gedeelde leads vanaf circa €15, exclusief btw</td>
                    <td style={tdStyle}>gedeeld, semi-exclusief of exclusief, naar keuze</td>
                  </tr>
                  <tr>
                    <td style={tdStyle}><a href="https://www.homedeal.nl/keukenspecialist/offerte-keuken/" rel="noopener" style={linkStyle}>Homedeal</a></td>
                    <td style={tdStyle}>niet gevonden op de keukenpagina</td>
                    <td style={tdStyle}>raadt de consument aan 4 keukenspecialisten te vergelijken</td>
                  </tr>
                  <tr>
                    <td style={tdStyle}>Zelf werven via Meta Ads, drie keukenzaken</td>
                    <td style={tdStyle}>max. €14,65 tot max. €26,80 advertentiebudget</td>
                    <td style={tdStyle}>niemand, de aanvraag komt bij jou binnen</td>
                  </tr>
                </tbody>
              </table>
              <p style={noteStyle}>
                Bron: websites van de platforms, bekeken op 22 december 2026. De vanafprijzen gelden voor alle branches
                samen. Eigen cijfers: publieke cases van Groeimaten, stand 27 september 2026, zonder de kosten van het bureau.
              </p>
            </div>
            <p>
              Eén ding valt op in de{" "}
              <a href="https://www.offerteadviseur.nl/over/leads-kopen/prijzen/" rel="noopener" style={linkStyle}>prijslijst van OfferteAdviseur</a>:
              van de 33 branches die er staan, is keukens er geen. Een tegelzetterslead begint er bij 8,50 euro en een
              aanvraag voor een verbouwing bij 12,50 euro. Zulke bedragen zeggen weinig over een keukenproject met een veel
              hogere orderwaarde.
            </p>

            <h2 style={h2Style}>Hoeveel aanvragen heeft een keukenzaak nodig voor één klant?</h2>
            <p>
              Bij Stoop Keukens waren dat er 24. Van de drie keukenzaken in de tabel is dat de enige met een lange
              looptijd: ruim dertien maanden. Bij Marquardt Küchen Amersfoort en Grando Keukens lopen nog afspraken
              zonder uitkomst, dus die aantallen zijn een tussenstand.
            </p>
            <div style={{ overflowX: "auto", marginTop: "24px", marginBottom: "8px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.98rem" }}>
                <thead>
                  <tr>
                    <th scope="col" style={thStyle}>Keukenzaak</th>
                    <th scope="col" style={thStyle}>Per aanvraag</th>
                    <th scope="col" style={thStyle}>Aanvragen</th>
                    <th scope="col" style={thStyle}>Klanten</th>
                    <th scope="col" style={thStyle}>Aanvragen per klant</th>
                    <th scope="col" style={thStyle}>Advertentiebudget per klant</th>
                  </tr>
                </thead>
                <tbody>
                  {keukenCases.map((c) => (
                    <tr key={c.slug}>
                      <td style={tdStyle}><Link href={`/cases/${c.slug}`} style={linkStyle}>{c.naam}</Link></td>
                      <td style={tdStyle}>{c.prijs}</td>
                      <td style={tdStyle}>{c.aanvragen}</td>
                      <td style={tdStyle}>{c.klanten}</td>
                      <td style={tdStyle}>{c.perKlant}</td>
                      <td style={tdStyle}>{c.budget}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={noteStyle}>
                Eigen berekening op de publieke casecijfers, stand 27 september 2026. Alleen advertentiebudget, dus zonder
                bureaukosten.
              </p>
            </div>
            <p>
              Grando had de goedkoopste aanvragen van de drie, maar zit voorlopig op hooguit 2.146 euro per klant, tegen 613
              euro bij Stoop. Wie alleen naar de prijs per lead kijkt, zou de volgorde precies andersom inschatten.
            </p>

            <h2 style={h2Style}>Wanneer is een gekochte keukenlead voordeliger?</h2>
            <p>
              Als hij vaak genoeg klant wordt. Deel wat een klant je mag kosten door de prijs van de lead. Neem je de 613
              euro van Stoop Keukens als grens, dan mag je bij 15 euro per lead ongeveer 40 leads nodig hebben voor een
              klant. Bij 9,50 euro zijn dat er ongeveer 64.
            </p>
            <p>
              Dat klinkt ruim, en soms is het dat ook. Maar bij een gedeelde lead bellen er meer bedrijven, bij Slimster maximaal drie tot vijf, en
              elke lead die je koopt moet je ook bellen. Veertig leads nabellen voor een keuken kost meer werk dan 24.
              Reken die uren mee. Heb je nu al mensen die snel bellen en ruimte in de agenda, dan kan een proef met gekochte
              leads zinvol zijn. Noteer per lead of er een klant uit kwam, zodat je na de proef je eigen verhouding kent.
            </p>
            <p>
              Dit rekenvoorbeeld geldt niet voor elke zaak. Heb je nog geen eigen cijfers, gebruik dan niet blind de 613 euro
              van Stoop, maar bepaal eerst wat je brutomarge op een gemiddelde keuken is. Hoe je eigen aanvragen opbouwt, lees
              je op{" "}
              <Link href="/lead-generatie-keukenstudio" style={linkStyle}>leadgeneratie voor keukenstudio&apos;s</Link> en{" "}
              <Link href="/online-marketing-keukenzaken" style={linkStyle}>online marketing voor keukenzaken</Link>.
            </p>

            <h2 style={h2Style}>Het probleem met standaard leadgeneratie</h2>
            <p>
              Standaard leadgeneratietools zijn ontworpen voor sectoren met korte aankoopprocessen. Een contactformulier dat vraagt naar naam, e-mailadres en telefoonnummer geeft je geen informatie over de koopmotivatie, het budget of de tijdshorizon van de aanvrager. Je belt iemand op die misschien pas over twee jaar een keuken wil, of die al vier andere keukenstudio&apos;s heeft bezocht en alleen de laagste prijs zoekt.
            </p>
            <p>
              Dat kost je tijd, energie en geld. De medewerker die die leads nabelt verliest uren per week aan gesprekken zonder resultaat. En als die leads via een advertentieplatform binnenkomen, betaal je per contact, ongeacht de kwaliteit.
            </p>

            <h2 style={h2Style}>Kwalificatie als onderdeel van het proces</h2>
            <p>
              Effectieve leadgeneratie in de keukenbranche vraagt kwalificatie voor de afspraak. Niet erna. In de aanvraagstroom zelf stel je vragen die relevante informatie onthullen: wat is de stijlvoorkeur, wat is de gewenste opleverdatum, wat is het globale budget? Mensen die niet serieus zijn of de verkeerde verwachting hebben, haken af. Mensen die doorgaan zijn warmer en beter geschikt voor een showroomgesprek.
            </p>
            <p>
              Dit verlaagt het totaal aantal aanvragen, maar verhoogt de kwaliteit. Een keukenstudio die tien kwalitatieve afspraken per maand heeft is beter af dan een studio met dertig afspraken waarvan twintig niet verschijnen of nooit een offerte aanvragen. Het aantal aanvragen is niet de metric die telt. Het opkomstpercentage en de offerteconversie zijn dat wel.
            </p>

            <h2 style={h2Style}>De rol van opvolging na de aanvraag</h2>
            <p>
              Zelfs een goed gekwalificeerde lead verschijnt niet vanzelf in de showroom. De periode tussen aanvraag en afspraak is cruciaal. Iemand die op dinsdag een aanvraag doet en op vrijdag nog niets heeft gehoord, heeft misschien al een andere keukenstudio gesproken. Bij een gedeelde lead weegt dat nog zwaarder, want dan bellen je concurrenten dezelfde persoon.
            </p>
            <p>
              Stuur daarom een bevestiging zodra de afspraak staat en een herinnering vlak ervoor. Houd zelf bij hoeveel mensen niet komen opdagen, want dat verschilt per zaak. Hoeveel aanvragen er bij vier van onze klanten een afspraak werden, staat op de pagina over <Link href="/meer-showroomafspraken" style={linkStyle}>meer showroomafspraken</Link>.
            </p>

            <h2 style={h2Style}>Wat Groeimaten anders aanpakt</h2>
            <p>
              Groeimaten werkt voor badkamer-, keuken-, sanitair-, installatie- en tegelbedrijven en heeft een systeem ontwikkeld dat leadgeneratie combineert met kwalificatie en geautomatiseerde opvolging. We bouwen funnels die niet alleen aanvragen genereren maar die de kwaliteit van die aanvragen bewaken voordat ze bij jou in de agenda staan. Dat systeem is niet generiek overgenomen van een andere sector maar ontwikkeld op basis van wat werkt voor keukenstudio&apos;s.
            </p>
            <p>
              Het resultaat is een voorspelbare stroom kwalitatieve showroomafspraken per maand, in plaats van wisselende aantallen aanvragen waarvan je niet weet wat ze opleveren.
            </p>

            <h2 style={h2Style}>Veelgestelde vragen over leads voor keukenzaken</h2>
            {faqs.map((f) => (
              <div key={f.q} style={{ marginBottom: "20px" }}>
                <h3 style={{ color: "oklch(92% 0 0)", fontSize: "1.1rem", fontWeight: 600, margin: "0 0 6px" }}>{f.q}</h3>
                <p style={{ margin: 0 }}>{f.a}</p>
              </div>
            ))}

            <div
              style={{
                backgroundColor: "oklch(12% 0 0)",
                borderRadius: "12px",
                padding: "32px",
                border: "1px solid oklch(20% 0 0)",
                marginTop: "52px",
              }}
            >
              <p style={{ color: "oklch(90% 0 0)", fontWeight: 600, marginBottom: "12px", fontSize: "1.1rem" }}>
                Wil je kwalitatieve showroomafspraken in plaats van ongefiltreerde aanvragen?
              </p>
              <p style={{ marginBottom: "20px", color: "oklch(70% 0 0)" }}>
                Plan een gratis strategiegesprek en ontdek hoe Groeimaten leadgeneratie voor keukenstudio&apos;s aanpakt.
              </p>
              <Link href="/afspraak" className="btn btn--blue btn--lg">
                Plan een gratis gesprek {arrowIcon}
              </Link>
            </div>
            <AuthorBlock authors={["thomas"]} updated="22 december 2026" />
          </article>
        </div>
      </section>
    </>
  )
}
