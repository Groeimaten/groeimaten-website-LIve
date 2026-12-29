import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import AuthorBlock from "@/components/AuthorBlock"
import { FeitenTabel, h2Style, linkStyle } from "@/components/NicheHub"
import { CASES, getCase, groei, type CaseNiche } from "@/lib/cases"
import { VERDIEPINGEN } from "@/lib/case-verdiepingen"
import { ORG_ID, SITE_URL, personSchema } from "@/lib/entity"

const NICHE_HUB: Record<CaseNiche, { href: string; label: string }> = {
  badkamer: { href: "/online-marketing-badkamerbedrijven", label: "Online marketing voor badkamerbedrijven" },
  keuken: { href: "/online-marketing-keukenzaken", label: "Online marketing voor keukenzaken" },
  sanitair: { href: "/online-marketing-sanitairbedrijven", label: "Online marketing voor sanitairbedrijven" },
  installatie: { href: "/online-marketing-installateurs", label: "Online marketing voor installateurs" },
  tegels: { href: "/online-marketing-tegelbedrijven", label: "Online marketing voor tegelbedrijven" },
}

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const c = getCase(slug)
  if (!c) return {}
  const titel = `Case ${c.naam}: ${c.kerncijfers[0].waarde} ${c.kerncijfers[0].label.toLowerCase()}`
  return {
    title: titel,
    description: c.kortAntwoord.slice(0, 155).replace(/\s\S*$/, "") + ".",
    alternates: { canonical: `${SITE_URL}/cases/${c.slug}` },
    openGraph: { title: titel, description: c.resultaat, url: `${SITE_URL}/cases/${c.slug}` },
  }
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = getCase(slug)
  if (!c) notFound()
  const url = `${SITE_URL}/cases/${c.slug}`
  const andere = CASES.filter((x) => x.slug !== c.slug)
  const vd = VERDIEPINGEN[c.slug]

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Cases", item: `${SITE_URL}/cases` },
        { "@type": "ListItem", position: 3, name: c.naam, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `Case ${c.naam}`,
      description: c.kortAntwoord,
      url,
      datePublished: "2026-12-03",
      dateModified: vd?.gewijzigd ?? "2026-12-03",
      author: c.auteurs.map((a) => personSchema(a)),
      publisher: { "@id": ORG_ID },
      about: { "@type": "Organization", name: c.naam },
      inLanguage: "nl-NL",
    },
    ...(vd
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: vd.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]
      : []),
  ]

  const rijen: string[][] = []
  if (c.meta) {
    rijen.push(["Periode Meta Ads", c.meta.periode])
    rijen.push(["Aanvragen", `${c.meta.aanvragen} (${c.meta.kostenPerAanvraag} per aanvraag)`])
    rijen.push([
      c.meta.afsprakenLabel.charAt(0).toUpperCase() + c.meta.afsprakenLabel.slice(1),
      `${c.meta.afspraken}${c.meta.kostenPerAfspraak ? ` (${c.meta.kostenPerAfspraak} per stuk)` : ""}`,
    ])
    rijen.push(["Nieuwe klanten", String(c.meta.nieuweKlanten)])
    rijen.push(["Omzet excl. btw", c.meta.omzet])
    if (c.meta.adspend) rijen.push(["Advertentiebudget", c.meta.adspend])
    if (c.meta.roas) rijen.push(["Rendement op advertentiebudget (ROAS)", c.meta.roas])
  }
  if (c.vindbaarheid) {
    const v = c.vindbaarheid
    rijen.push([`Vertoningen in Google, ${v.nulmaand}`, v.vertoningenVan.toLocaleString("nl-NL")])
    rijen.push([`Vertoningen in Google, ${v.laatsteMaand}`, `${v.vertoningenNaar.toLocaleString("nl-NL")} (${groei(v.vertoningenVan, v.vertoningenNaar)})`])
    rijen.push([`Klikken uit Google, ${v.nulmaand}`, String(v.klikkenVan)])
    rijen.push([`Klikken uit Google, ${v.laatsteMaand}`, `${v.klikkenNaar} (${groei(v.klikkenVan, v.klikkenNaar)})`])
  }
  for (const k of c.kerncijfers) {
    if (!rijen.some((r) => r[1].includes(k.waarde.replace("+", "")))) rijen.push([k.label, k.waarde])
  }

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
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", fontSize: "0.85rem" }}>
              <Link href="/cases" style={{ ...linkStyle, textDecoration: "none" }}>Cases</Link>
              <span style={{ color: "oklch(60% 0 0)" }}>›</span>
              <span style={{ color: "oklch(70% 0 0)" }}>{c.naam}</span>
            </div>
            <span className="section-label">{c.diensten.join(" · ")}</span>
            <h1 className="page-hero__title" style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", lineHeight: 1.2, marginTop: "12px" }}>
              Case: {c.naam}
            </h1>
            <p className="page-hero__subtitle" style={{ marginTop: "20px" }}>
              {c.type}
              {c.plaats ? ` in ${c.plaats}` : ""}. {c.uitdaging}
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
                <strong>Kort antwoord:</strong> {c.kortAntwoord}
              </p>
            </div>

            <h2 style={h2Style}>De resultaten in cijfers</h2>
            <FeitenTabel caption={`Resultaten ${c.naam}`} kolommen={["Wat", "Resultaat"]} rijen={rijen} />
            <p style={{ fontSize: "0.92rem", color: "oklch(70% 0 0)" }}>
              Bron: {c.meta ? "Meta Ads-resultaten zoals gepubliceerd op onze casespagina, stand 27 september 2026" : ""}
              {c.meta && c.vindbaarheid ? "; " : ""}
              {c.vindbaarheid ? "Google Search Console via het Groeimaten-dashboard, volledige kalendermaanden, opgehaald 3 december 2026" : ""}. Alleen
              totalen, geen gegevens van individuele aanvragers.
            </p>
            {c.vindbaarheid && <p>{c.vindbaarheid.toelichting}</p>}

            {vd && (
              <>
                <h2 style={h2Style}>{vd.verdieping.titel}</h2>
                <p>{vd.verdieping.intro}</p>
                <FeitenTabel caption={vd.verdieping.caption} kolommen={vd.verdieping.kolommen} rijen={vd.verdieping.rijen} />
                {vd.verdieping.alineas.map((a, i) => (
                  <p key={i}>{a}</p>
                ))}
                <p style={{ fontSize: "0.92rem", color: "oklch(70% 0 0)" }}>{vd.verdieping.bron}</p>
              </>
            )}

            {vd?.vervolg && (
              <>
                <h2 style={h2Style}>{vd.vervolg.titel}</h2>
                <p>{vd.vervolg.intro}</p>
                <FeitenTabel caption={vd.vervolg.caption} kolommen={vd.vervolg.kolommen} rijen={vd.vervolg.rijen} />
                {vd.vervolg.alineas.map((a, i) => (
                  <p key={i}>{a}</p>
                ))}
                <p style={{ fontSize: "0.92rem", color: "oklch(70% 0 0)" }}>{vd.vervolg.bron}</p>
              </>
            )}

            <h2 style={h2Style}>De uitdaging</h2>
            <p>{c.uitdaging}</p>

            <h2 style={h2Style}>Onze aanpak</h2>
            <p>{c.aanpak}</p>
            <ul style={{ paddingLeft: "20px" }}>
              {c.diensten.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>

            <h2 style={h2Style}>Het resultaat</h2>
            <p>{c.resultaat}</p>

            <h2 style={h2Style}>Wat je hieruit kunt halen</h2>
            <ul style={{ paddingLeft: "20px" }}>
              {c.meta && <li>Reken vanaf de kosten per afspraak en de omzet per klant, niet vanaf de kosten per klik.</li>}
              {c.meta && <li>Snel nabellen bepaalt hoeveel aanvragen een afspraak worden.</li>}
              {c.vindbaarheid && <li>Vindbaarheid groeit in maanden; vergelijk volledige maanden en kijk naar vertoningen én klikken.</li>}
              {c.website && <li>Eén snelle website werkt beter dan meerdere verouderde sites naast elkaar.</li>}
            </ul>
            <p>
              Meer over de aanpak per branche:{" "}
              {c.niches.map((n, i) => (
                <span key={n}>
                  {i > 0 ? ", " : ""}
                  <Link href={NICHE_HUB[n].href} style={linkStyle}>{NICHE_HUB[n].label.toLowerCase()}</Link>
                </span>
              ))}
              .
            </p>

            {vd && (
              <>
                <h2 style={h2Style}>Veelgestelde vragen over deze case</h2>
                {vd.faq.map((f) => (
                  <div key={f.q} style={{ marginBottom: "20px" }}>
                    <h3 style={{ color: "oklch(92% 0 0)", fontSize: "1.1rem", fontWeight: 600, marginBottom: "8px" }}>{f.q}</h3>
                    <p style={{ margin: 0 }}>{f.a}</p>
                  </div>
                ))}
              </>
            )}

            <h2 style={h2Style}>Andere cases</h2>
            <ul style={{ paddingLeft: "20px" }}>
              {andere.map((a) => (
                <li key={a.slug}>
                  <Link href={`/cases/${a.slug}`} style={linkStyle}>{a.naam}</Link>: {a.kerncijfers[0].waarde} {a.kerncijfers[0].label.toLowerCase()}
                </li>
              ))}
              <li>
                <Link href="/cases" style={linkStyle}>Alle cases op een rij</Link>
              </li>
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
              <p style={{ color: "oklch(92% 0 0)", fontWeight: 600, marginBottom: "12px", fontSize: "1.1rem" }}>Word de volgende case</p>
              <p style={{ marginBottom: "20px", color: "oklch(75% 0 0)" }}>
                Plan een gratis afsprakenscan. In een uur rekenen we met jouw cijfers door hoeveel showroomafspraken er in je regio te halen zijn. Het plan houd je, ook als je niet met ons verder gaat.
              </p>
              <Link href="/afspraak" className="btn btn--blue btn--lg">Plan een gratis gesprek</Link>
            </div>

            <AuthorBlock authors={c.auteurs} updated={vd?.bijgewerkt ?? c.bijgewerkt} />
          </article>
        </div>
      </section>
    </>
  )
}
