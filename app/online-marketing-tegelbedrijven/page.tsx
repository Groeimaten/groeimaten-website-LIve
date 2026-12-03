import type { Metadata } from "next"
import Link from "next/link"
import NicheHub, { h3Style, linkStyle } from "@/components/NicheHub"

const URL = "https://groeimaten.com/online-marketing-tegelbedrijven"

export const metadata: Metadata = {
  title: "Online marketing voor tegelbedrijven en tegelshowrooms",
  description:
    "Online marketing voor tegelbedrijven: van tegelshowroom tot complete badkamer. Aanpak in 6 stappen, echte kosten per aanvraag en 2 tegelcases met cijfers uit Google en Meta Ads.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Online marketing voor tegelbedrijven",
    description: "Aanpak, echte kosten per aanvraag en 2 tegelcases met cijfers.",
    url: URL,
  },
}

export default function OnlineMarketingTegelbedrijvenPage() {
  return (
    <NicheHub
      slug="online-marketing-tegelbedrijven"
      breadcrumb="Online marketing tegelbedrijven"
      kicker="Tegelbedrijven"
      h1="Online marketing voor tegelbedrijven en tegelshowrooms"
      intro="Tegels kies je met je ogen en je handen. Daarom wil een tegelklant de showroom in. Online marketing voor een tegelbedrijf heeft één taak: de juiste klant zover krijgen dat hij komt kijken, met een project en een planning."
      serviceType="Online marketing voor tegelbedrijven"
      kortAntwoord="Online marketing voor een tegelbedrijf werkt als je online laat zien wat in de showroom ligt: eigen projecten, collecties en het complete traject van tegel tot badkamer. Bakker Tegels en Badkamers kreeg zo via Meta Ads 202 aanvragen voor 21,25 euro per stuk; Ter Haar Tegeltechniek groeide in Google van 4.713 naar 11.790 vertoningen per maand."
      datePublished="2026-12-03"
      dateModified="2026-12-03"
      bijgewerktLabel="3 december 2026"
      leestijd="8 min"
      feitenTitel="Tegelbedrijven in onze cijfers"
      feiten={[
        { label: "Aanvragen via Meta Ads, Bakker Tegels en Badkamers", waarde: "202 voor €21,25 per stuk", bron: <Link href="/cases/bakker-tegels-en-badkamers" style={linkStyle}>case Bakker</Link> },
        { label: "Omzet uit die aanvragen", waarde: "€42.149 excl. btw bij €4.292 advertentiebudget (9,8x)", bron: <Link href="/cases/bakker-tegels-en-badkamers" style={linkStyle}>case Bakker</Link> },
        { label: "Vertoningen in Google per maand, Ter Haar Tegeltechniek", waarde: "4.713 (jul 2026) naar 11.790 (nov 2026)", bron: "Google Search Console via het Groeimaten-dashboard" },
        { label: "Klikken uit Google per maand, Ter Haar", waarde: "50 naar 117", bron: "Google Search Console via het Groeimaten-dashboard" },
        { label: "Websites samengevoegd bij Ter Haar", waarde: "3 naar 1, met 400+ producten in de webshop", bron: <Link href="/cases/ter-haar-tegeltechniek" style={linkStyle}>case Ter Haar</Link> },
        {
          label: "Omzet keuken- en badkamerspeciaalzaken 2022",
          waarde: "3,22 miljard euro",
          bron: (
            <a href="https://ede.nieuws.nl/zakelijk/omzet-keuken-en-badkamerspeciaalzaken-in-zeven-jaar-tijd-nagenoeg-verdubbeld" style={linkStyle} rel="noopener">
              Retail Insiders, juli 2024
            </a>
          ),
        },
      ]}
      feitenToelichting={
        <p>
          Voor tegels apart publiceert geen enkele brancheorganisatie recente marktcijfers die we konden controleren, dus we laten ze weg. De cijfers hierboven komen uit onze eigen cases en het Groeimaten-dashboard.
        </p>
      }
      stappenTitel="De aanpak in 6 stappen"
      stappen={[
        { titel: "Kies je klant: particulier of vakman", tekst: "Een tegelshowroom voor particulieren met badkamerplannen vraagt andere advertenties dan een groothandel voor tegelzetters. We richten alles in op de klant die bij jouw marge past." },
        { titel: "Laat de showroom online zien", tekst: "Collecties, eigen projecten en sfeerbeelden op de website en het Google Bedrijfsprofiel. Een klant die tegels online heeft gezien, komt gerichter naar de showroom." },
        { titel: "Meta Ads op het badkamerproject", tekst: "Niet adverteren op 'tegels', maar op 'je nieuwe badkamer': voor- en na-beelden met de tegels uit je collectie, gericht op huiseigenaren in je regio." },
        { titel: "Google Ads en SEO op tegel plus plaats", tekst: "Zoekwoorden als 'tegels' of 'tegelhandel' plus plaatsnaam, en een pagina per collectie of toepassing die Google en AI-zoekmachines kunnen lezen." },
        { titel: "Showroomafspraak in plaats van offerte op afstand", tekst: "Het formulier nodigt uit voor een showroombezoek met advies. Elke aanvraag wordt binnen 4 uur nagebeld." },
        { titel: "Webshop of collectie online, als het past", tekst: "Bij Ter Haar Tegeltechniek staan meer dan 400 producten online. Dat levert vindbaarheid op zoekwoorden waar je zonder webshop niet op verschijnt." },
      ]}
      kostenTitel="Wat kost online marketing voor een tegelbedrijf?"
      kostenIntro={
        <p>
          Groeimaten publiceert geen vaste tarieven: je krijgt na het gesprek een voorstel, met de garantie van 15 showroomafspraken in 90 dagen (halen we het niet, dan werken we gratis door). Dit leverde advertentiebudget op bij onze klanten:
        </p>
      }
      kostenNoot={
        <p>
          Voor een tegelbedrijf zit de winst vaak in het complete project: tegels plus plaatsing of een hele badkamer. Reken daarom terug vanaf de omzet per project. Bij Bakker leverden 2 nieuwe klanten samen 42.149 euro omzet op.
        </p>
      }
      caseSlugs={["bakker-tegels-en-badkamers", "ter-haar-tegeltechniek"]}
      casesIntro={<p>Twee tegelbedrijven met een showroom: Bakker Tegels en Badkamers in Vlaardingen en Ter Haar Tegeltechniek.</p>}
      secties={[
        {
          titel: "Waarom tegelbedrijven online vaak onzichtbaar zijn",
          inhoud: (
            <ul style={{ paddingLeft: "20px" }}>
              <li>
                <strong style={{ color: "oklch(92% 0 0)" }}>De collectie staat alleen in de showroom.</strong> Wie online niets laat zien, wordt niet gevonden op zoekopdrachten als &ldquo;marmerlook tegels&rdquo; of &ldquo;terrazzo badkamer&rdquo;.
              </li>
              <li>
                <strong style={{ color: "oklch(92% 0 0)" }}>Meerdere verouderde sites.</strong> Ter Haar had er drie, traag en lastig te beheren. Eén snelle site met webshop gaf Google één duidelijke plek om te ranken.
              </li>
              <li>
                <strong style={{ color: "oklch(92% 0 0)" }}>Adverteren op product in plaats van project.</strong> Een advertentie voor tegels trekt prijsvergelijkers; een advertentie voor een nieuwe badkamer trekt mensen met een project.
              </li>
            </ul>
          ),
        },
        {
          titel: "Tegels, badkamers en AI-zoekmachines",
          inhoud: (
            <>
              <p>
                Klanten vragen ChatGPT en Google steeds vaker dingen als &ldquo;welke tegels passen in een kleine badkamer&rdquo;. AI-zoekmachines citeren pagina&apos;s die zo&apos;n vraag direct en feitelijk beantwoorden, met maten, materialen en voorbeelden.
              </p>
              <h3 style={h3Style}>Wat je daarvoor nodig hebt</h3>
              <ul style={{ paddingLeft: "20px" }}>
                <li>Een kort, letterlijk antwoord bovenaan elke pagina.</li>
                <li>Tabellen met formaten, materialen en toepassingen.</li>
                <li>Eigen projectfoto&apos;s met een beschrijving van wat er gebruikt is.</li>
                <li>
                  Een sterk Google Bedrijfsprofiel met reviews. Lees ook{" "}
                  <Link href="/badkamerbedrijf-seo" style={linkStyle}>SEO voor badkamerbedrijven</Link>.
                </li>
              </ul>
            </>
          ),
        },
      ]}
      faqTitel="Veelgestelde vragen over online marketing voor tegelbedrijven"
      faq={[
        {
          q: "Hoe krijgt een tegelbedrijf meer showroombezoekers?",
          a: "Door online te laten zien wat er in de showroom ligt en te adverteren op het project, niet op het product. Meta Ads met badkamers waarin je eigen tegels liggen, een pagina per collectie en een formulier dat uitnodigt voor advies in de showroom. Bakker kreeg zo 202 aanvragen voor 21,25 euro per stuk.",
        },
        {
          q: "Moet een tegelbedrijf een webshop hebben?",
          a: "Niet altijd, maar het helpt de vindbaarheid. Bij Ter Haar Tegeltechniek staan meer dan 400 producten online en groeiden de vertoningen in Google van 4.713 naar 11.790 per maand. Zonder webshop kun je met collectiepagina's een deel van dat effect halen.",
        },
        {
          q: "Werkt Meta Ads voor een tegelshowroom?",
          a: "Ja, als je adverteert op de nieuwe badkamer en niet op losse tegels. Bakker Tegels en Badkamers in Vlaardingen haalde zo sinds april 2026 202 aanvragen, 12 afspraken en 2 nieuwe klanten, samen 42.149 euro omzet bij 4.292 euro advertentiebudget.",
        },
        {
          q: "Op welke zoekwoorden moet een tegelbedrijf gevonden worden?",
          a: "Op tegels, tegelhandel en tegelzetter plus je plaatsnaam, op badkamerwoorden in je werkgebied, en op vragen over materialen en formaten. Maak voor elke groep een eigen pagina met een direct antwoord bovenaan, zodat Google en AI-zoekmachines precies weten waarover die pagina gaat.",
        },
        {
          q: "Wat kost online marketing voor een tegelbedrijf?",
          a: "Groeimaten publiceert geen vaste tarieven; je krijgt na een gesprek een voorstel met de garantie van 15 showroomafspraken in 90 dagen. Het advertentiebudget gaat rechtstreeks naar Meta en Google. Bij onze Meta Ads-cases kostte een aanvraag 14,65 tot 26,80 euro.",
        },
      ]}
      verwant={[
        { href: "/online-marketing-badkamerbedrijven", label: "Online marketing voor badkamerbedrijven" },
        { href: "/online-marketing-sanitairbedrijven", label: "Online marketing voor sanitairbedrijven" },
        { href: "/online-marketing-installateurs", label: "Online marketing voor installateurs" },
        { href: "/meta-ads-badkamerbedrijven", label: "Meta Ads voor badkamerbedrijven" },
        { href: "/badkamerbedrijf-seo", label: "SEO voor badkamerbedrijven" },
        { href: "/blog/badkamer-leads-genereren", label: "Badkamer leads genereren" },
        { href: "/meer-showroomafspraken", label: "Meer showroomafspraken" },
        { href: "/cases/bakker-tegels-en-badkamers", label: "Case: Bakker Tegels en Badkamers" },
        { href: "/cases/ter-haar-tegeltechniek", label: "Case: Ter Haar Tegeltechniek" },
      ]}
      ctaTitel="Meer klanten in je tegelshowroom?"
      ctaTekst="Plan een gratis gesprek van een uur. We kijken naar je showroom, je collectie en je regio en vertellen eerlijk wat haalbaar is."
    />
  )
}
