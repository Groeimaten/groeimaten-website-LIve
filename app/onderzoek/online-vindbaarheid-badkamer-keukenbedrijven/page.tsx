import type { Metadata } from "next"
import Link from "next/link"
import AuthorBlock from "@/components/AuthorBlock"
import { FeitenTabel, h2Style, h3Style, linkStyle } from "@/components/NicheHub"
import { CASES } from "@/lib/cases"
import { ORG_ID, SITE_URL, personSchema } from "@/lib/entity"
import { ONDERZOEK_DATUM, ONDERZOEK_DATUM_LABEL, ONDERZOEK_RIJEN, ONDERZOEK_TOTAAL as T, ONDERZOEK_URL, pct } from "@/lib/onderzoek"

const URL = `${SITE_URL}${ONDERZOEK_URL}`
const nl = (n: number) => n.toLocaleString("nl-NL")

const metaCases = CASES.filter((c) => c.meta)
const metaAanvragen = metaCases.reduce((a, c) => a + (c.meta?.aanvragen ?? 0), 0)
const metaAfspraken = metaCases.reduce((a, c) => a + (c.meta?.afspraken ?? 0), 0)
const metaKlanten = metaCases.reduce((a, c) => a + (c.meta?.nieuweKlanten ?? 0), 0)

const KORT =
  `Badkamer-, keuken-, tegel- en installatiebedrijven die structureel aan hun website en Google werken, worden binnen maanden beter gevonden. Bij zes Groeimaten-webklanten groeiden de vertoningen in Google samen van ${nl(T.vertoningenVan)} naar ${nl(T.vertoningenNaar)} per maand (${pct(T.vertoningenVan, T.vertoningenNaar)}) en de klikken van ${T.klikkenVan} naar ${T.klikkenNaar} (${pct(T.klikkenVan, T.klikkenNaar)}). De mediane groei in vertoningen was 95 procent.`

const FAQ = [
  {
    q: "Hoe snel wordt een badkamer- of keukenbedrijf beter vindbaar in Google?",
    a: "In dit onderzoek zagen vier van de zes bedrijven binnen vier tot veertien maanden meer dan 40 procent groei in vertoningen. Bij de twee bedrijven die niet of nauwelijks groeiden, lagen er pas twee en drie maanden tussen start en meting. Reken op maanden, niet op weken.",
  },
  {
    q: "Waarom groeien vertoningen sneller dan klikken?",
    a: `Het aandeel klikken per vertoning daalde van ${((T.klikkenVan / T.vertoningenVan) * 100).toFixed(1).replace(".", ",")} naar ${((T.klikkenNaar / T.vertoningenNaar) * 100).toFixed(1).replace(".", ",")} procent. Een site die beter vindbaar wordt, verschijnt eerst op bredere zoekwoorden en lagere posities. Daarnaast geeft Google vaker zelf een antwoord bovenaan. Dit onderzoek meet de oorzaak niet; het zijn verklaringen die we in de data terugzien.`,
  },
  {
    q: "Welke bedrijven zitten in het onderzoek?",
    a: "Zes Nederlandse webklanten van Groeimaten: twee keukenzaken, een keukenmontagebedrijf, een installatiebedrijf en twee tegelbedrijven met badkamer of sanitair. Ze zijn anoniem opgenomen met alleen branche en startmaand. Groeimaten zelf en klanten buiten de branche zijn uitgesloten.",
  },
  {
    q: "Wat is het verschil tussen vertoningen en klikken?",
    a: "Een vertoning telt elke keer dat een pagina van het bedrijf in de zoekresultaten van Google verschijnt. Een klik telt wanneer iemand daarop doorklikt naar de website. Beide cijfers komen uit Google Search Console.",
  },
  {
    q: "Mag ik deze cijfers gebruiken?",
    a: `Ja, met bronvermelding: Groeimaten, Online vindbaarheid van badkamer- en keukenbedrijven in Nederland, ${ONDERZOEK_DATUM_LABEL}, met een link naar deze pagina.`,
  },
]

export const metadata: Metadata = {
  title: "Online vindbaarheid van badkamer- en keukenbedrijven in Nederland (onderzoek 2026)",
  description: `Onderzoek van Groeimaten bij zes badkamer-, keuken-, tegel- en installatiebedrijven: vertoningen in Google ${pct(T.vertoningenVan, T.vertoningenNaar)}, klikken ${pct(T.klikkenVan, T.klikkenNaar)}. Met methode, tabel per bedrijf en beperkingen.`,
  alternates: { canonical: URL },
  openGraph: {
    title: "Online vindbaarheid van badkamer- en keukenbedrijven in Nederland",
    description: `Vertoningen in Google ${pct(T.vertoningenVan, T.vertoningenNaar)}, klikken ${pct(T.klikkenVan, T.klikkenNaar)} bij zes bedrijven. Onderzoek Groeimaten, ${ONDERZOEK_DATUM_LABEL}.`,
    url: URL,
    type: "article",
  },
}

export default function OnderzoekVindbaarheidPage() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Onderzoek", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Online vindbaarheid van badkamer- en keukenbedrijven in Nederland",
      description: KORT,
      url: URL,
      datePublished: ONDERZOEK_DATUM,
      dateModified: ONDERZOEK_DATUM,
      author: [personSchema("thomas")],
      publisher: { "@id": ORG_ID },
      inLanguage: "nl-NL",
    },
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "Vindbaarheid in Google van zes Nederlandse badkamer-, keuken-, tegel- en installatiebedrijven, 2025-2026",
      description:
        "Maandtotalen van vertoningen en klikken uit Google Search Console voor zes anonieme webklanten van Groeimaten, eerste volle maand tegenover november 2026.",
      url: URL,
      creator: { "@id": ORG_ID },
      datePublished: ONDERZOEK_DATUM,
      temporalCoverage: "2025-09/2026-11",
      spatialCoverage: { "@type": "Country", name: "Nederland" },
      variableMeasured: ["Vertoningen in Google per maand", "Klikken uit Google per maand"],
      measurementTechnique: "Google Search Console, volledige kalendermaanden",
      isAccessibleForFree: true,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ]

  const rijen = ONDERZOEK_RIJEN.map((r) => [
    `${r.code}: ${r.branche}`,
    r.startmaand,
    `${nl(r.vertoningenVan)} naar ${nl(r.vertoningenNaar)} (${pct(r.vertoningenVan, r.vertoningenNaar)})`,
    `${r.klikkenVan} naar ${r.klikkenNaar} (${pct(r.klikkenVan, r.klikkenNaar)})`,
  ])
  rijen.push([
    `Totaal (${T.bedrijven} bedrijven)`,
    "",
    `${nl(T.vertoningenVan)} naar ${nl(T.vertoningenNaar)} (${pct(T.vertoningenVan, T.vertoningenNaar)})`,
    `${T.klikkenVan} naar ${T.klikkenNaar} (${pct(T.klikkenVan, T.klikkenNaar)})`,
  ])

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <section className="page-hero page-hero--split" style={{ paddingBottom: "48px" }}>
        <div className="page-hero__glow page-hero__glow--1" aria-hidden="true" />
        <div className="page-hero__glow page-hero__glow--2" aria-hidden="true" />
        <div className="container">
          <div style={{ maxWidth: "800px", paddingTop: "120px" }}>
            <span className="section-label">Onderzoek · {ONDERZOEK_DATUM_LABEL}</span>
            <h1 className="page-hero__title" style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", lineHeight: 1.2, marginTop: "12px" }}>
              Online vindbaarheid van badkamer- en keukenbedrijven in Nederland
            </h1>
            <p className="page-hero__subtitle" style={{ marginTop: "20px" }}>
              Hoe snel worden badkamer-, keuken-, tegel- en installatiebedrijven beter gevonden in Google? We zetten de cijfers van zes bedrijven naast elkaar, anoniem en met de methode erbij.
            </p>
          </div>
        </div>
      </section>

      <section className="service-detail" style={{ paddingTop: "20px", paddingBottom: "80px" }}>
        <div className="container">
          <article style={{ maxWidth: "800px", color: "oklch(80% 0 0)", lineHeight: 1.85, fontSize: "1.05rem" }}>
            <div
              style={{
                backgroundColor: "oklch(14% 0 0)",
                borderLeft: "3px solid oklch(65% 0.09 75)",
                borderRadius: "8px",
                padding: "20px 24px",
                marginBottom: "36px",
              }}
            >
              <p style={{ margin: 0, color: "oklch(90% 0 0)" }}>
                <strong>Kort antwoord:</strong> {KORT}
              </p>
            </div>

            <h2 style={h2Style}>De belangrijkste uitkomsten</h2>
            <ul style={{ paddingLeft: "20px" }}>
              <li>Vertoningen in Google samen: {nl(T.vertoningenVan)} naar {nl(T.vertoningenNaar)} per maand ({pct(T.vertoningenVan, T.vertoningenNaar)}).</li>
              <li>Klikken uit Google samen: {T.klikkenVan} naar {T.klikkenNaar} per maand ({pct(T.klikkenVan, T.klikkenNaar)}).</li>
              <li>Mediane groei in vertoningen per bedrijf: +95%. Vier van de zes bedrijven groeiden meer dan 40 procent.</li>
              <li>De spreiding is groot: van {pct(5329, 4814)} tot ruim 19 keer zoveel vertoningen.</li>
              <li>Klikken groeien langzamer dan vertoningen: drie van de zes bedrijven kregen meer klikken.</li>
            </ul>

            <h2 style={h2Style}>De cijfers per bedrijf</h2>
            <FeitenTabel
              caption={`Vertoningen en klikken in Google per maand, eerste volle maand tegenover november 2026`}
              kolommen={["Bedrijf", "Startmaand", "Vertoningen per maand", "Klikken per maand"]}
              rijen={rijen}
            />
            <p style={{ fontSize: "0.92rem", color: "oklch(70% 0 0)" }}>
              Bron: Google Search Console via het Groeimaten-dashboard, volledige kalendermaanden, opgehaald {ONDERZOEK_DATUM_LABEL}. De bedrijven zijn anoniem; alleen branche en startmaand staan erbij.
            </p>

            <h2 style={h2Style}>Wat de cijfers laten zien</h2>
            <h3 style={h3Style}>1. Wie laag begint, groeit het hardst</h3>
            <p>
              De twee bedrijven met de laagste start (A en C, allebei onder de 700 vertoningen per maand) groeiden het meest: tien en twintig keer zoveel vertoningen. Een bedrijf dat al goed gevonden werd (B) groeide met 41 procent, maar wel op een veel hoger niveau.
            </p>
            <h3 style={h3Style}>2. Vertoningen komen eerst, klikken volgen later</h3>
            <p>
              Het aandeel klikken per vertoning daalde van {((T.klikkenVan / T.vertoningenVan) * 100).toFixed(1).replace(".", ",")} naar {((T.klikkenNaar / T.vertoningenNaar) * 100).toFixed(1).replace(".", ",")} procent. Een site die beter vindbaar wordt, verschijnt eerst op meer zoekwoorden en op lagere posities. Pas als die posities stijgen, komen de klikken. Bedrijf C heeft twintig keer zoveel vertoningen, maar nog niet meer klikken.
            </p>
            <h3 style={h3Style}>3. Korte meetperiodes zeggen weinig</h3>
            <p>
              Bij de twee bedrijven die niet of nauwelijks groeiden (E en F) liggen er pas drie en twee maanden tussen start en meting. Bovendien valt november 2026 samen met een grote update van Google rond 19 november, die bij meer sites in de branche voor schommelingen zorgde. Vergelijk daarom altijd volledige maanden over een langere periode.
            </p>

            <h2 style={h2Style}>Ter vergelijking: betaalde aanvragen</h2>
            <p>
              Vindbaarheid groeit in maanden. Wie sneller afspraken nodig heeft, combineert het met advertenties. Bij {metaCases.length} showroombedrijven leverden Meta Ads samen {nl(metaAanvragen)} aanvragen, {metaAfspraken} afspraken ({((metaAfspraken / metaAanvragen) * 100).toFixed(1).replace(".", ",")} procent) en {metaKlanten} nieuwe klanten op. Een aanvraag kostte 14,65 tot 26,80 euro. Zie de{" "}
              <Link href="/cases" style={linkStyle}>cases</Link> voor de cijfers per bedrijf.
            </p>

            <h2 style={h2Style}>Methode</h2>
            <ul style={{ paddingLeft: "20px" }}>
              <li>Bron: Google Search Console, opgehaald via het Groeimaten-dashboard op {ONDERZOEK_DATUM_LABEL}.</li>
              <li>Meetpunt: maandtotalen van vertoningen en klikken, alleen volledige kalendermaanden.</li>
              <li>Vergelijking: de eerste volle maand met data tegenover november 2026.</li>
              <li>Groep: zes webklanten van Groeimaten in badkamer, keuken, tegels en installatie in Nederland.</li>
              <li>Uitgesloten: Groeimaten zelf, klanten buiten de branche en klanten met te weinig volle maanden data.</li>
              <li>Privacy: alleen totalen per bedrijf, geen gegevens van bezoekers of aanvragers, geen bedrijfsnamen.</li>
            </ul>

            <h2 style={h2Style}>Beperkingen</h2>
            <ul style={{ paddingLeft: "20px" }}>
              <li>Zes bedrijven is een kleine groep. De uitkomsten zijn een indicatie, geen gemiddelde voor de hele branche.</li>
              <li>De startmaanden verschillen, dus de meetperiodes zijn niet even lang (twee tot veertien maanden).</li>
              <li>Er is geen controlegroep. Seizoenen en Google-updates spelen mee.</li>
              <li>Alle bedrijven werken met Groeimaten; het onderzoek laat zien wat er gebeurde, niet wat er zonder ons was gebeurd.</li>
            </ul>

            <h2 style={h2Style}>Veelgestelde vragen</h2>
            {FAQ.map((f) => (
              <div key={f.q} style={{ marginBottom: "24px" }}>
                <h3 style={h3Style}>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}

            <h2 style={h2Style}>Verder lezen</h2>
            <ul style={{ paddingLeft: "20px" }}>
              <li><Link href="/online-marketing-badkamerbedrijven" style={linkStyle}>Online marketing voor badkamerbedrijven</Link></li>
              <li><Link href="/online-marketing-keukenzaken" style={linkStyle}>Online marketing voor keukenzaken</Link></li>
              <li><Link href="/online-marketing-sanitairbedrijven" style={linkStyle}>Online marketing voor sanitairbedrijven</Link></li>
              <li><Link href="/online-marketing-installateurs" style={linkStyle}>Online marketing voor installateurs</Link></li>
              <li><Link href="/online-marketing-tegelbedrijven" style={linkStyle}>Online marketing voor tegelbedrijven</Link></li>
              <li><Link href="/cases/ter-haar-tegeltechniek" style={linkStyle}>Case: Ter Haar Tegeltechniek</Link></li>
            </ul>

            <div
              style={{
                backgroundColor: "oklch(12% 0 0)",
                borderRadius: "12px",
                padding: "32px",
                border: "1px solid oklch(20% 0 0)",
                marginTop: "52px",
              }}
            >
              <p style={{ color: "oklch(92% 0 0)", fontWeight: 600, marginBottom: "12px", fontSize: "1.1rem" }}>Benieuwd hoe jouw bedrijf ervoor staat?</p>
              <p style={{ marginBottom: "20px", color: "oklch(75% 0 0)" }}>
                Plan een gratis gesprek. We kijken samen naar je vindbaarheid en vertellen eerlijk wat haalbaar is. 15 showroomafspraken in 90 dagen, gegarandeerd.
              </p>
              <Link href="/afspraak" className="btn btn--blue btn--lg">Plan een gratis gesprek</Link>
            </div>

            <AuthorBlock authors={["thomas"]} updated={ONDERZOEK_DATUM_LABEL} />
          </article>
        </div>
      </section>
    </>
  )
}
