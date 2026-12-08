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
  faq: { q: string; a: string }[]
  bijgewerkt: string
  gewijzigd: string
}

export const VERDIEPINGEN: Record<string, CaseVerdieping> = {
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
    faq: [
      {
        q: "Waar komt de groei in Google bij Ter Haar Tegeltechniek vandaan?",
        a: "Vooral uit de webshop en de lokale dienstpagina's. Het aantal webshoppagina's in Google ging van 40 in juli naar 411 in november 2026, met 36 klikken in plaats van 1. Lokale pagina's per dienst en plaats leverden 10 klikken op, tegen 0 in juli.",
      },
      {
        q: "Hoe lang duurt het voordat een nieuwe website meer klikken uit Google oplevert?",
        a: "Bij Ter Haar zaten er vier maanden tussen de eerste volledige meetmaand (juli 2026, 50 klikken) en de beste maand tot nu toe (november 2026, 117 klikken). In september en oktober lag het aantal klikken stabiel rond de 95. Vergelijk daarom altijd volledige maanden, geen losse weken.",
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
        a: "Alleen totalen uit Google Search Console via het Groeimaten-dashboard, per volledige kalendermaand, opgehaald op 8 december 2026. Geen gegevens van individuele klanten of aanvragers.",
      },
    ],
    bijgewerkt: "8 december 2026",
    gewijzigd: "2026-12-08",
  },
}
