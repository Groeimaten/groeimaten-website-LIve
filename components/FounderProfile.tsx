import Link from "next/link"
import Image from "next/image"
import { AUTHORS, ORG_ID, SITE_URL, personSchema, type AuthorKey } from "@/lib/entity"

const linkStyle = { color: "oklch(72% 0.09 75)" } as const
const h2Style = {
  color: "oklch(95% 0 0)",
  fontSize: "clamp(1.3rem, 3vw, 1.75rem)",
  fontWeight: 700,
  marginTop: "48px",
  marginBottom: "16px",
  lineHeight: "1.3",
} as const

export type FounderLink = { href: string; label: string }

export default function FounderProfile({
  author,
  kortAntwoord,
  bio,
  feiten,
  geschreven,
  werk,
}: {
  author: AuthorKey
  kortAntwoord: string
  bio: string[]
  feiten: { label: string; waarde: string }[]
  geschreven: FounderLink[]
  werk: FounderLink[]
}) {
  const a = AUTHORS[author]
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: a.url,
    name: `${a.name}, co-founder van Groeimaten`,
    mainEntity: { ...personSchema(author), description: kortAntwoord },
    about: { "@id": ORG_ID },
  }
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Over ons", item: `${SITE_URL}/over-ons` },
      { "@type": "ListItem", position: 3, name: a.name, item: a.url },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="page-hero page-hero--split" style={{ paddingBottom: "48px" }}>
        <div className="page-hero__glow page-hero__glow--1" aria-hidden="true" />
        <div className="page-hero__glow page-hero__glow--2" aria-hidden="true" />
        <div className="container">
          <div style={{ maxWidth: "780px", paddingTop: "120px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", fontSize: "0.85rem" }}>
              <Link href="/over-ons" style={{ ...linkStyle, textDecoration: "none" }}>Over ons</Link>
              <span style={{ color: "oklch(60% 0 0)" }}>›</span>
              <span style={{ color: "oklch(70% 0 0)" }}>{a.name}</span>
            </div>
            <span className="section-label">Co-founder</span>
            <div style={{ display: "flex", gap: "24px", alignItems: "center", marginTop: "12px", flexWrap: "wrap" }}>
              <Image
                src={a.photo}
                alt={`Portret van ${a.name}`}
                width={120}
                height={120}
                priority
                style={{ borderRadius: "50%", objectFit: "cover" }}
              />
              <h1 className="page-hero__title" style={{ fontSize: "clamp(1.9rem, 5vw, 3rem)", lineHeight: 1.15, margin: 0 }}>
                {a.name}
              </h1>
            </div>
            <p className="page-hero__subtitle" style={{ marginTop: "20px" }}>{a.jobTitle}</p>
          </div>
        </div>
      </section>

      <section className="service-detail" style={{ paddingTop: "20px", paddingBottom: "80px" }}>
        <div className="container">
          <article style={{ maxWidth: "760px", color: "oklch(80% 0 0)", lineHeight: 1.85, fontSize: "1.05rem" }}>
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
                <strong>Kort antwoord:</strong> {kortAntwoord}
              </p>
            </div>

            {bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}

            <h2 style={h2Style}>In het kort</h2>
            <ul style={{ paddingLeft: "20px" }}>
              {feiten.map((f) => (
                <li key={f.label}>
                  <strong style={{ color: "oklch(92% 0 0)" }}>{f.label}:</strong> {f.waarde}
                </li>
              ))}
            </ul>

            {geschreven.length > 0 && (
              <>
                <h2 style={h2Style}>Wat {a.name.split(" ")[0]} schreef op groeimaten.com</h2>
                <ul style={{ paddingLeft: "20px" }}>
                  {geschreven.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} style={linkStyle}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {werk.length > 0 && (
              <>
                <h2 style={h2Style}>Resultaten en werk</h2>
                <ul style={{ paddingLeft: "20px" }}>
                  {werk.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} style={linkStyle}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 style={h2Style}>Contact</h2>
            <p>
              Plan een gratis strategiegesprek via{" "}
              <Link href="/afspraak" style={linkStyle}>de afsprakenpagina</Link>
              {a.linkedin ? (
                <>
                  {" "}of volg {a.name.split(" ")[0]} op{" "}
                  <a href={a.linkedin} target="_blank" rel="noopener noreferrer" style={linkStyle}>LinkedIn</a>
                </>
              ) : null}
              . Meer over het team staat op <Link href="/over-ons" style={linkStyle}>Over ons</Link>.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
