"use client"

import Link from "next/link"
import { useCleanPathname } from "@/lib/use-clean-pathname"
import { TAART_BEDRIJVEN } from "@/lib/taartaanval"

// Pagina's die de afsprakenscan al in hun eigen hero of CTA hebben.
const HIDDEN_PATHS = [
  "/",
  "/contact",
  "/afspraak",
  "/privacy",
  "/diensten",
  "/cases",
  "/plannen",
  "/over-ons",
  "/sitemap-overzicht",
  "/kigo",
  // Taartaanval-pagina's: niet pushen naar een afspraak
  ...TAART_BEDRIJVEN.map((b) => `/${b.slug}`),
]

export default function OfferBand() {
  const pathname = useCleanPathname()
  if (HIDDEN_PATHS.includes(pathname)) return null

  return (
    <section className="offer-band" aria-label="Gratis afsprakenscan">
      <div className="container offer-band__inner">
        <div>
          <span className="offer-band__label">Gratis afsprakenscan</span>
          <p className="offer-band__title">
            Hoeveel showroomafspraken zitten er in jouw regio? <em>In een uur weet je het.</em>
          </p>
          <p className="offer-band__sub">We rekenen het door met jouw cijfers en je houdt het plan. We werken met maximaal 2 zaken per regio.</p>
        </div>
        <Link href="/afspraak" className="btn btn--blue btn--lg">
          Plan je afsprakenscan
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </section>
  )
}
