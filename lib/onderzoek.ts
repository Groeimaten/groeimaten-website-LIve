// Onderzoek "Online vindbaarheid van badkamer- en keukenbedrijven in Nederland".
// Bron: Google Search Console via het Groeimaten-dashboard, volledige kalendermaanden, opgehaald 3 december 2026.
// Anoniem: alleen branche en startmaand, geen bedrijfsnamen, geen gegevens van bezoekers of aanvragers.

export const ONDERZOEK_URL = "/onderzoek/online-vindbaarheid-badkamer-keukenbedrijven"
export const ONDERZOEK_DATUM = "2026-12-03"
export const ONDERZOEK_DATUM_LABEL = "3 december 2026"

export type OnderzoekRij = {
  code: string
  branche: string
  startmaand: string
  vertoningenVan: number
  vertoningenNaar: number
  klikkenVan: number
  klikkenNaar: number
}

// Startmaand = eerste volledige maand met data in het dashboard. Eindmaand = november 2026.
export const ONDERZOEK_RIJEN: OnderzoekRij[] = [
  { code: "A", branche: "Keukenzaak", startmaand: "sep 2025", vertoningenVan: 630, vertoningenNaar: 6568, klikkenVan: 11, klikkenNaar: 69 },
  { code: "B", branche: "Installatiebedrijf", startmaand: "feb 2026", vertoningenVan: 12150, vertoningenNaar: 17136, klikkenVan: 151, klikkenNaar: 253 },
  { code: "C", branche: "Tegel- en badkamerbedrijf", startmaand: "mei 2026", vertoningenVan: 194, vertoningenNaar: 3927, klikkenVan: 29, klikkenNaar: 23 },
  { code: "D", branche: "Tegel- en sanitairbedrijf", startmaand: "jul 2026", vertoningenVan: 4713, vertoningenNaar: 11790, klikkenVan: 50, klikkenNaar: 117 },
  { code: "E", branche: "Keukenmontagebedrijf", startmaand: "aug 2026", vertoningenVan: 5329, vertoningenNaar: 4814, klikkenVan: 125, klikkenNaar: 105 },
  { code: "F", branche: "Keukenzaak", startmaand: "sep 2026", vertoningenVan: 1344, vertoningenNaar: 1476, klikkenVan: 13, klikkenNaar: 9 },
]

export function pct(van: number, naar: number): string {
  const p = Math.round(((naar - van) / van) * 100)
  return `${p > 0 ? "+" : ""}${p}%`
}

const som = (f: (r: OnderzoekRij) => number) => ONDERZOEK_RIJEN.reduce((a, r) => a + f(r), 0)

export const ONDERZOEK_TOTAAL = {
  bedrijven: ONDERZOEK_RIJEN.length,
  vertoningenVan: som((r) => r.vertoningenVan),
  vertoningenNaar: som((r) => r.vertoningenNaar),
  klikkenVan: som((r) => r.klikkenVan),
  klikkenNaar: som((r) => r.klikkenNaar),
}
