import Link from "next/link"
import type { ReactNode } from "react"
import AuthorBlock from "@/components/AuthorBlock"
import { ORG_ID, SITE_URL, personSchema, type AuthorKey } from "@/lib/entity"
import { CASES, groei } from "@/lib/cases"

// Niche-hoofdpagina: direct antwoord, feiten, aanpak in stappen, kosten, cases met cijfers, FAQ en interne links.
// Gebruikt voor /online-marketing-{badkamerbedrijven,keukenzaken,sanitairbedrijven,installateurs,tegelbedrijven}.

export const h2Style = {
  color: "oklch(95% 0 0)",
  fontSize: "clamp(1.3rem, 3vw, 1.75rem)",
  fontWeight: 700,
  marginTop: "52px",
  marginBottom: "20px",
  lineHeight: "1.3",
} as const
export const h3Style = { color: "oklch(92% 0 0)", fontSize: "1.15rem", fontWeight: 600, margin: "28px 0 8px" } as const
export const linkStyle = { color: "oklch(72% 0.09 75)" } as const
const thStyle = {
  textAlign: "left",
  padding: "10px 12px",
  borderBottom: "1px solid oklch(30% 0 0)",
  color: "oklch(92% 0 0)",
  fontWeight: 600,
} as const
const tdStyle = { padding: "10px 12px", borderBottom: "1px solid oklch(22% 0 0)", verticalAlign: "top" } as const

const arrowIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export function FeitenTabel({
  caption,
  kolommen,
  rijen,
}: {
  caption: string
  kolommen: string[]
  rijen: (string | ReactNode)[][]
}) {
  return (
    <div style={{ overflowX: "auto", margin: "24px 0" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
        <caption style={{ textAlign: "left", color: "oklch(75% 0 0)", marginBottom: "8px", fontSize: "0.9rem" }}>
          {caption}
        </caption>
        <thead>
          <tr>
            {kolommen.map((k) => (
              <th key={k} style={thStyle} scope="col">
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rijen.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} style={tdStyle}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export type NicheHubProps = {
  slug: string
  breadcrumb: string
  kicker: string
  h1: string
  intro: string
  serviceType: string
  kortAntwoord: string
  datePublished: string
  dateModified: string
  bijgewerktLabel: string
  leestijd: string
  authors?: AuthorKey[]
  feitenTitel: string
  feiten: { label: string; waarde: string; bron: ReactNode }[]
  feitenToelichting?: ReactNode
  stappenTitel: string
  stappen: { titel: string; tekst: string }[]
  kostenTitel: string
  kostenIntro: ReactNode
  kostenNoot?: ReactNode
  caseSlugs: string[]
  casesIntro: ReactNode
  secties: { titel: string; inhoud: ReactNode }[]
  faqTitel: string
  faq: { q: string; a: string }[]
  verwant: { href: string; label: string }[]
  ctaTitel: string
  ctaTekst: string
}

export default function NicheHub(p: NicheHubProps) {
  const url = `${SITE_URL}/${p.slug}`
  const authors = p.authors ?? ["thomas"]
  const cases = p.caseSlugs.map((s) => CASES.find((c) => c.slug === s)!).filter(Boolean)
  const metaCases = CASES.filter((c) => c.meta)

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: p.breadcrumb, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: p.h1,
      description: p.kortAntwoord,
      datePublished: p.datePublished,
      dateModified: p.dateModified,
      inLanguage: "nl-NL",
      author: authors.map((a) => personSchema(a)),
      publisher: { "@id": ORG_ID },
      about: { "@id": `${url}#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: p.h1,
      serviceType: p.serviceType,
      description: p.kortAntwoord,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "Nederland" },
      url,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ]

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
              <Link href="/" style={{ ...linkStyle, textDecoration: "none" }}>Home</Link>
              <span style={{ color: "oklch(60% 0 0)" }}>›</span>
              <span style={{ color: "oklch(70% 0 0)" }}>{p.breadcrumb}</span>
            </div>
            <span className="section-label">{p.kicker}</span>
            <h1 className="page-hero__title" style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", lineHeight: "1.2", marginTop: "12px" }}>
              {p.h1}
            </h1>
            <p className="page-hero__subtitle" style={{ marginTop: "20px" }}>{p.intro}</p>
            <p style={{ color: "oklch(68% 0 0)", fontSize: "0.88rem", marginTop: "12px" }}>
              {authors.map((a, i) => (
                <span key={a}>
                  {i > 0 ? " en " : ""}
                  <Link href={`/over-ons/${a === "thomas" ? "thomas-ghobadi" : "jelle-westerbroek"}`} style={{ color: "oklch(72% 0 0)" }}>
                    {a === "thomas" ? "Thomas Ghobadi" : "Jelle Westerbroek"}
                  </Link>
                </span>
              ))}{" "}
              · bijgewerkt {p.bijgewerktLabel} · {p.leestijd} lezen
            </p>
          </div>
        </div>
      </section>

      <section className="service-detail" style={{ paddingTop: "20px", paddingBottom: "80px" }}>
        <div className="container">
          <article style={{ maxWidth: "800px", color: "oklch(80% 0 0)", lineHeight: "1.85", fontSize: "1.05rem" }}>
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
                <strong>Kort antwoord:</strong> {p.kortAntwoord}
              </p>
            </div>

            <nav aria-label="Op deze pagina" style={{ marginBottom: "12px", fontSize: "0.95rem" }}>
              <strong style={{ color: "oklch(90% 0 0)" }}>Op deze pagina:</strong>{" "}
              <a href="#feiten" style={linkStyle}>feiten</a> ·{" "}
              <a href="#aanpak" style={linkStyle}>aanpak</a> ·{" "}
              <a href="#kosten" style={linkStyle}>kosten</a> ·{" "}
              <a href="#cases" style={linkStyle}>cases</a> ·{" "}
              <a href="#faq" style={linkStyle}>veelgestelde vragen</a>
            </nav>

            <h2 id="feiten" style={h2Style}>{p.feitenTitel}</h2>
            <FeitenTabel
              caption={p.feitenTitel}
              kolommen={["Feit", "Waarde", "Bron"]}
              rijen={p.feiten.map((f) => [f.label, f.waarde, f.bron])}
            />
            {p.feitenToelichting}

            <h2 id="aanpak" style={h2Style}>{p.stappenTitel}</h2>
            <ol style={{ paddingLeft: "22px" }}>
              {p.stappen.map((s) => (
                <li key={s.titel} style={{ marginBottom: "14px" }}>
                  <strong style={{ color: "oklch(92% 0 0)" }}>{s.titel}.</strong> {s.tekst}
                </li>
              ))}
            </ol>

            <h2 id="kosten" style={h2Style}>{p.kostenTitel}</h2>
            {p.kostenIntro}
            <FeitenTabel
              caption="Wat een aanvraag en een afspraak kostten bij onze Meta Ads-cases (stand 27 september 2026)"
              kolommen={["Case", "Aanvragen", "Kosten per aanvraag", "Afspraken", "Omzet excl. btw"]}
              rijen={metaCases.map((c) => [
                <Link key={c.slug} href={`/cases/${c.slug}`} style={linkStyle}>{c.naam}</Link>,
                String(c.meta!.aanvragen),
                c.meta!.kostenPerAanvraag,
                `${c.meta!.afspraken} ${c.meta!.afsprakenLabel}${c.meta!.kostenPerAfspraak ? ` (${c.meta!.kostenPerAfspraak} per stuk)` : ""}`,
                c.meta!.omzet,
              ])}
            />
            {p.kostenNoot}

            <h2 id="cases" style={h2Style}>Cases met echte cijfers</h2>
            {p.casesIntro}
            {cases.map((c) => (
              <div
                key={c.slug}
                style={{
                  border: "1px solid oklch(24% 0 0)",
                  borderRadius: "12px",
                  padding: "20px 24px",
                  margin: "20px 0",
                  backgroundColor: "oklch(12% 0 0)",
                }}
              >
                <h3 style={{ ...h3Style, marginTop: 0 }}>
                  <Link href={`/cases/${c.slug}`} style={{ color: "oklch(92% 0 0)" }}>
                    {c.naam}
                  </Link>
                  <span style={{ color: "oklch(68% 0 0)", fontWeight: 400, fontSize: "0.95rem" }}>
                    {" "}· {c.type}
                    {c.plaats ? `, ${c.plaats}` : ""}
                  </span>
                </h3>
                <p style={{ margin: "0 0 10px" }}>{c.resultaat}</p>
                <ul style={{ paddingLeft: "20px", margin: "0 0 10px" }}>
                  {c.kerncijfers.map((k) => (
                    <li key={k.label}>
                      <strong style={{ color: "oklch(92% 0 0)" }}>{k.waarde}</strong> {k.label.toLowerCase()}
                    </li>
                  ))}
                  {c.vindbaarheid && (
                    <li>
                      <strong style={{ color: "oklch(92% 0 0)" }}>
                        {groei(c.vindbaarheid.vertoningenVan, c.vindbaarheid.vertoningenNaar)}
                      </strong>{" "}
                      zoveel vertoningen in Google ({c.vindbaarheid.nulmaand} tegen {c.vindbaarheid.laatsteMaand})
                    </li>
                  )}
                </ul>
                <Link href={`/cases/${c.slug}`} style={linkStyle}>
                  Lees de case van {c.naam}
                </Link>
              </div>
            ))}
            <p>
              Hoe snel worden bedrijven in deze branche beter gevonden? Lees ons{" "}
              <Link href="/onderzoek/online-vindbaarheid-badkamer-keukenbedrijven" style={linkStyle}>
                onderzoek naar de online vindbaarheid van badkamer- en keukenbedrijven
              </Link>
              .
            </p>

            {p.secties.map((s) => (
              <section key={s.titel}>
                <h2 style={h2Style}>{s.titel}</h2>
                {s.inhoud}
              </section>
            ))}

            <h2 id="faq" style={h2Style}>{p.faqTitel}</h2>
            {p.faq.map((f) => (
              <div key={f.q} style={{ marginBottom: "24px" }}>
                <h3 style={{ ...h3Style, marginTop: 0 }}>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}

            <h2 style={h2Style}>Verder lezen</h2>
            <ul style={{ paddingLeft: "20px" }}>
              {p.verwant.map((v) => (
                <li key={v.href}>
                  <Link href={v.href} style={linkStyle}>{v.label}</Link>
                </li>
              ))}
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
              <p style={{ color: "oklch(92% 0 0)", fontWeight: 600, marginBottom: "12px", fontSize: "1.1rem" }}>{p.ctaTitel}</p>
              <p style={{ marginBottom: "20px", color: "oklch(75% 0 0)" }}>{p.ctaTekst}</p>
              <Link href="/afspraak" className="btn btn--blue btn--lg">
                Plan een gratis gesprek {arrowIcon}
              </Link>
            </div>

            <AuthorBlock authors={authors} updated={p.bijgewerktLabel} />
          </article>
        </div>
      </section>
    </>
  )
}
