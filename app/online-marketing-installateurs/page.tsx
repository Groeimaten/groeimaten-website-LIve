import type { Metadata } from "next"
import Link from "next/link"
import NicheHub, { h3Style, linkStyle } from "@/components/NicheHub"

const URL = "https://groeimaten.com/online-marketing-installateurs"

export const metadata: Metadata = {
  title: "Online marketing voor installateurs: meer badkamer- en sanitairprojecten",
  description:
    "Online marketing voor installateurs die badkamers en sanitair plaatsen: minder klusjes, meer projecten. Aanpak in 6 stappen, echte kosten per aanvraag en 2 cases met cijfers.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Online marketing voor installateurs",
    description: "Meer badkamer- en sanitairprojecten via Google, Meta Ads en een snelle website.",
    url: URL,
  },
}

export default function OnlineMarketingInstallateursPage() {
  return (
    <NicheHub
      slug="online-marketing-installateurs"
      breadcrumb="Online marketing installateurs"
      kicker="Installateurs"
      h1="Online marketing voor installateurs die badkamers en sanitair plaatsen"
      intro="Veel installateurs hebben werk genoeg, maar het verkeerde werk: losse klusjes in plaats van complete badkamers. Online marketing bepaalt welke aanvragen er binnenkomen. Richt je het goed in, dan krijg je projecten in plaats van storingen."
      serviceType="Online marketing voor installateurs"
      kortAntwoord="Online marketing voor een installateur werkt als je bepaalt welk werk je wilt en alleen daarop adverteert: complete badkamers en sanitairprojecten in je eigen werkgebied, via Google Ads, Meta Ads en een snelle website met eigen projecten. Bij onze badkamercases kostte een aanvraag 21,25 euro; Ter Haar ruim verdubbelde zijn vindbaarheid in Google."
      datePublished="2026-12-03"
      dateModified="2026-12-03"
      bijgewerktLabel="3 december 2026"
      leestijd="8 min"
      feitenTitel="De installatiebranche in cijfers"
      feiten={[
        {
          label: "Bedrijven in de installatiebranche",
          waarde: "46.420",
          bron: (
            <a href="https://www.technieknederland.nl/media/jwhn5cea/infographic-installatiebranche-2024.pdf" style={linkStyle} rel="noopener">
              Techniek Nederland, 2024
            </a>
          ),
        },
        { label: "Waarvan zelfstandigen", waarde: "38.120 (82 procent, eigen berekening)", bron: "Techniek Nederland, 2024" },
        { label: "Middelgrote installatiebedrijven", waarde: "604", bron: "Techniek Nederland, 2024" },
        {
          label: "Omzet keuken- en badkamerspeciaalzaken 2022",
          waarde: "3,22 miljard euro",
          bron: (
            <a href="https://ede.nieuws.nl/zakelijk/omzet-keuken-en-badkamerspeciaalzaken-in-zeven-jaar-tijd-nagenoeg-verdubbeld" style={linkStyle} rel="noopener">
              Retail Insiders, juli 2024
            </a>
          ),
        },
        { label: "Kosten per badkameraanvraag via Meta Ads, Bakker", waarde: "€21,25", bron: <Link href="/cases/bakker-tegels-en-badkamers" style={linkStyle}>case Bakker</Link> },
        { label: "Klikken uit Google per maand, Ter Haar", waarde: "50 (jul 2026) naar 117 (nov 2026)", bron: "Google Search Console via het Groeimaten-dashboard" },
      ]}
      feitenToelichting={
        <p>
          Met 38.120 zelfstandigen op 46.420 bedrijven is de installatiebranche extreem versnipperd. Wie online alleen &ldquo;installateur&rdquo; plus een plaatsnaam laat zien, concurreert met al die zelfstandigen op uurtarief. Wie laat zien dat hij complete badkamers ontwerpt en plaatst, met eigen projecten en reviews, trekt een andere klant aan.
        </p>
      }
      stappenTitel="De aanpak in 6 stappen"
      stappen={[
        { titel: "Kies het werk dat je wilt", tekst: "Complete badkamers, toiletrenovaties, sanitair vervangen: leg vast welke projecten je wilt en welke niet. Dat bepaalt zoekwoorden, beelden en formulier." },
        { titel: "Een pagina per dienst en per plaats", tekst: "'Badkamer renovatie' plus je plaatsnaam, 'toilet vervangen' plus je plaatsnaam. Google en AI-zoekmachines tonen de pagina die de vraag letterlijk beantwoordt." },
        { titel: "Google Ads op projectzoekwoorden", tekst: "Adverteer op 'badkamer laten plaatsen' en vergelijkbare zoekwoorden, sluit 'storing', 'lekkage' en 'goedkoop' uit als je dat werk niet zoekt." },
        { titel: "Meta Ads met eigen projecten", tekst: "Voor- en na-foto's van badkamers die je zelf plaatste, gericht op huiseigenaren in je werkgebied. Retargeting houdt je in beeld tijdens het vergelijken." },
        { titel: "Kwalificeren en opvolgen", tekst: "Vraag vooraf naar project, planning en budget en bel elke aanvraag binnen 4 uur. Zo plan je alleen bezoeken in die tot een opdracht kunnen leiden." },
        { titel: "Reviews en Google Bedrijfsprofiel", tekst: "Vraag na elk project om een review en zet projectfoto's op je bedrijfsprofiel. Dat bepaalt of je in de kaart van Google verschijnt." },
      ]}
      kostenTitel="Wat kost online marketing voor een installateur?"
      kostenIntro={
        <p>
          Groeimaten publiceert geen vaste tarieven: je krijgt na het gesprek een voorstel. Belangrijk om te weten: we werken alleen met bedrijven die capaciteit over hebben. Zit je montageplanning vol, dan zijn meer aanvragen niet je probleem. Wat advertentiebudget bij onze klanten opleverde:
        </p>
      }
      kostenNoot={
        <p>
          Deze cases zijn showroombedrijven in badkamer, keuken en tegels. Een installateur zonder showroom plant meestal een bezoek aan huis in plaats van een showroomafspraak; de kosten per aanvraag liggen in dezelfde orde, de stap naar een opdracht hangt af van hoe snel je opvolgt.
        </p>
      }
      caseSlugs={["ter-haar-tegeltechniek", "bakker-tegels-en-badkamers"]}
      casesIntro={<p>Twee bedrijven die badkamers en sanitair plaatsen: Ter Haar groeide met een nieuwe website en vindbaarheid, Bakker met Meta Ads.</p>}
      secties={[
        {
          titel: "Van klusjes naar projecten",
          inhoud: (
            <>
              <p>
                Het verschil tussen een agenda vol storingen en een agenda vol badkamerprojecten zit niet in vakmanschap, maar in wat je online laat zien. Drie dingen maken het verschil:
              </p>
              <ul style={{ paddingLeft: "20px" }}>
                <li>Projectfoto&apos;s van complete badkamers op je website en je bedrijfsprofiel, in plaats van foto&apos;s van gereedschap of een bus.</li>
                <li>Een aanvraagformulier dat naar het project vraagt, niet alleen naar naam en telefoonnummer.</li>
                <li>Advertenties en pagina&apos;s op projectwoorden, met de klussen die je niet wilt uitgesloten.</li>
              </ul>
            </>
          ),
        },
        {
          titel: "Adverteren als badkamerinstallateur",
          inhoud: (
            <>
              <h3 style={h3Style}>Google Ads op zoekintentie</h3>
              <p>
                Campagnes op actieve zoekopdrachten zoals &ldquo;badkamer verbouwen&rdquo; plus plaatsnaam en &ldquo;badkamerinstallateur offerte&rdquo;. Wie zo zoekt, heeft een project en vergelijkt aanbieders. Lees{" "}
                <Link href="/blog/google-ads-badkamerbedrijf" style={linkStyle}>wat Google Ads kost en hoe je het inricht</Link>.
              </p>
              <h3 style={h3Style}>Meta Ads voor de oriëntatiefase</h3>
              <p>
                Een badkamerrenovatie begint maanden voor de offerte. Advertenties met eigen projecten op Facebook en Instagram zorgen dat je in beeld bent voordat de klant gaat zoeken. Zie{" "}
                <Link href="/meta-ads-badkamerbedrijven" style={linkStyle}>Meta Ads voor badkamerbedrijven</Link>.
              </p>
              <h3 style={h3Style}>Retargeting voor twijfelaars</h3>
              <p>
                Wie je website bezocht maar nog geen contact opnam, zie je terug in gerichte advertenties. Bij een aankoop van duizenden euro&apos;s is dat vaak het moment waarop de aanvraag alsnog komt.
              </p>
            </>
          ),
        },
      ]}
      faqTitel="Veelgestelde vragen over online marketing voor installateurs"
      faq={[
        {
          q: "Hoe krijgt een installateur meer badkamerprojecten?",
          a: "Door online alleen te laten zien en te adverteren wat je wilt doen: complete badkamers in je eigen werkgebied. Gebruik projectfoto's, een pagina per dienst en plaats, Google Ads op projectzoekwoorden met uitgesloten klusjes, en een formulier dat naar project, planning en budget vraagt.",
        },
        {
          q: "Werkt Meta Ads voor een installateur?",
          a: "Ja, voor projecten als een nieuwe badkamer. Bij Bakker Tegels en Badkamers leverden Meta Ads 202 badkameraanvragen op voor 21,25 euro per stuk. Voor spoedwerk werkt Meta Ads niet: wie een storing heeft, zoekt in Google.",
        },
        {
          q: "Wat is het verschil tussen marketing voor een installateur en voor een showroom?",
          a: "Een showroom plant afspraken in de winkel, een installateur meestal een bezoek aan huis. De kanalen zijn hetzelfde: Google Ads, Meta Ads, SEO en een sterk Google Bedrijfsprofiel. Een installateur moet nog meer leunen op projectfoto's en reviews, omdat er geen showroom is om te bezoeken.",
        },
        {
          q: "Hoe word ik als installateur beter gevonden in Google?",
          a: "Met een pagina per dienst en per plaats in je werkgebied, een volledig Google Bedrijfsprofiel met reviews en projectfoto's, en een snelle website. Bij Ter Haar Tegeltechniek groeiden de klikken uit Google van 50 naar 117 per maand na een nieuwe website.",
        },
        {
          q: "Wanneer is online marketing niet zinvol voor een installateur?",
          a: "Als je montageplanning al maanden vol zit. Dan zijn meer aanvragen niet je probleem en verspil je budget. Groeimaten werkt daarom alleen met bedrijven die capaciteit over hebben en meer projecten willen.",
        },
      ]}
      verwant={[
        { href: "/online-marketing-badkamerbedrijven", label: "Online marketing voor badkamerbedrijven" },
        { href: "/online-marketing-sanitairbedrijven", label: "Online marketing voor sanitairbedrijven" },
        { href: "/online-marketing-tegelbedrijven", label: "Online marketing voor tegelbedrijven" },
        { href: "/blog/google-ads-badkamerbedrijf", label: "Google Ads voor badkamer- en installatiebedrijven" },
        { href: "/meta-ads-badkamerbedrijven", label: "Meta Ads voor badkamerbedrijven" },
        { href: "/badkamerbedrijf-seo", label: "SEO voor badkamerbedrijven" },
        { href: "/leads-badkamerbedrijf", label: "Leads voor badkamerbedrijven" },
        { href: "/cases/ter-haar-tegeltechniek", label: "Case: Ter Haar Tegeltechniek" },
        { href: "/cases/bakker-tegels-en-badkamers", label: "Case: Bakker Tegels en Badkamers" },
      ]}
      ctaTitel="Meer badkamerprojecten in plaats van klusjes?"
      ctaTekst="Plan een gratis gesprek. We kijken naar je werkgebied, je capaciteit en het werk dat je wilt, en vertellen eerlijk wat haalbaar is."
    />
  )
}
