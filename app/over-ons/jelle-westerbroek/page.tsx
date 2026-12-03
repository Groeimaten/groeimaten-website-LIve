import type { Metadata } from "next"
import FounderProfile from "@/components/FounderProfile"

export const metadata: Metadata = {
  title: "Jelle Westerbroek, co-founder Groeimaten (Meta Ads en funnels)",
  description:
    "Jelle Westerbroek is co-founder van Groeimaten en specialist in Meta Ads, funnels en lead-opvolging voor badkamer-, keuken- en tegelbedrijven met een showroom.",
  alternates: { canonical: "https://groeimaten.com/over-ons/jelle-westerbroek" },
  openGraph: {
    type: "profile",
    title: "Jelle Westerbroek, co-founder Groeimaten",
    description: "Meta Ads, funnels en lead-opvolging voor badkamer-, keuken- en tegelbedrijven.",
    url: "https://groeimaten.com/over-ons/jelle-westerbroek",
    images: ["/images/jelle.webp"],
  },
}

export default function JelleWesterbroekPage() {
  return (
    <FounderProfile
      author="jelle"
      kortAntwoord="Jelle Westerbroek is co-founder van Groeimaten, het marketingbureau voor badkamer-, keuken-, sanitair-, installatie- en tegelbedrijven. Hij begon op zijn 15e met advertentiecampagnes voor keuken- en sanitairbedrijven en is specialist in Facebook- en Instagram-advertenties, funnels en geautomatiseerde opvolging. Hij stuurt op kosten per aanvraag en per showroomafspraak."
      bio={[
        "Jelle begon op zijn 15e al met advertentiecampagnes voor keuken- en sanitairbedrijven. Hij is specialist in Facebook- en Instagram-advertenties en geautomatiseerde opvolgsystemen: van de eerste advertentie tot een bevestigde afspraak in de agenda van de showroom.",
        "Direct, resultaatgericht en snel. Jelle zorgt dat elke euro die een klant in advertenties steekt terugkomt als kwalitatieve afspraken. Daarom rapporteert Groeimaten in aanvragen, showroomafspraken en kosten per afspraak, niet in bereik of klikken.",
      ]}
      feiten={[
        { label: "Rol", waarde: "co-founder van Groeimaten" },
        { label: "Specialisme", waarde: "Meta Ads, funnel-strategie, lead-opvolging, campagne-optimalisatie" },
        { label: "Branches", waarde: "badkamer, keuken, sanitair, installatie en tegels" },
        { label: "Begonnen met adverteren", waarde: "op zijn 15e, voor keuken- en sanitairbedrijven" },
        { label: "Stuurt op", waarde: "kosten per aanvraag en per showroomafspraak" },
      ]}
      geschreven={[]}
      werk={[
        { href: "/cases", label: "Meta Ads-cases: Stoop Keukens, Marquardt Küchen, Bakker Tegels en Badkamers, Grando Keukens" },
        { href: "/meta-ads-badkamerbedrijven", label: "Meta Ads voor badkamerbedrijven" },
        { href: "/diensten#meta-ads", label: "Meta Ads & Funnels" },
      ]}
    />
  )
}
