// Casegegevens: één bron voor /cases/{slug}, de niche-hoofdpagina's, llms-full.txt en het onderzoek.
// Alleen klanten die al publiek als case op groeimaten.com stonden (stand /cases 27 september 2026).
// Meta Ads-cijfers: zoals gepubliceerd op /cases. Vindbaarheidscijfers: Google Search Console via het
// Groeimaten-dashboard, volledige kalendermaanden, opgehaald 3 december 2026. Alleen totalen, nooit leads.

import type { AuthorKey } from "@/lib/entity"

export type CaseNiche = "badkamer" | "keuken" | "sanitair" | "installatie" | "tegels"

export type Case = {
  slug: string
  naam: string
  plaats?: string
  type: string
  diensten: string[]
  niches: CaseNiche[]
  auteurs: AuthorKey[]
  kortAntwoord: string
  uitdaging: string
  aanpak: string
  resultaat: string
  kerncijfers: { label: string; waarde: string }[]
  meta?: {
    periode: string
    aanvragen: number
    kostenPerAanvraag: string
    afspraken: number
    afsprakenLabel: string
    kostenPerAfspraak?: string
    nieuweKlanten: number
    omzet: string
    adspend?: string
    roas?: string
  }
  vindbaarheid?: {
    nulmaand: string
    laatsteMaand: string
    vertoningenVan: number
    vertoningenNaar: number
    klikkenVan: number
    klikkenNaar: number
    toelichting: string
  }
  website?: string
  bijgewerkt: string
}

export const CASES: Case[] = [
  {
    slug: "stoop-keukens",
    naam: "Stoop Keukens",
    type: "Keukenbedrijf met showroom",
    diensten: ["Meta Ads", "Lead-opvolging", "Website en SEO"],
    niches: ["keuken"],
    auteurs: ["jelle", "thomas"],
    kortAntwoord:
      "Stoop Keukens haalde met Meta Ads en snelle opvolging in ruim 13 maanden 312 aanvragen voor 25,52 euro per stuk, 45 showroombezoeken en 13 nieuwe klanten, samen 279.875 euro omzet exclusief btw bij 7.963 euro advertentiebudget. Tussen september 2025 en november 2026 groeiden de maandelijkse vertoningen in Google van 630 naar 6.568.",
    uitdaging:
      "Stoop Keukens had een sterke merknaam maar miste een structureel systeem voor nieuwe showroomafspraken. De instroom was onvoorspelbaar en afhankelijk van mond-tot-mondreclame.",
    aanpak:
      "We bouwden een gerichte Meta Ads-funnel op het juiste klantsegment. Automatische lead-opvolging zorgde voor een snelle reactietijd en een hogere opkomst bij afspraken. Daarnaast werken we aan de website en de vindbaarheid in Google, zodat klanten die zelf zoeken Stoop ook vinden.",
    resultaat:
      "In ruim 13 maanden: 312 aanvragen voor 25,52 euro per stuk, 45 showroombezoeken voor 177 euro per bezoek en 13 nieuwe klanten. Samen 279.875 euro omzet exclusief btw bij 7.963 euro advertentiebudget, ruim 35 keer de investering.",
    kerncijfers: [
      { label: "Omzet excl. btw", waarde: "€279.875" },
      { label: "ROAS", waarde: "35x" },
      { label: "Nieuwe klanten", waarde: "13" },
      { label: "Vertoningen in Google per maand", waarde: "630 naar 6.568" },
    ],
    meta: {
      periode: "augustus 2025 tot 27 september 2026",
      aanvragen: 312,
      kostenPerAanvraag: "€25,52",
      afspraken: 45,
      afsprakenLabel: "showroombezoeken",
      kostenPerAfspraak: "€177",
      nieuweKlanten: 13,
      omzet: "€279.875",
      adspend: "€7.963",
      roas: "35x",
    },
    vindbaarheid: {
      nulmaand: "september 2025",
      laatsteMaand: "november 2026",
      vertoningenVan: 630,
      vertoningenNaar: 6568,
      klikkenVan: 11,
      klikkenNaar: 69,
      toelichting:
        "September 2025 is de eerste volledige maand met Search Console-data in ons dashboard. In november 2026 zakte de gemiddelde positie na de Google-update van 19 november, terwijl het aantal vertoningen juist steeg: de site wordt op meer zoekopdrachten getoond, maar op een deel daarvan lager.",
    },
    bijgewerkt: "3 december 2026",
  },
  {
    slug: "marquardt-kuchen-amersfoort",
    naam: "Marquardt Küchen Amersfoort",
    plaats: "Amersfoort",
    type: "Premium keukenmerk met showroom",
    diensten: ["Meta Ads"],
    niches: ["keuken"],
    auteurs: ["jelle"],
    kortAntwoord:
      "Marquardt Küchen Amersfoort, een premium keukenmerk in het hoogsegment, kreeg sinds januari 2026 via Meta Ads 294 aanvragen voor maximaal 26,80 euro per stuk. Daaruit kwamen 30 showroomafspraken en 2 verkochte keukens, goed voor minimaal 41.859 euro omzet exclusief btw. Niet elke afspraak heeft al een uitkomst.",
    uitdaging:
      "Marquardt Küchen had online te weinig bereik in het eigen werkgebied. Er was geen structureel systeem om kwalitatieve leads aan te trekken voor het premium segment.",
    aanpak:
      "Gerichte Meta Ads-campagnes op het premium kopersprofiel in de regio Amersfoort. Focus op kwaliteit boven kwantiteit, met scherpe doelgroepselectie.",
    resultaat:
      "Sinds januari 2026: 294 aanvragen voor maximaal 26,80 euro per stuk, 30 showroomafspraken en 2 verkochte keukens. Goed voor minimaal 41.859 euro omzet exclusief btw. Nog niet elke afspraak heeft een uitkomst, dus dit cijfer kan alleen nog stijgen.",
    kerncijfers: [
      { label: "Omzet excl. btw", waarde: "€41.859+" },
      { label: "Showroomafspraken", waarde: "30" },
      { label: "Per aanvraag", waarde: "max. €26,80" },
    ],
    meta: {
      periode: "januari 2026 tot 27 september 2026",
      aanvragen: 294,
      kostenPerAanvraag: "max. €26,80",
      afspraken: 30,
      afsprakenLabel: "showroomafspraken",
      nieuweKlanten: 2,
      omzet: "€41.859+",
    },
    bijgewerkt: "3 december 2026",
  },
  {
    slug: "bakker-tegels-en-badkamers",
    naam: "Bakker Tegels en Badkamers",
    plaats: "Vlaardingen",
    type: "Tegel- en badkamerspecialist met showroom",
    diensten: ["Meta Ads", "Lead-opvolging"],
    niches: ["badkamer", "tegels", "sanitair"],
    auteurs: ["jelle"],
    kortAntwoord:
      "Bakker Tegels en Badkamers in Vlaardingen kreeg sinds april 2026 via Meta Ads 202 badkameraanvragen voor 21,25 euro per stuk. Dat leverde 12 afspraken en 2 nieuwe klanten op, samen 42.149 euro omzet exclusief btw bij 4.292 euro advertentiebudget: bijna 10 keer de investering.",
    uitdaging:
      "Bakker had een mooie showroom, maar geen voorspelbare manier om nieuwe badkamerklanten binnen te halen. Nieuwe aanvragen kwamen vooral uit mond-tot-mondreclame.",
    aanpak:
      "Meta Ads-campagnes gericht op huiseigenaren in de regio die een nieuwe badkamer overwegen, met een aanvraagfunnel en snelle opvolging zodat afspraken ook echt doorgaan.",
    resultaat:
      "Sinds april 2026: 202 aanvragen voor 21,25 euro per stuk, 12 afspraken en 2 nieuwe klanten. Samen goed voor 42.149 euro omzet exclusief btw bij 4.292 euro advertentiebudget.",
    kerncijfers: [
      { label: "Omzet excl. btw", waarde: "€42.149" },
      { label: "ROAS", waarde: "9,8x" },
      { label: "Per aanvraag", waarde: "€21,25" },
    ],
    meta: {
      periode: "april 2026 tot 27 september 2026",
      aanvragen: 202,
      kostenPerAanvraag: "€21,25",
      afspraken: 12,
      afsprakenLabel: "afspraken",
      nieuweKlanten: 2,
      omzet: "€42.149",
      adspend: "€4.292",
      roas: "9,8x",
    },
    bijgewerkt: "3 december 2026",
  },
  {
    slug: "grando-keukens-hazerswoude",
    naam: "Grando Keukens Hazerswoude",
    plaats: "Hazerswoude-Dorp",
    type: "Keukenzaak met showroom",
    diensten: ["Meta Ads"],
    niches: ["keuken"],
    auteurs: ["jelle"],
    kortAntwoord:
      "Grando Keukens in Hazerswoude-Dorp kreeg sinds maart 2026 via Meta Ads 293 aanvragen voor maximaal 14,65 euro per stuk, in een regio met veel keukenzaken dicht op elkaar. Dat leverde 14 afspraken en 2 nieuwe klanten op, goed voor minimaal 27.273 euro omzet exclusief btw, zonder te concurreren op prijs.",
    uitdaging:
      "In de regio zitten veel keukenzaken dicht op elkaar. Grando wilde opvallen bij mensen die serieus een nieuwe keuken zoeken, zonder te concurreren op prijs.",
    aanpak:
      "Meta Ads op het juiste kopersprofiel in de regio, met creatives die de showroom en het vakmanschap laten zien in plaats van kortingen.",
    resultaat:
      "Sinds maart 2026: 293 aanvragen voor maximaal 14,65 euro per stuk, 14 afspraken en 2 nieuwe klanten. Goed voor minimaal 27.273 euro omzet exclusief btw. Nog niet elke afspraak heeft een uitkomst, dus dit cijfer kan alleen nog stijgen.",
    kerncijfers: [
      { label: "Omzet excl. btw", waarde: "€27.273+" },
      { label: "ROAS", waarde: "6,3x+" },
      { label: "Per aanvraag", waarde: "max. €14,65" },
    ],
    meta: {
      periode: "maart 2026 tot 27 september 2026",
      aanvragen: 293,
      kostenPerAanvraag: "max. €14,65",
      afspraken: 14,
      afsprakenLabel: "afspraken",
      nieuweKlanten: 2,
      omzet: "€27.273+",
      roas: "6,3x+",
    },
    bijgewerkt: "3 december 2026",
  },
  {
    slug: "ter-haar-tegeltechniek",
    naam: "Ter Haar Tegeltechniek",
    type: "Sanitair- en tegelspecialist met webshop",
    diensten: ["Website en webshop", "SEO", "Google & AI Ranking"],
    niches: ["tegels", "sanitair", "badkamer", "installatie"],
    auteurs: ["thomas"],
    kortAntwoord:
      "Ter Haar Tegeltechniek verving drie trage, verouderde websites door één snelle website met webshop waarin meer dan 400 sanitairproducten direct te bestellen zijn. Daarna groeide de vindbaarheid: van 4.713 vertoningen en 50 klikken in Google in juli 2026 naar 11.790 vertoningen en 117 klikken in november 2026.",
    uitdaging:
      "Ter Haar had drie losse websites, waaronder een aparte webshop, die allemaal verouderd en extreem traag waren. Door de verspreide opzet was het beheer omslachtig en de gebruikerservaring ondermaats.",
    aanpak:
      "We ontwikkelden één moderne omgeving die website en webshop combineert, met snelle laadtijden en overzichtelijk beheer. Daarna werken we elke week aan de vindbaarheid: pagina's per dienst en plaats, antwoorden op de vragen van badkamerklanten en een volledig Google Bedrijfsprofiel.",
    resultaat:
      "Drie trage sites vervangen door één snelle omgeving met meer dan 400 sanitairproducten online. Vertoningen in Google per maand van 4.713 (juli 2026) naar 11.790 (november 2026), klikken van 50 naar 117.",
    kerncijfers: [
      { label: "Sites samengevoegd", waarde: "3 naar 1" },
      { label: "Producten online", waarde: "400+" },
      { label: "Vertoningen in Google per maand", waarde: "4.713 naar 11.790" },
      { label: "Klikken per maand", waarde: "50 naar 117" },
    ],
    vindbaarheid: {
      nulmaand: "juli 2026",
      laatsteMaand: "november 2026",
      vertoningenVan: 4713,
      vertoningenNaar: 11790,
      klikkenVan: 50,
      klikkenNaar: 117,
      toelichting:
        "Juli 2026 is de eerste volledige maand met Search Console-data in ons dashboard. Na de Google-update van 19 november daalden een aantal lokale posities; de vertoningen en klikken over de hele maand november lagen toch het hoogst sinds de start.",
    },
    website: "Website en webshop gebouwd door Groeimaten",
    bijgewerkt: "3 december 2026",
  },
]

export function getCase(slug: string) {
  return CASES.find((c) => c.slug === slug)
}

export function casesVoorNiche(niche: CaseNiche) {
  return CASES.filter((c) => c.niches.includes(niche))
}

export function groei(van: number, naar: number) {
  return `${Math.round((naar / van) * 10) / 10}`.replace(".", ",") + "x"
}
