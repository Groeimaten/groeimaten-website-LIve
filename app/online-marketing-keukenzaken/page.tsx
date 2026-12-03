import type { Metadata } from "next"
import Link from "next/link"
import NicheHub, { h3Style, linkStyle } from "@/components/NicheHub"

const URL = "https://groeimaten.com/online-marketing-keukenzaken"

export const metadata: Metadata = {
  title: "Online marketing voor keukenzaken en keukenstudio's",
  description:
    "Online marketing voor keukenzaken: aanpak in 6 stappen, echte kosten per aanvraag en 3 keukencases met cijfers, waaronder Stoop Keukens: 13 nieuwe klanten en €279.875 omzet.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Online marketing voor keukenzaken en keukenstudio's",
    description: "Aanpak, echte kosten per aanvraag en 3 keukencases met cijfers.",
    url: URL,
  },
}

export default function OnlineMarketingKeukenzakenPage() {
  return (
    <NicheHub
      slug="online-marketing-keukenzaken"
      breadcrumb="Online marketing keukenzaken"
      kicker="Keukenzaken"
      h1="Online marketing voor keukenzaken en keukenstudio's"
      intro="Een keuken koop je niet op een woensdagmiddag. Tussen de eerste inspiratie en het showroombezoek zitten weken tot maanden. Marketing voor een keukenzaak moet dat hele traject afdekken en sturen op afspraken, niet op klikken."
      serviceType="Online marketing voor keukenzaken"
      kortAntwoord="Online marketing voor een keukenzaak werkt als Meta Ads de oriënterende koper bereikt, Google Ads de koper die nu zoekt, en een snelle website beiden omzet in een showroomafspraak. Stoop Keukens haalde zo 312 aanvragen, 45 showroombezoeken en 13 nieuwe klanten: 279.875 euro omzet bij 7.963 euro advertentiebudget."
      datePublished="2026-06-29"
      dateModified="2026-12-03"
      bijgewerktLabel="3 december 2026"
      leestijd="10 min"
      authors={["thomas", "jelle"]}
      feitenTitel="Keukenzaken en hun markt in cijfers"
      feiten={[
        {
          label: "Omzet keuken- en badkamerspeciaalzaken 2022",
          waarde: "3,22 miljard euro (2015: 1,68 miljard)",
          bron: (
            <a href="https://ede.nieuws.nl/zakelijk/omzet-keuken-en-badkamerspeciaalzaken-in-zeven-jaar-tijd-nagenoeg-verdubbeld" style={linkStyle} rel="noopener">
              Retail Insiders, juli 2024
            </a>
          ),
        },
        { label: "Kosten per aanvraag, 3 keukencases", waarde: "max. €14,65 tot €26,80", bron: <Link href="/cases" style={linkStyle}>onze cases, stand 27-09-2026</Link> },
        { label: "Kosten per showroombezoek, Stoop Keukens", waarde: "€177", bron: <Link href="/cases/stoop-keukens" style={linkStyle}>case Stoop</Link> },
        { label: "Rendement op advertentiebudget, Stoop Keukens", waarde: "35x (€279.875 omzet op €7.963)", bron: <Link href="/cases/stoop-keukens" style={linkStyle}>case Stoop</Link> },
        { label: "Vertoningen in Google per maand, Stoop Keukens", waarde: "630 (sep 2025) naar 6.568 (nov 2026)", bron: "Google Search Console via het Groeimaten-dashboard" },
        { label: "Aanvragen, 3 keukencases samen", waarde: "899 aanvragen, 89 afspraken, 17 nieuwe klanten", bron: <Link href="/cases" style={linkStyle}>onze cases</Link> },
      ]}
      feitenToelichting={
        <p>
          Een keuken kost al snel tienduizenden euro&apos;s, dus één extra klant per maand verandert de jaaromzet van een keukenzaak. Daarom rekenen we bij keukenzaken terug vanaf de omzet per verkochte keuken: bij Stoop leverden 13 nieuwe klanten 279.875 euro op, gemiddeld ruim 21.500 euro per klant.
        </p>
      }
      stappenTitel="De aanpak in 6 stappen"
      stappen={[
        { titel: "Kopersprofiel bepalen", tekst: "Midden- of hoogsegment, regio, type woning. Een premium merk als Marquardt Küchen vraagt een andere doelgroep en andere beelden dan een keukenzaak die op maatwerk in de regio concurreert." },
        { titel: "Meta Ads voor inspiratie en oriëntatie", tekst: "Facebook en Instagram zijn de plek waar keukenkopers inspiratie verzamelen. Beelden van de eigen showroom en eigen projecten werken beter dan kortingen." },
        { titel: "Google Ads voor wie klaar is", tekst: "Zoekwoorden als 'keukenzaak' plus plaatsnaam of 'maatwerk keuken laten plaatsen'. Scherp targeten op stad en dienst houdt de klikprijs in de hand." },
        { titel: "Snel nabellen en filteren", tekst: "Elke aanvraag wordt binnen 4 uur gebeld. Wensen, budget en planning worden gecheckt voordat er een afspraak in de agenda komt." },
        { titel: "Website die afspraken maakt", tekst: "Projectfoto's, reviews en één duidelijke afspraakknop. Alle kanalen sturen hierheen, dus een trage of onduidelijke site kost advertentiebudget." },
        { titel: "Vindbaarheid opbouwen", tekst: "Pagina's per plaats en per keukentype, een volledig Google Bedrijfsprofiel en antwoorden op vragen als 'wat kost een maatwerk keuken'. Dit levert aanvragen op zonder klikprijs." },
      ]}
      kostenTitel="Wat kost online marketing voor een keukenzaak?"
      kostenIntro={
        <p>
          Groeimaten publiceert geen vaste tarieven: je krijgt na het gesprek een voorstel, met de garantie van 15 showroomafspraken in 90 dagen (halen we het niet, dan werken we gratis door). Het advertentiebudget gaat rechtstreeks naar Meta en Google. Wat dat budget bij onze klanten opleverde:
        </p>
      }
      kostenNoot={
        <p>
          De goedkoopste aanvraag is niet altijd de beste. Grando had de laagste kosten per aanvraag, Stoop de hoogste omzet per klant. Kijk daarom naar de kosten per showroombezoek en de omzet die eruit kwam. Hoe je dat meet, staat in{" "}
          <Link href="/blog/leadgeneratie-keukenbranche" style={linkStyle}>leadgeneratie in de keukenbranche</Link>.
        </p>
      }
      caseSlugs={["stoop-keukens", "marquardt-kuchen-amersfoort", "grando-keukens-hazerswoude"]}
      casesIntro={<p>Drie keukenzaken in drie segmenten: een gevestigd keukenbedrijf, een premium merk en een keukenzaak in een regio met veel concurrentie.</p>}
      secties={[
        {
          titel: "Welke kanalen werken voor keukenzaken?",
          inhoud: (
            <>
              <h3 style={h3Style}>Meta Ads: de eerste zijn die de koper ziet</h3>
              <p>
                Iemand die een keuken overweegt, scrolt door inspiratiefoto&apos;s en slaat stijlen op. Een goed opgezette Meta Ads-campagne bereikt die persoon al voordat hij gaat zoeken. Dat geeft jou de kans om de eerste showroom te zijn die hij ziet, en de eerste indruk telt bij een aankoop van deze omvang.
              </p>
              <h3 style={h3Style}>Google Ads: voor wie al wil kopen</h3>
              <p>
                Wie zoekt op &ldquo;keukenstudio Rotterdam&rdquo; is niet meer aan het oriënteren. Populaire zoektermen als &ldquo;nieuwe keuken&rdquo; zijn duur per klik; combineer daarom dienst en plaats en sluit irrelevante zoekopdrachten actief uit. Zie{" "}
                <Link href="/keukenbedrijf-google-ads" style={linkStyle}>Google Ads voor keukenbedrijven</Link>.
              </p>
              <h3 style={h3Style}>SEO en Google Bedrijfsprofiel</h3>
              <p>
                Advertenties stoppen als het budget op is, SEO niet. Bij Stoop groeiden de vertoningen in Google in ruim een jaar van 630 naar 6.568 per maand. Begin met{" "}
                <Link href="/google-mijn-bedrijf-keukenstudio" style={linkStyle}>het Google Bedrijfsprofiel</Link>,{" "}
                <Link href="/google-reviews-keukenstudio" style={linkStyle}>reviews</Link> en{" "}
                <Link href="/blog/seo-voor-keukenstudio" style={linkStyle}>SEO voor je keukenstudio</Link>.
              </p>
            </>
          ),
        },
        {
          titel: "Waarom een gespecialiseerd bureau voor keukenzaken?",
          inhoud: (
            <p>
              Een bureau dat ook bakkerijen en kappers bedient, kent jouw koper niet. Wij werken alleen voor badkamer-, keuken-, sanitair-, installatie- en tegelbedrijven. We weten hoe lang het beslissingsproces duurt, welke bezwaren keukenkopers hebben en welke beelden een afspraak opleveren in plaats van een like. Die kennis zit in elke advertentie, en we rapporteren in afspraken en omzet. Meer over het verschil tussen bureaus in{" "}
              <Link href="/blog/digital-marketing-bureau-keuken-badkamer" style={linkStyle}>een digital marketing bureau voor keuken en badkamer kiezen</Link>.
            </p>
          ),
        },
        {
          titel: "De website als conversiemachine",
          inhoud: (
            <ul style={{ paddingLeft: "20px" }}>
              <li>Laadt op mobiel binnen 2,5 seconden; elke seconde extra kost aanvragen.</li>
              <li>Eigen projectfoto&apos;s per keukenstijl, geen stockbeelden.</li>
              <li>Eén duidelijke afspraakknop op elke pagina, plus bellen of WhatsApp.</li>
              <li>Reviews en het Google-cijfer zichtbaar boven de vouw.</li>
              <li>
                Pagina&apos;s per plaats in je werkgebied. Wat er verder op moet, staat in{" "}
                <Link href="/blog/website-laten-maken-keukenbedrijf" style={linkStyle}>website laten maken voor een keukenbedrijf</Link>.
              </li>
            </ul>
          ),
        },
      ]}
      faqTitel="Veelgestelde vragen over online marketing voor keukenzaken"
      faq={[
        {
          q: "Wat is online marketing voor keukenzaken?",
          a: "Online marketing voor keukenzaken is de combinatie van Meta Ads, Google Ads, SEO en een website die samen zorgen voor geplande showroomafspraken. Het verschil met algemene marketing: een keukenkoper oriënteert zich weken tot maanden, dus elk kanaal moet een andere fase van dat traject afdekken.",
        },
        {
          q: "Wat kost een aanvraag voor een nieuwe keuken via Meta Ads?",
          a: "Bij drie keukenzaken van Groeimaten kostte een aanvraag via Meta Ads maximaal 14,65 tot 26,80 euro. Bij Stoop Keukens kostte een showroombezoek 177 euro, en leverden 13 nieuwe klanten samen 279.875 euro omzet op bij 7.963 euro advertentiebudget.",
        },
        {
          q: "Werkt Meta Ads of Google Ads beter voor een keukenzaak?",
          a: "Beide, voor een andere fase. Meta Ads bereikt de koper die zich oriënteert en levert bij onze keukencases veel aanvragen per euro op. Google Ads bereikt wie al zoekt naar een keukenzaak in zijn plaats. De meeste keukenzaken beginnen met Meta Ads en voegen Google Ads toe voor de zoekers.",
        },
        {
          q: "Hoeveel aanvragen worden een showroomafspraak?",
          a: "Bij onze drie keukencases werden 899 aanvragen samen 89 afspraken, ongeveer 1 op de 10. Snel nabellen maakt het verschil: Groeimaten belt elke aanvraag binnen 4 uur en plant alleen mensen in met een serieuze vraag en planning.",
        },
        {
          q: "Hoe lang duurt het voordat SEO werkt voor een keukenzaak?",
          a: "Reken op maanden, niet weken. Bij Stoop Keukens groeiden de vertoningen in Google van 630 in september 2025 naar 6.568 in november 2026. Advertenties vullen intussen de agenda; SEO maakt je op termijn minder afhankelijk van advertentiebudget.",
        },
        {
          q: "Wat moet een keukenzaak overslaan in online marketing?",
          a: "Sla kortingsadvertenties, leadplatforms die aanvragen aan meerdere zaken verkopen en social media zonder campagnestrategie over. Ze trekken prijsjagers aan. Investeer in beelden van je eigen showroom, snelle opvolging en een website met één duidelijke afspraakknop.",
        },
      ]}
      verwant={[
        { href: "/online-marketing-badkamerbedrijven", label: "Online marketing voor badkamerbedrijven" },
        { href: "/blog/leadgeneratie-keukenbranche", label: "Leadgeneratie in de keukenbranche" },
        { href: "/lead-generatie-keukenstudio", label: "Leadgeneratie voor keukenstudio's" },
        { href: "/klanten-werven-keukenstudio", label: "Klanten werven als keukenstudio" },
        { href: "/blog/meer-aanvragen-keukenstudio", label: "Meer aanvragen voor je keukenstudio" },
        { href: "/blog/conversie-optimalisatie-keukenstudio", label: "Conversie-optimalisatie voor keukenstudio's" },
        { href: "/keukenbedrijf-google-ads", label: "Google Ads voor keukenbedrijven" },
        { href: "/blog/seo-voor-keukenstudio", label: "SEO voor een keukenstudio" },
        { href: "/blog/google-ranking-keukenbedrijf", label: "Hoger in Google als keukenbedrijf" },
        { href: "/blog/website-laten-maken-keukenbedrijf", label: "Website laten maken voor een keukenbedrijf" },
        { href: "/keuken-website-bouwen", label: "Keukenwebsite laten bouwen" },
        { href: "/google-mijn-bedrijf-keukenstudio", label: "Google Bedrijfsprofiel voor keukenstudio's" },
        { href: "/google-reviews-keukenstudio", label: "Google reviews voor keukenstudio's" },
        { href: "/email-marketing-keuken", label: "E-mailmarketing voor keukenzaken" },
        { href: "/lead-nurturing-keuken-sanitair", label: "Lead nurturing in keuken en sanitair" },
        { href: "/meer-showroomafspraken", label: "Meer showroomafspraken" },
        { href: "/cases/stoop-keukens", label: "Case: Stoop Keukens" },
        { href: "/cases/marquardt-kuchen-amersfoort", label: "Case: Marquardt Küchen Amersfoort" },
        { href: "/cases/grando-keukens-hazerswoude", label: "Case: Grando Keukens Hazerswoude" },
      ]}
      ctaTitel="Wil je weten wat dit voor jouw keukenzaak oplevert?"
      ctaTekst="Plan een gratis gesprek van een uur. We kijken naar je showroom, je regio en je segment en vertellen eerlijk of 15 afspraken in 90 dagen haalbaar is."
    />
  )
}
