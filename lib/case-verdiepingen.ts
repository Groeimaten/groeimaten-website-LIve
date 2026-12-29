// Verdiepingen van cases: extra analyse en FAQ per case, los van lib/cases.ts.
// Cijfers: Google Search Console via het Groeimaten-dashboard, alleen totalen, nooit leads.

export type CaseVerdieping = {
  verdieping: {
    titel: string
    intro: string
    caption: string
    kolommen: string[]
    rijen: string[][]
    alineas: string[]
    bron: string
  }
  vervolg?: {
    titel: string
    intro: string
    caption: string
    kolommen: string[]
    rijen: string[][]
    alineas: string[]
    bron: string
  }
  faq: { q: string; a: string }[]
  bijgewerkt: string
  gewijzigd: string
}

export const VERDIEPINGEN: Record<string, CaseVerdieping> = {
  "stoop-keukens": {
    verdieping: {
      titel: "Een jaar later: waar Stoop Keukens in Google staat",
      intro:
        "Vergelijk dezelfde maand van twee jaren, dan valt een groot deel van de schommeling per maand weg. Daarom hebben we de Search Console-cijfers van Stoop Keukens van november 2025 naast november 2026 gelegd en de zoekopdrachten in drie soorten verdeeld: op de naam Stoop, op een keuken in Roosendaal of de regio, en de rest. Op de hele site gingen de vertoningen van 1.494 naar 6.568 en de klikken van 39 naar 69.",
      caption: "Stoop Keukens in Google per soort zoekopdracht, november 2025 tegenover november 2026",
      kolommen: ["Soort zoekopdracht", "Zoekopdrachten", "Vertoningen", "Klikken", "In de top 10"],
      rijen: [
        ["Op de naam Stoop", "3 naar 6", "95 naar 103", "21 naar 35", "3 naar 6"],
        ["Keuken plus Roosendaal of een plaats in de regio", "22 naar 51", "840 naar 4.330", "3 naar 3", "5 naar 9"],
        ["Overig (stijlen, opstellingen, andere plaatsen)", "31 naar 208", "376 naar 1.551", "2 naar 4", "14 naar 118"],
        ["Alle zoekopdrachten met data", "56 naar 265", "1.311 naar 5.984", "26 naar 42", "22 naar 133"],
      ],
      alineas: [
        "De grootste verschuiving zit in zoekopdrachten met Roosendaal of een plaats in de regio, zoals keukens roosendaal en keukenwinkel roosendaal. Die kregen in november 2026 samen 4.330 vertoningen, ruim vijf keer zoveel als een jaar eerder. Het aantal klikken bleef gelijk: 3. De gemiddelde positie op die zoekopdrachten, gewogen naar vertoningen, ging van 18,9 naar 30,6. Stoop wordt dus veel vaker getoond aan mensen die een keuken in de eigen regio zoeken, maar meestal op pagina 3 of 4. Daar klikt bijna niemand.",
        "Meer vertoningen is hier geen succes op zichzelf. Het is een kaart van waar de kopers zoeken. In november 2026 had keukens roosendaal 786 vertoningen op positie 29,7, keukenwinkel roosendaal 355 op positie 23,4 en keuken kopen roosendaal 288 op positie 24,6. Het dichtst bij de top 10 staan keuken renoveren roosendaal (positie 11,5) en keukenzaak roosendaal (positie 14,1). Dat zijn zoekopdrachten met een duidelijke koopintentie, en ze vragen een eigen pagina per dienst en plaats in plaats van een algemene keukenpagina.",
        "De klikken die er wel bij kwamen, komen vooral van mensen die de naam al kennen: 21 klikken op de naam Stoop in november 2025, 35 in november 2026, op gemiddeld positie 2,8. Een mogelijke verklaring is dat wie een advertentie van Stoop zag, daarna op naam zoekt; dat hebben we niet apart gemeten. Zoekopdrachten zonder merk of plaats staan nu 118 keer gemiddeld in de top 10, tegen 14 een jaar eerder, maar het gaat om zoekopdrachten met weinig zoekers per stuk.",
        "Twee kanttekeningen. Google laat zoekopdrachten met heel weinig zoekers om privacyredenen weg; daarom tellen de rijen in de tabel op tot 42 klikken, terwijl de hele site er in november 2026 69 had. Daarnaast viel in november 2026 de Google-update van 19 november. De gemiddelde positie van de hele site was die maand 31,2, tegen 25,7 in november 2025.",
        "De les voor een keukenzaak met showroom: tel de klikken op zoekopdrachten met je eigen plaatsnaam, niet het totaal aan vertoningen. Bij Stoop Keukens is dat precies het deel dat nog niet is verzilverd, en daarmee de volgende stap.",
      ],
      bron:
        "Bron: Google Search Console via het Groeimaten-dashboard, volledige kalendermaanden november 2025 en november 2026, opgehaald 15 december 2026. Zoekopdrachten met data = zoekopdrachten die Search Console per maand toont. In de top 10 = gemiddelde positie in die maand 10 of beter. Regio = Roosendaal, Bergen op Zoom, Etten-Leur, Oudenbosch, Zundert, Halsteren, Rucphen, Nispen, Wouw en Steenbergen. Alleen totalen.",
    },
    faq: [
      {
        q: "Hoeveel is Stoop Keukens in een jaar gegroeid in Google?",
        a: "In november 2026 kreeg stoopkeukens.com 6.568 vertoningen en 69 klikken in Google, tegen 1.494 vertoningen en 39 klikken in november 2025. Het aantal zoekopdrachten waarop de site met data in Search Console verscheen, ging in die periode van 56 naar 265.",
      },
      {
        q: "Waarom leveren meer vertoningen niet automatisch meer klikken op?",
        a: "Omdat de meeste nieuwe vertoningen buiten de top 10 vallen. Bij Stoop Keukens kregen zoekopdrachten met Roosendaal of een plaats in de regio in november 2026 samen 4.330 vertoningen op gemiddeld positie 30,6. Dat leverde 3 klikken op, net als een jaar eerder. Pas op pagina 1 klikt een zoeker echt door.",
      },
      {
        q: "Op welke zoekopdrachten kan een keukenzaak het snelst winnen?",
        a: "Op zoekopdrachten met de eigen plaatsnaam die al net buiten de top 10 staan. Bij Stoop Keukens waren dat in november 2026 keuken renoveren roosendaal (positie 11,5) en keukenzaak roosendaal (positie 14,1). Zulke zoekopdrachten hebben een duidelijke koopintentie en vragen meestal een eigen pagina per dienst en plaats.",
      },
      {
        q: "Komen de klikken uit Google vooral van nieuwe klanten?",
        a: "Nog niet. In november 2026 kwamen 35 van de 42 klikken met een bekende zoekopdracht van mensen die op de naam Stoop zochten. Zoekopdrachten zonder merknaam leverden 7 klikken op. Daar zit de groeiruimte: Stoop staat 127 keer in de top 10 zonder merknaam, maar vooral op zoekopdrachten met weinig zoekers.",
      },
      {
        q: "Waarom vergelijken jullie november met november?",
        a: "Omdat het aantal zoekers per maand sterk schommelt. Bij Stoop Keukens lag het aantal klikken in februari en maart 2026 op 120 en 122, in november 2026 op 69. Wie november met maart vergelijkt, ziet een daling die niets met de website te maken hoeft te hebben. Dezelfde maand van twee jaren haalt een groot deel daarvan weg.",
      },
      {
        q: "Welke cijfers staan in deze verdieping?",
        a: "Alleen totalen uit Google Search Console via het Groeimaten-dashboard, per volledige kalendermaand, opgehaald op 15 december 2026. Geen gegevens van individuele klanten of aanvragers. De Meta Ads-cijfers bovenaan deze case staan los daarvan en komen uit de stand van 27 september 2026.",
      },
    ],
    bijgewerkt: "15 december 2026",
    gewijzigd: "2026-12-15",
  },
  "ter-haar-tegeltechniek": {
    verdieping: {
      titel: "Waar de groei in Google vandaan komt",
      intro:
        "Meer vertoningen zegt weinig zolang je niet weet waar ze vandaan komen. Daarom hebben we de Search Console-cijfers van Ter Haar per paginatype opgesplitst: juli 2026, de eerste volledige meetmaand, tegenover november 2026. De groei komt niet van de homepage. Die komt van de webshop en van de lokale pagina's per dienst en plaats die na de livegang zijn toegevoegd.",
      caption: "Ter Haar Tegeltechniek in Google per paginatype, juli 2026 tegenover november 2026",
      kolommen: ["Paginatype", "Pagina's in Google, juli", "Pagina's in Google, november", "Klikken, juli", "Klikken, november"],
      rijen: [
        ["Webshop (productpagina's sanitair)", "40", "411", "1", "36"],
        ["Lokale pagina's per dienst en plaats", "19", "29", "0", "10"],
        ["Blog", "0", "16", "0", "2"],
        ["Vaste pagina's (diensten, showroom, contact)", "21", "19", "5", "6"],
        ["Homepage", "n.v.t.", "n.v.t.", "47", "65"],
        ["Totaal klikken op paginaniveau", "", "", "53", "119"],
      ],
      alineas: [
        "De webshop is de grootste verschuiving. In juli verschenen 40 webshoppagina's in Google, samen goed voor 1 klik. In november waren dat 411 productpagina's met samen 36 klikken. Elk product met een eigen pagina, titel en omschrijving is een extra ingang voor iemand die op een specifiek sanitairproduct zoekt. Dat kan alleen omdat de webshop in dezelfde snelle omgeving draait als de website, in plaats van op een losse, trage site.",
        "De lokale pagina's per dienst en plaats, zoals badkamerontwerp en sanitair installateur in Purmerend, kregen in juli samen 141 vertoningen op paginaniveau en geen enkele klik. In november waren dat 4.733 vertoningen en 10 klikken. Dit zijn de zoekopdrachten met de duidelijkste koopintentie: iemand zoekt een installateur of showroom in de eigen regio.",
        "Het aantal verschillende zoekopdrachten waarop de site in Google verscheen, steeg van 210 in juli naar 599 in november. Het aantal zoekopdrachten zonder de bedrijfsnaam waarop Ter Haar gemiddeld in de top 10 stond, ging van 106 naar 228.",
        "Twee kanttekeningen. De gemiddelde positie over alle zoekopdrachten zakte van 16,7 in juli naar 26,2 in november. Dat komt deels door de Google-update van 19 november en deels doordat de site nu op veel meer zoekopdrachten verschijnt, ook lager in de resultaten. Daarnaast telt Google vertoningen per pagina anders dan het sitetotaal bovenaan: staan twee pagina's van Ter Haar in dezelfde zoekresultaten, dan telt dat voor elke pagina mee.",
      ],
      bron:
        "Bron: Google Search Console via het Groeimaten-dashboard, volledige kalendermaanden juli en november 2026, opgehaald 8 december 2026. Pagina's in Google = pagina's met minstens 1 vertoning in die maand. Gemiddelde positie = gemiddelde van de dagcijfers. Alleen totalen.",
    },
    vervolg: {
      titel: "December 2026: meer klikken dan ooit, de regio blijft achter",
      intro:
        "Op 8 december lieten we zien waar de groei tot en met november vandaan kwam. Drie weken later staat december er bijna helemaal in. Om elke maand even lang te maken, hebben we de dagen 1 tot en met 27 van juli tot en met december naast elkaar gelegd. De klikken blijven stijgen. De zoekopdrachten met Purmerend of een plaats in de regio staan juist lager dan in de zomer.",
      caption: "Ter Haar Tegeltechniek in Google per maand, steeds dag 1 tot en met 27, juli tot en met december 2026",
      kolommen: ["Maand", "Klikken", "Vertoningen", "Gemiddelde positie"],
      rijen: [
        ["Juli", "44", "4.082", "16,9"],
        ["Augustus", "61", "4.549", "18,5"],
        ["September", "84", "4.402", "14,6"],
        ["Oktober", "74", "4.748", "17,9"],
        ["November", "104", "10.224", "25,4"],
        ["December", "141", "17.882", "33,7"],
      ],
      alineas: [
        "In de eerste 27 dagen van december kreeg Ter Haar 141 klikken uit Google, tegen 104 in dezelfde dagen van november en 44 in juli. Dat is ruim drie keer zoveel als in de eerste volledige meetmaand, terwijl de feestdagen in december vallen. De vertoningen stegen nog harder: van 4.082 in juli naar 17.882 in december.",
        "De webshop blijft de motor. Van 20 tot en met 29 december kwamen 14 van de 34 klikken op paginaniveau binnen via pagina's van de webshop, evenveel als via de homepage. In november waren dat er 36 van de 119. Het gaat om specifieke producten, zoals een inbouwkraan, een thermostaatkraan voor de douche, een toiletrolhouder en een half vrijstaand bad. Van de 13 webshoppagina's met een klik in die periode stonden er 8 gemiddeld in de top 10.",
        "De keerzijde zit in de zoekopdrachten met Purmerend of een plaats in de regio, zoals sanitair purmerend, badkamer renovatie purmerend en 3d badkamer ontwerp purmerend. In juli kregen die samen 2.840 vertoningen op gemiddeld positie 19,3, gewogen naar vertoningen, met 5 klikken. In november waren dat 6.971 vertoningen op positie 36,8, met 6 klikken. Van 20 tot en met 29 december stonden ze op positie 43,2, dus op pagina 4 of 5. Google toont Ter Haar veel vaker aan mensen die in de eigen regio zoeken, maar zo laag dat bijna niemand doorklikt.",
        "Er is wel een uitzondering. Via de websitelink in het Google Bedrijfsprofiel verscheen de homepage van 20 tot en met 29 december op gemiddeld positie 3,6, goed voor 2 klikken. In de lokale resultaten met de kaart staat Ter Haar dus al hoog. In de gewone resultaten daaronder nog niet.",
        "Daar ligt de volgende stap. De lokale pagina's per dienst en plaats bestaan al en worden vaak getoond: tegelzetter purmerend had van 20 tot en met 29 december 432 vertoningen op positie 35,1, sanitair winkel purmerend 375 op positie 40,5 en badkamer renovatie purmerend 303 op positie 37,2. Elk van die drie leverde 1 klik op. Die pagina's sterker maken met meer eigen inhoud, projecten uit de regio en interne links is waar de meeste koopintentie zit.",
        "Twee kanttekeningen. De gemiddelde positie over alle zoekopdrachten zakte van 16,9 in juli naar 33,7 in december. Dat komt deels door de Google-update van 19 november en deels doordat de site nu op veel meer zoekopdrachten verschijnt, ook lager in de resultaten. Daarnaast zijn de decembercijfers voorlopig: Search Console loopt een paar dagen achter. Daarom vergelijken we steeds dag 1 tot en met 27 van elke maand.",
      ],
      bron:
        "Bron: Google Search Console via het Groeimaten-dashboard, opgehaald 29 december 2026. Maandtabel: dagtotalen van de hele site, dag 1 tot en met 27 van elke maand. Pagina's en zoekopdrachten: kalendermaanden juli en november 2026 en de periode 20 tot en met 29 december 2026. Regio = zoekopdrachten met Purmerend, Waterland, Edam, Volendam, Zaandam, Beemster, Monnickendam, Wormer, Landsmeer of Ilpendam. Gemiddelde positie per maand = gemiddelde van de dagcijfers. Alleen totalen.",
    },
    faq: [
      {
        q: "Waar komt de groei in Google bij Ter Haar Tegeltechniek vandaan?",
        a: "Vooral uit de webshop en de lokale dienstpagina's. Het aantal webshoppagina's in Google ging van 40 in juli naar 411 in november 2026, met 36 klikken in plaats van 1. Lokale pagina's per dienst en plaats leverden 10 klikken op, tegen 0 in juli.",
      },
      {
        q: "Hoe lang duurt het voordat een nieuwe website meer klikken uit Google oplevert?",
        a: "Bij Ter Haar zaten er vier maanden tussen de eerste volledige meetmaand (juli 2026, 50 klikken) en november 2026 (117 klikken). December 2026 werd daarna de beste maand tot nu toe, met 141 klikken in de eerste 27 dagen. In september en oktober lag het aantal klikken stabiel rond de 95. Vergelijk daarom altijd even lange perioden, geen losse weken.",
      },
      {
        q: "Hoe ging het in december 2026 met Ter Haar in Google?",
        a: "In de eerste 27 dagen van december kreeg terhaarvakwerk.nl 141 klikken en 17.882 vertoningen in Google, tegen 104 klikken en 10.224 vertoningen in dezelfde dagen van november. In juli waren dat 44 klikken. Van 20 tot en met 29 december kwamen 14 van de 34 klikken op paginaniveau via de webshop.",
      },
      {
        q: "Staat Ter Haar al op pagina 1 voor zoekopdrachten in Purmerend?",
        a: "In de gewone resultaten nog niet. Zoekopdrachten met Purmerend of een plaats in de regio stonden van 20 tot en met 29 december gemiddeld op positie 43,2, tegen 19,3 in juli. Via de websitelink in het Google Bedrijfsprofiel verscheen de site in dezelfde periode wel op gemiddeld positie 3,6. De lokale pagina's per dienst en plaats sterker maken is de volgende stap.",
      },
      {
        q: "Helpt een webshop een sanitair- of tegelbedrijf om beter gevonden te worden?",
        a: "Bij Ter Haar wel: in november kwamen 36 van de 119 klikken op paginaniveau binnen via productpagina's. Een webshop vervangt geen lokale dienstpagina's. Die trekken de zoekers die een installateur of showroom in hun regio zoeken.",
      },
      {
        q: "Waarom daalde de gemiddelde positie terwijl het aantal klikken steeg?",
        a: "Omdat de site op veel meer zoekopdrachten verschijnt, ook lager in de resultaten. Ook de Google-update van 19 november 2026 speelt mee. Het aantal zoekopdrachten zonder bedrijfsnaam waarop Ter Haar gemiddeld in de top 10 stond, ging tegelijk van 106 naar 228.",
      },
      {
        q: "Welke cijfers staan in deze case?",
        a: "Alleen totalen uit Google Search Console via het Groeimaten-dashboard, per volledige kalendermaand, opgehaald op 8 en 29 december 2026. Geen gegevens van individuele klanten of aanvragers.",
      },
    ],
    bijgewerkt: "29 december 2026",
    gewijzigd: "2026-12-29",
  },
}
