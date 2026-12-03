import type { Metadata } from "next"
import Link from "next/link"
import NicheHub, { h3Style, linkStyle } from "@/components/NicheHub"

const URL = "https://groeimaten.com/online-marketing-badkamerbedrijven"

export const metadata: Metadata = {
  title: "Online marketing voor badkamerbedrijven en badkamerspecialisten",
  description:
    "Online marketing voor badkamerbedrijven: aanpak in 6 stappen, wat een aanvraag echt kost (€14 tot €27 bij onze cases) en 2 cases met cijfers. Van advertentie tot showroomafspraak.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Online marketing voor badkamerbedrijven en badkamerspecialisten",
    description: "Aanpak, echte kosten per aanvraag en cases met cijfers voor badkamerbedrijven met een showroom.",
    url: URL,
  },
}

export default function OnlineMarketingBadkamerbedrijvenPage() {
  return (
    <NicheHub
      slug="online-marketing-badkamerbedrijven"
      breadcrumb="Online marketing badkamerbedrijven"
      kicker="Badkamerbedrijven"
      h1="Online marketing voor badkamerbedrijven en badkamerspecialisten"
      intro="Een badkamer is geen impulsaankoop. Je klant oriënteert zich weken, vergelijkt showrooms en vraagt meerdere offertes. Online marketing werkt alleen als elk kanaal naar een geplande showroomafspraak stuurt."
      serviceType="Online marketing voor badkamerbedrijven"
      kortAntwoord="Online marketing voor een badkamerbedrijf werkt het best als Meta Ads, Google Ads en SEO allemaal sturen op geplande showroomafspraken in plaats van op klikken. Bij onze cases kostte een aanvraag via Meta Ads tussen 14,65 en 26,80 euro. Bakker Tegels en Badkamers haalde zo 202 aanvragen en 42.149 euro omzet."
      datePublished="2026-06-22"
      dateModified="2026-12-03"
      bijgewerktLabel="3 december 2026"
      leestijd="10 min"
      feitenTitel="Badkamerbedrijven en hun markt in cijfers"
      feiten={[
        {
          label: "Omzet keuken- en badkamerspeciaalzaken 2015",
          waarde: "1,68 miljard euro",
          bron: (
            <a href="https://ede.nieuws.nl/zakelijk/omzet-keuken-en-badkamerspeciaalzaken-in-zeven-jaar-tijd-nagenoeg-verdubbeld" style={linkStyle} rel="noopener">
              Retail Insiders, juli 2024
            </a>
          ),
        },
        { label: "Omzet keuken- en badkamerspeciaalzaken 2022", waarde: "3,22 miljard euro", bron: "Retail Insiders, juli 2024" },
        { label: "Groei 2015 tot 2022", waarde: "ruim 90 procent", bron: "eigen berekening uit de twee regels hierboven" },
        {
          label: "Bedrijven in de installatiebranche, waarvan zelfstandigen",
          waarde: "46.420, waarvan 38.120 zelfstandigen (82 procent)",
          bron: (
            <a href="https://www.technieknederland.nl/media/jwhn5cea/infographic-installatiebranche-2024.pdf" style={linkStyle} rel="noopener">
              Techniek Nederland, 2024
            </a>
          ),
        },
        { label: "Kosten per aanvraag via Meta Ads, Bakker Tegels en Badkamers", waarde: "€21,25 (202 aanvragen)", bron: <Link href="/cases/bakker-tegels-en-badkamers" style={linkStyle}>case Bakker</Link> },
        { label: "Van aanvraag naar afspraak, 4 Meta Ads-cases samen", waarde: "1.101 aanvragen, 101 afspraken (9 procent)", bron: <Link href="/cases" style={linkStyle}>onze cases, stand 27-09-2026</Link> },
      ]}
      feitenToelichting={
        <p>
          Wat dat betekent: een badkamerbedrijf met een showroom concurreert online niet alleen met andere showrooms, maar ook met tienduizenden zelfstandige installateurs op dezelfde zoekwoorden en leadplatforms. Op prijs win je dat niet. Je wint met wat een zelfstandige zonder showroom niet kan laten zien: eigen projecten, advies in de showroom en een ontwerp dat de klant vooraf kan beleven. Dat moet in elke advertentie en op elke pagina terugkomen.
        </p>
      }
      stappenTitel="De aanpak in 6 stappen"
      stappen={[
        { titel: "Kopersprofiel en werkgebied vastleggen", tekst: "Welke klant wil je in de showroom: budget, type woning, regio. Alles wat volgt wordt daarop afgesteld, ook de advertentiebeelden." },
        { titel: "Meta Ads voor de oriëntatiefase", tekst: "Facebook en Instagram bereiken huiseigenaren voordat ze zoeken, met eigen projectfoto's en een aanvraagfunnel die vooraf vraagt naar wensen, planning en budget." },
        { titel: "Google Ads voor wie nu zoekt", tekst: "Zoekwoorden als 'badkamer verbouwen' plus plaatsnaam, met negatieve zoekwoorden tegen klusjes en spoedwerk die niet bij een showroom passen." },
        { titel: "Elke aanvraag binnen 4 uur nabellen", tekst: "Wie snel belt, plant de afspraak in voordat de concurrent dat doet. Wie alleen komt rondkijken, wordt niet ingepland." },
        { titel: "Website en Google Bedrijfsprofiel als fundament", tekst: "Een snelle site met eigen projecten, één duidelijke afspraakknop en pagina's die letterlijk de vragen van badkamerklanten beantwoorden. Het bedrijfsprofiel met echte reviews bepaalt of je in de kaart verschijnt." },
        { titel: "Meten op afspraken, niet op klikken", tekst: "Elke maand: aanvragen, afspraken, kosten per afspraak en vertoningen in Google. Wat geen afspraken oplevert, gaat eruit." },
      ]}
      kostenTitel="Wat kost online marketing voor een badkamerbedrijf?"
      kostenIntro={
        <p>
          Groeimaten publiceert geen vaste tarieven: je krijgt na het gesprek een voorstel op basis van je werkgebied en doelen, met de garantie van 15 showroomafspraken in 90 dagen (halen we het niet, dan werken we gratis door). Wat wel vaststaat, is wat het advertentiebudget bij onze klanten heeft opgeleverd. Dit zijn de echte cijfers:
        </p>
      }
      kostenNoot={
        <p>
          Lees de tabel zo: een aanvraag kost bij deze cases 14,65 tot 26,80 euro, maar niet elke aanvraag wordt een afspraak. Over de vier cases samen werd ongeveer 1 op de 11 aanvragen een afspraak. Reken daarom altijd terug vanaf de kosten per afspraak en de omzet per klant, niet vanaf de kosten per klik. Wil je zelf rekenen met Google Ads, lees dan{" "}
          <Link href="/blog/google-ads-badkamerbedrijf" style={linkStyle}>wat Google Ads voor een badkamerbedrijf kost</Link>.
        </p>
      }
      caseSlugs={["bakker-tegels-en-badkamers", "ter-haar-tegeltechniek"]}
      casesIntro={<p>Twee badkamerbedrijven, twee routes: Bakker groeide met Meta Ads, Ter Haar met een nieuwe website en vindbaarheid in Google.</p>}
      secties={[
        {
          titel: "Welke kanalen werken voor badkamerbedrijven?",
          inhoud: (
            <>
              <h3 style={h3Style}>Meta Ads: de klant bereiken voordat hij zoekt</h3>
              <p>
                Facebook en Instagram bereiken mensen die nog niet actief zoeken maar wel in de doelgroep zitten: net verhuisd, een oudere woning, de leeftijd waarop badkamers worden vernieuwd. Dit werkt het best als funnel: inspirerende advertenties met eigen projecten, daarna retargeting op wie de website al bekeek. Meer op{" "}
                <Link href="/meta-ads-badkamerbedrijven" style={linkStyle}>Meta Ads voor badkamerbedrijven</Link>.
              </p>
              <h3 style={h3Style}>Google Ads: aanwezig op het moment van zoeken</h3>
              <p>
                Iemand die zoekt op &ldquo;badkamer verbouwen Den Haag&rdquo; is bezig met een concreet project. Het verschil tussen een goed en een slecht account zit in de details: welke zoekwoorden je uitsluit, welke advertentietekst aansluit bij de koopintentie en of de landingspagina een afspraak oplevert. Dat is doorlopend werk, geen campagne die je eenmalig opzet.
              </p>
              <h3 style={h3Style}>SEO: de investering die blijft renderen</h3>
              <p>
                Advertenties stoppen zodra het budget stopt. Een organische positie levert maanden later nog aanvragen op. De kern: dienstpagina&apos;s per type badkamer, pagina&apos;s per plaats in je werkgebied en een technisch snelle website. Zie{" "}
                <Link href="/badkamerbedrijf-seo" style={linkStyle}>SEO voor badkamerbedrijven</Link>.
              </p>
            </>
          ),
        },
        {
          titel: "Waarom levert een hoge positie in Google soms geen enkele klik op?",
          inhoud: (
            <>
              <p>
                Een hoge positie levert geen klikken op als de titel niet aansluit op wat iemand letterlijk typt, of als Google de zoekopdracht anders uitlegt dan jij. Dat hebben we op onze eigen site gemeten. In oktober 2026 stond groeimaten.com gemiddeld op positie 5,3 voor &ldquo;online marketing sanitairbedrijven&rdquo;, met 252 vertoningen en 0 klikken (Google Search Console). Twee concurrerende bureaus hadden een pagina waarvan de titel vrijwel letterlijk gelijk was aan de zoekopdracht; wij niet.
              </p>
              <p>
                Een tweede les: voor &ldquo;online marketing badkamerspecialisten&rdquo; toonde Google op 25 september 2026 vooral badkamerbedrijven en verzamelsites als Werkspot, nauwelijks bureaus. Google las die zoekopdracht als een consument die een badkamerspecialist zoekt. Kijk dus eerst welk soort pagina Google bij een zoekwoord laat zien, en bouw pas daarna een pagina.
              </p>
            </>
          ),
        },
        {
          titel: "Welke marketing past bij een formulevestiging?",
          inhoud: (
            <p>
              Een vestiging van een formule zoals Baderie, Bad in Beeld of InstalCenter (alle drie onderdeel van{" "}
              <a href="https://igm.nl/" style={linkStyle} rel="noopener">IGM</a>) heeft een landelijk merk, maar wint klanten in de eigen regio. Per vestiging verschillen drie dingen: een volledig Google Bedrijfsprofiel met eigen reviews, advertenties die alleen in het eigen werkgebied draaien, en eigen projectfoto&apos;s naast het formulebeeld. Leg vooraf vast wat de formule centraal regelt, zodat je in Google Ads niet tegen je eigen hoofdkantoor opbiedt.
            </p>
          ),
        },
        {
          titel: "Wat kun je als badkamerbedrijf beter overslaan?",
          inhoud: (
            <ul style={{ paddingLeft: "20px" }}>
              <li>
                <strong style={{ color: "oklch(92% 0 0)" }}>Leadplatforms als hoofdbron.</strong> Aanvragen worden vaak aan meerdere bedrijven tegelijk verkocht, dus je concurreert op prijs. Zie{" "}
                <Link href="/blog/badkamer-leads-genereren" style={linkStyle}>badkamer leads genereren zonder platform</Link>.
              </li>
              <li>
                <strong style={{ color: "oklch(92% 0 0)" }}>Social media zonder campagnestrategie.</strong> Een Instagram-account bijhouden kost tijd en levert weinig op zonder advertenties en opvolging erachter.
              </li>
              <li>
                <strong style={{ color: "oklch(92% 0 0)" }}>Sturen op bereik of klikken.</strong> Het doel is{" "}
                <Link href="/meer-showroomafspraken" style={linkStyle}>meer showroomafspraken</Link>, niet meer volgers.
              </li>
            </ul>
          ),
        },
      ]}
      faqTitel="Veelgestelde vragen over online marketing voor badkamerbedrijven"
      faq={[
        {
          q: "Wat houdt online marketing voor badkamerbedrijven in?",
          a: "Online marketing voor badkamerbedrijven is het samenspel van Meta Ads, Google Ads, SEO en een website die bezoekers omzet in showroomafspraken. Het verschil met algemene marketing zit in de klant: die oriënteert zich weken, vergelijkt showrooms en wil voorbeelden zien. Elk kanaal moet daarom naar een concrete afspraak leiden.",
        },
        {
          q: "Wat kost een aanvraag voor een nieuwe badkamer via Meta Ads?",
          a: "Bij Bakker Tegels en Badkamers kostte een aanvraag via Meta Ads 21,25 euro (202 aanvragen sinds april 2026). Over vier Meta Ads-cases van Groeimaten lag het tussen 14,65 en 26,80 euro per aanvraag. Ongeveer 1 op de 11 aanvragen werd een afspraak, dus reken ook met de kosten per afspraak.",
        },
        {
          q: "Wat doet een bureau voor online marketing voor badkamerspecialisten?",
          a: "Een bureau voor badkamerspecialisten richt advertenties, website en vindbaarheid in rond de vragen die badkamerklanten stellen, en meet wat elk kanaal oplevert aan geplande gesprekken. Vraag welke cijfers het maandelijks rapporteert: aanvragen, afspraken en kosten per afspraak zeggen iets, bereik en klikken weinig.",
        },
        {
          q: "Hoe kom je als badkamerbedrijf aan leads zonder leadplatform?",
          a: "Richt je eigen kanalen goed in: een website met eigen projectfoto's en één duidelijke afspraakknop, Google Ads op zoekwoorden met koopintentie in je werkgebied, Meta Ads met retargeting en pagina's die letterlijk de vragen van badkamerklanten beantwoorden. De aanvragen zijn dan exclusief voor jou.",
        },
        {
          q: "Hoe snel levert online marketing voor een badkamerbedrijf afspraken op?",
          a: "Meta Ads en Google Ads leveren binnen enkele weken aanvragen op; Groeimaten garandeert 15 showroomafspraken in 90 dagen. SEO heeft maanden nodig: bij Ter Haar Tegeltechniek groeiden de vertoningen in Google van 4.713 in juli naar 11.790 in november 2026.",
        },
        {
          q: "Waarom levert een hoge positie in Google soms geen klikken op?",
          a: "Omdat de titel niet aansluit op wat iemand typt, of omdat Google de zoekopdracht anders uitlegt. Groeimaten stond in oktober 2026 gemiddeld op positie 5,3 voor 'online marketing sanitairbedrijven' met 252 vertoningen en 0 klikken. Controleer daarom titel en zoekresultaten samen.",
        },
      ]}
      verwant={[
        { href: "/online-marketing-sanitairbedrijven", label: "Online marketing voor sanitairbedrijven" },
        { href: "/online-marketing-tegelbedrijven", label: "Online marketing voor tegelbedrijven" },
        { href: "/online-marketing-installateurs", label: "Online marketing voor installateurs" },
        { href: "/blog/google-ads-badkamerbedrijf", label: "Google Ads voor een badkamerbedrijf: kosten en inrichting" },
        { href: "/meta-ads-badkamerbedrijven", label: "Meta Ads voor badkamerbedrijven" },
        { href: "/badkamerbedrijf-seo", label: "SEO voor badkamerbedrijven" },
        { href: "/blog/badkamer-leads-genereren", label: "Badkamer leads genereren" },
        { href: "/leads-badkamerbedrijf", label: "Leads voor je badkamerbedrijf" },
        { href: "/blog/klanten-werven-badkamerbedrijf", label: "Klanten werven als badkamerbedrijf" },
        { href: "/social-media-marketing-badkamer", label: "Social media marketing voor badkamerbedrijven" },
        { href: "/cases/bakker-tegels-en-badkamers", label: "Case: Bakker Tegels en Badkamers" },
        { href: "/cases/ter-haar-tegeltechniek", label: "Case: Ter Haar Tegeltechniek" },
      ]}
      ctaTitel="Wil je weten wat dit voor jouw badkamerbedrijf oplevert?"
      ctaTekst="Plan een gratis gesprek van een uur. We kijken naar je werkgebied en showroom en vertellen eerlijk of 15 afspraken in 90 dagen haalbaar is."
    />
  )
}
