import Link from "next/link"
import Image from "next/image"
import { AUTHORS, type AuthorKey } from "@/lib/entity"

// Auteursblok onder elke blog, hoofdpagina en case: wie het schreef en waarom die persoon het weet.
export default function AuthorBlock({
  authors = ["thomas"],
  updated,
}: {
  authors?: AuthorKey[]
  updated?: string
}) {
  return (
    <aside
      aria-label="Over de auteur"
      style={{
        marginTop: "52px",
        padding: "24px",
        borderRadius: "12px",
        border: "1px solid oklch(22% 0 0)",
        backgroundColor: "oklch(13% 0 0)",
        display: "grid",
        gap: "20px",
      }}
    >
      {authors.map((key) => {
        const a = AUTHORS[key]
        const path = `/over-ons/${a.slug}`
        return (
          <div key={key} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
            <Image
              src={a.photo}
              alt={`Portret van ${a.name}`}
              width={64}
              height={64}
              style={{ borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
            />
            <div style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "oklch(78% 0 0)" }}>
              <p style={{ margin: 0, color: "oklch(92% 0 0)", fontWeight: 600 }}>
                Geschreven door{" "}
                <Link href={path} style={{ color: "oklch(72% 0.09 75)" }}>
                  {a.name}
                </Link>
              </p>
              <p style={{ margin: "2px 0 8px", color: "oklch(68% 0 0)", fontSize: "0.88rem" }}>{a.jobTitle}</p>
              <p style={{ margin: 0 }}>
                <strong style={{ color: "oklch(88% 0 0)" }}>Waarom {a.name.split(" ")[0]} dit weet:</strong> {a.waarom}
              </p>
              {a.linkedin && (
                <p style={{ margin: "8px 0 0", fontSize: "0.88rem" }}>
                  <a href={a.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "oklch(72% 0.09 75)" }}>
                    {a.name} op LinkedIn
                  </a>
                </p>
              )}
            </div>
          </div>
        )
      })}
      {updated && (
        <p style={{ margin: 0, fontSize: "0.85rem", color: "oklch(68% 0 0)" }}>Laatst bijgewerkt: {updated}</p>
      )}
    </aside>
  )
}
