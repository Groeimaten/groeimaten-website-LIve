import type { Metadata } from "next"
import Link from "next/link"
import NicheHub, { h3Style, linkStyle } from "@/components/NicheHub"

const URL = "https://groeimaten.com/online-marketing-sanitairbedrijven"

export const metadata: Metadata = {
  title: "Online marketing voor sanitairbedrijven: aanpak, kosten en cases",
  description:
    "Online marketing voor sanitairbedrijven: spoedklant en renovatieklant apart bereiken, wat een aanvraag kost (€21,25 bij Bakker) en 2 cases met cijfers uit Google en Meta Ads.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Online marketing voor sanitairbedrijven",
    description: "Aanpak, echte kosten per aanvraag en 2 cases met cijfers voor sanitairbedrijven.",
    url: URL,
  },
}

export default function OnlineMarketingSanitairbedrijvenPage() {
  return (
    <NicheHub
      slug="online-marketing-sanitairbedrijven"
      breadcrumb="Online marketing sanitairbedrijven"
      kicker="Sanitairbedrijven"
      h1="Online marketing voor sanitairbedrijven"
      intro="Een sanitairbedrijf heeft twee soorten klanten: de klant met een lekkage die nu belt, en de klant die al maanden over een nieuwe badkamer nadenkt. Online marketing werkt pas als je die twee apart bereikt."
      serviceType="Online marketing voor sanitairbedrijven"
      kortAntwoord="Online marketing voor een sanitairbedrijf werkt het best met twee sporen: Google Ads en een snel Google Bedrijfsprofiel voor de klant die nu zoekt, en Meta Ads plus SEO voor de renovatieklant die maanden vergelijkt. Ter Haar Tegeltechniek groeide met een nieuwe website van 4.713 naar 11.790 vertoningen per maand in Google."
      datePublished="2026-07-06"
      dateModified="2026-12-03"
      bijgewerktLabel="3 december 2026"
      leestijd="9 min"
      feitenTitel="Sanitairbedrijven en hun markt in cijfers"
      feiten={[
        {
          label: "Bedrijven in de installatiebranche (waar sanitair onder valt)",
          waarde: "46.420",
          bron: (
            <a href="https://www.technieknederland.nl/media/jwhn5cea/infographic-installatiebranche-2024.pdf" style={linkStyle} rel="noopener">
              Techniek Nederland, 2024
            </a>
          ),
        },
        { label: "Waarvan zelfstandigen", waarde: "38.120 (82 procent, eigen berekening)", bron: "Techniek Nederland, 2024" },
        {
          label: "Omzet keuken- en badkamerspeciaalzaken 2022",
          waarde: "3,22 miljard euro",
          bron: (
            <a href="https://ede.nieuws.nl/zakelijk/omzet-keuken-en-badkamerspeciaalzaken-in-zeven-jaar-tijd-nagenoeg-verdubbeld" style={linkStyle} rel="noopener">
              Retail Insiders, juli 2024
            </a>
          ),
        },
        { label: "Sanitairproducten online bij Ter Haar Tegeltechniek", waarde: "400+, in één webshop (was 3 sites)", bron: <Link href="/cases/ter-haar-tegeltechniek" style={linkStyle}>case Ter Haar</Link> },
        { label: "Vertoningen in Google per maand, Ter Haar", waarde: "4.713 (jul 2026) naar 11.790 (nov 2026)", bron: "Google Search Console via het Groeimaten-dashboard" },
        { label: "Kosten per badkameraanvraag via Meta Ads, Bakker", waarde: "€21,25 (202 aanvragen)", bron: <Link href="/cases/bakker-tegels-en-badkamers" style={linkStyle}>case Bakker</Link> },
      ]}
      feitenToelichting={
        <p>
          De sanitairmarkt is versnipperd: vier op de vijf bedrijven in de installatiebranche zijn zelfstandigen. Een sanitairbedrijf met showroom of webshop wint niet op uurtarief, maar op wat een zelfstandige niet heeft: een assortiment dat je kunt zien, advies en een complete badkamer uit één hand.
        </p>
      }
      stappenTitel="De aanpak in 6 stappen"
      stappen={[
        { titel: "Spoed en renovatie scheiden", tekst: "Bepaal welk werk je wilt. Spoedreparaties vragen bereikbaarheid, renovaties vragen vertrouwen. Ze krijgen elk een eigen campagne, eigen pagina's en een eigen formulier." },
        { titel: "Google Ads en bedrijfsprofiel voor de zoeker", tekst: "Wie een lekkage heeft, googelt en belt het eerste betrouwbare resultaat. Telefoonnummer zichtbaar, reviews erbij, advertenties alleen in je eigen werkgebied." },
        { titel: "Meta Ads voor de renovatieklant", tekst: "Voor- en na-foto's van eigen badkamers op Facebook en Instagram, met retargeting op wie de website al bekeek. Die klant belt niet vandaag, maar onthoudt je wel." },
        { titel: "Aanvragen kwalificeren", tekst: "Een formulier dat vraagt naar type project, omvang en planning filtert kleine klussen die niet bij je bedrijf passen, voordat ze je agenda vullen." },
        { titel: "Binnen 4 uur opvolgen", tekst: "Wie een badkamer aanvraagt, doet dat meestal bij meerdere bedrijven. Het eerste bedrijf dat terugbelt met een concreet voorstel, heeft een voorsprong." },
        { titel: "Webshop en vindbaarheid opbouwen", tekst: "Productpagina's en dienstpagina's per plaats die Google en AI-zoekmachines kunnen lezen. Zo vinden klanten je ook zonder advertentiebudget." },
      ]}
      kostenTitel="Wat kost online marketing voor een sanitairbedrijf?"
      kostenIntro={
        <p>
          Groeimaten publiceert geen vaste tarieven: je krijgt na het gesprek een voorstel, met de garantie van 15 showroomafspraken in 90 dagen (halen we het niet, dan werken we gratis door). Wat advertentiebudget oplevert, zie je in deze cijfers van onze klanten:
        </p>
      }
      kostenNoot={
        <p>
          Voor spoedwerk via Google Ads gelden andere bedragen dan in deze tabel: daar betaal je per klik en tellen telefoontjes, geen formulieren. Reken bij renovaties terug vanaf de opdrachtwaarde: een sanitairbedrijf dat zijn agenda vult met renovaties van 10.000 euro en meer, groeit sneller dan een bedrijf dat elke kleine klus aanneemt.
        </p>
      }
      caseSlugs={["ter-haar-tegeltechniek", "bakker-tegels-en-badkamers"]}
      casesIntro={<p>Ter Haar Tegeltechniek groeide via een nieuwe website met webshop en vindbaarheid; Bakker Tegels en Badkamers via Meta Ads.</p>}
      secties={[
        {
          titel: "Twee klanttypen, twee aanpakken",
          inhoud: (
            <>
              <h3 style={h3Style}>De spoedklant: snelheid en vertrouwen</h3>
              <p>
                Iemand met een lekkende leiding zoekt niet op sociale media. Die googelt, klikt op het eerste resultaat dat betrouwbaar oogt en belt. Wat telt: bovenaan staan in de kaart en in de advertenties, een telefoonnummer dat je met één tik belt, en reviews die bevestigen dat anderen tevreden waren.
              </p>
              <h3 style={h3Style}>De renovatieklant: maanden vergelijken</h3>
              <p>
                Een badkamerrenovatie wordt niet impulsief gepland. Mensen kijken naar foto&apos;s van afgerond werk, vragen meerdere offertes en nemen pas na weken contact op. Meta Ads met eigen projecten, retargeting en pagina&apos;s die hun vragen beantwoorden zorgen dat jouw bedrijf in die weken in beeld blijft.
              </p>
            </>
          ),
        },
        {
          titel: "Kwalificatie: niet elke aanvraag is een goede aanvraag",
          inhoud: (
            <p>
              Sanitairbedrijven die op renovaties mikken, worden soms overspoeld met aanvragen voor kleine reparaties. Goede leadgeneratie filtert dat vooraf, met een formulier dat vraagt naar type project, omvang en planning. Dat lijkt aanvragen te kosten, maar het levert juist meer omzet per uur op. Lees ook{" "}
              <Link href="/lead-nurturing-keuken-sanitair" style={linkStyle}>hoe je aanvragen opvolgt die nog niet klaar zijn</Link>.
            </p>
          ),
        },
        {
          titel: "Waarom 'online marketing sanitairbedrijven' bij ons 0 klikken gaf",
          inhoud: (
            <p>
              In oktober 2026 stond groeimaten.com gemiddeld op positie 5,3 voor precies deze zoekopdracht, met 252 vertoningen en 0 klikken (Google Search Console). De reden: geen enkele pagina had &ldquo;online marketing&rdquo; en &ldquo;sanitairbedrijven&rdquo; samen in de titel, terwijl twee concurrenten dat wel hadden. Deze pagina is daarom de vaste hoofdpagina voor sanitairbedrijven. Dezelfde les geldt voor jouw bedrijf: zet het woord dat je klant typt, zoals &ldquo;sanitair&rdquo; plus je plaatsnaam, letterlijk in de titel van de pagina die erop moet ranken.
            </p>
          ),
        },
      ]}
      faqTitel="Veelgestelde vragen over online marketing voor sanitairbedrijven"
      faq={[
        {
          q: "Wat houdt online marketing voor sanitairbedrijven in?",
          a: "Online marketing voor sanitairbedrijven is het samenspel van Google Ads, het Google Bedrijfsprofiel, Meta Ads, SEO en een website of webshop. Het bijzondere aan sanitair: je bedient twee klanttypen, de spoedklant die nu belt en de renovatieklant die maanden vergelijkt. Elk krijgt een eigen aanpak.",
        },
        {
          q: "Hoe krijgt een sanitairbedrijf meer renovatieaanvragen?",
          a: "Met Meta Ads die voor- en na-foto's van eigen badkamers tonen, retargeting op websitebezoekers en een formulier dat vooraf vraagt naar project, omvang en planning. Bij Bakker Tegels en Badkamers leverde dat 202 aanvragen op voor 21,25 euro per stuk.",
        },
        {
          q: "Is Google Ads geschikt voor spoedwerk van een sanitairbedrijf?",
          a: "Ja. Wie een lekkage heeft, zoekt direct in Google en belt het eerste betrouwbare resultaat. Zet het telefoonnummer in de advertentie, laat advertenties alleen in je werkgebied draaien en sluit zoekwoorden uit die niet bij je bedrijf passen.",
        },
        {
          q: "Wat levert een nieuwe website een sanitairbedrijf op?",
          a: "Bij Ter Haar Tegeltechniek vervingen we drie trage sites door één snelle website met webshop en meer dan 400 producten. De vertoningen in Google groeiden van 4.713 in juli naar 11.790 in november 2026, de klikken van 50 naar 117 per maand.",
        },
        {
          q: "Hoe snel moet een sanitairbedrijf een aanvraag opvolgen?",
          a: "Zo snel mogelijk, en in elk geval dezelfde dag. Wie een badkamerrenovatie aanvraagt, doet dat vaak bij meerdere bedrijven. Groeimaten belt elke aanvraag binnen 4 uur na en plant alleen een afspraak in als wensen, budget en planning kloppen.",
        },
        {
          q: "Moet een sanitairbedrijf op leadplatforms staan?",
          a: "Als hoofdbron liever niet. Platforms verkopen dezelfde aanvraag vaak aan meerdere bedrijven, zodat je op prijs concurreert. Eigen kanalen, zoals Google Ads, Meta Ads en een goede website, leveren aanvragen op die alleen voor jou zijn.",
        },
      ]}
      verwant={[
        { href: "/online-marketing-badkamerbedrijven", label: "Online marketing voor badkamerbedrijven" },
        { href: "/online-marketing-installateurs", label: "Online marketing voor installateurs" },
        { href: "/online-marketing-tegelbedrijven", label: "Online marketing voor tegelbedrijven" },
        { href: "/blog/google-ads-badkamerbedrijf", label: "Google Ads voor badkamer- en sanitairbedrijven" },
        { href: "/badkamerbedrijf-seo", label: "SEO voor badkamer- en sanitairbedrijven" },
        { href: "/lead-nurturing-keuken-sanitair", label: "Lead nurturing in keuken en sanitair" },
        { href: "/groeistrategie-keuken-sanitair", label: "Groeistrategie voor keuken en sanitair" },
        { href: "/blog/advertentiebureau-keuken-badkamer", label: "Een advertentiebureau voor keuken en badkamer kiezen" },
        { href: "/cases/ter-haar-tegeltechniek", label: "Case: Ter Haar Tegeltechniek" },
        { href: "/cases/bakker-tegels-en-badkamers", label: "Case: Bakker Tegels en Badkamers" },
      ]}
      ctaTitel="Structureel meer renovatieaanvragen voor je sanitairbedrijf?"
      ctaTekst="Plan een gratis gesprek. We kijken naar je huidige aanvragen, je website en je werkgebied, en vertellen eerlijk wat er beter kan."
    />
  )
}
