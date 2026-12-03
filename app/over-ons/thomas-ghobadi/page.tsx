import type { Metadata } from "next"
import FounderProfile from "@/components/FounderProfile"

export const metadata: Metadata = {
  title: "Thomas Ghobadi, co-founder Groeimaten (websites, SEO en AI-vindbaarheid)",
  description:
    "Thomas Ghobadi is co-founder van Groeimaten en specialist in websites, SEO en vindbaarheid in Google en AI-zoekmachines voor badkamer-, keuken- en tegelbedrijven.",
  alternates: { canonical: "https://groeimaten.com/over-ons/thomas-ghobadi" },
  openGraph: {
    type: "profile",
    title: "Thomas Ghobadi, co-founder Groeimaten",
    description: "Websites, SEO en AI-vindbaarheid voor badkamer-, keuken- en tegelbedrijven.",
    url: "https://groeimaten.com/over-ons/thomas-ghobadi",
    images: ["/images/thomas.webp"],
  },
}

export default function ThomasGhobadiPage() {
  return (
    <FounderProfile
      author="thomas"
      kortAntwoord="Thomas Ghobadi is co-founder van Groeimaten, het marketingbureau voor badkamer-, keuken-, sanitair-, installatie- en tegelbedrijven. Hij begon op zijn 14e met websites bouwen en richt zich op website development, SEO en vindbaarheid in Google en AI-zoekmachines. Hij schrijft de kennisartikelen op groeimaten.com en baseert ze op de cijfers uit het Groeimaten-dashboard."
      bio={[
        "Thomas begon op zijn 14e met websites bouwen. Vandaag specialiseert hij zich in website development en Google ranking voor keuken- en sanitairbedrijven, zodat een bedrijf niet alleen gevonden wordt, maar ook gekozen. Van technische SEO tot AI-zoekoptimalisatie: hij werkt aan resultaten die je in Search Console terugziet.",
        "Samen met Jelle Westerbroek richtte hij Groeimaten op. Waar Jelle zorgt dat advertenties showroomafspraken opleveren, zorgt Thomas dat een bedrijf ook zonder advertentiebudget gevonden wordt: snelle websites, pagina's die de vragen van klanten letterlijk beantwoorden en vermeldingen in AI-antwoorden.",
      ]}
      feiten={[
        { label: "Rol", waarde: "co-founder van Groeimaten" },
        { label: "Specialisme", waarde: "website development, SEO, Google & AI Ranking, conversie-optimalisatie" },
        { label: "Branches", waarde: "badkamer, keuken, sanitair, installatie en tegels" },
        { label: "Begonnen met websites bouwen", waarde: "op zijn 14e" },
        { label: "Bron van zijn cijfers", waarde: "het Groeimaten-dashboard met Search Console- en GA4-data van onze klanten" },
      ]}
      geschreven={[
        { href: "/online-marketing-badkamerbedrijven", label: "Online marketing voor badkamerbedrijven" },
        { href: "/online-marketing-sanitairbedrijven", label: "Online marketing voor sanitairbedrijven" },
        { href: "/online-marketing-keukenzaken", label: "Online marketing voor keukenzaken" },
        { href: "/blog/website-laten-maken-keukenbedrijf", label: "Website laten maken voor een keukenbedrijf" },
        { href: "/blog/google-ads-badkamerbedrijf", label: "Google Ads voor een badkamerbedrijf" },
        { href: "/blog/seo-voor-keukenstudio", label: "SEO voor een keukenstudio" },
        { href: "/blog/google-ranking-keukenbedrijf", label: "Hoger in Google als keukenbedrijf" },
        { href: "/blog/badkamer-leads-genereren", label: "Badkamer leads genereren" },
        { href: "/blog", label: "Alle artikelen" },
      ]}
      werk={[
        { href: "/cases", label: "Cases van Groeimaten, waaronder de nieuwe website van Ter Haar Tegeltechniek" },
        { href: "/diensten#websites", label: "Website Development" },
        { href: "/diensten#seo", label: "Google & AI Ranking" },
      ]}
    />
  )
}
