import type { Metadata } from "next"
import Link from "next/link"
import ScrollReveal from "@/components/ScrollReveal"
import ReviewsMarquee from "@/components/ReviewsMarquee"
import { KIGO_LIVE } from "@/lib/features"
import { GoogleScore } from "@/components/GoogleScore"
import { OMSCHRIJVING, ORG_ID, personSchema } from "@/lib/entity"

export const metadata: Metadata = {
  title: "Over Groeimaten | Marketing bureau keuken, badkamer en bouw",
  description:
    "Groeimaten is een digital marketing bureau voor keuken-, badkamer- en bouwbedrijven in Nederland. Opgericht door Jelle Westerbroek en Thomas Ghobadi. Specialist in leadgeneratie en online groei.",
  alternates: {
    canonical: "https://groeimaten.com/over-ons",
  },
  openGraph: {
    title: "Over Groeimaten | Marketing bureau keuken, badkamer en bouw",
    description:
      "Groeimaten is een digital marketing bureau voor keuken-, badkamer- en bouwbedrijven. Opgericht door Jelle Westerbroek en Thomas Ghobadi. Specialist in leadgeneratie.",
    url: "https://groeimaten.com/over-ons",
  },
}

const arrowIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://groeimaten.com" },
    { "@type": "ListItem", position: 2, name: "Over ons", item: "https://groeimaten.com/over-ons" },
  ],
}

const teamSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: "https://groeimaten.com/over-ons",
  name: "Over Groeimaten",
  description: OMSCHRIJVING,
  mainEntity: {
    "@id": ORG_ID,
    "@type": "Organization",
    name: "Groeimaten",
    description: OMSCHRIJVING,
    employee: [personSchema("thomas"), personSchema("jelle")],
  },
}

export default function OverOnsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamSchema) }} />
      {/* PAGE HERO */}
      <section className="page-hero page-hero--split">
        <div className="page-hero__mobile-bg" aria-hidden="true">
          <img src="/images/founders-office.webp" alt="" />
        </div>
        <div className="page-hero__glow page-hero__glow--1" aria-hidden="true"></div>
        <div className="page-hero__glow page-hero__glow--2" aria-hidden="true"></div>
        <div className="container">
          <div className="page-hero__inner">
            <ScrollReveal>
              <div className="page-hero__content">
                <span className="section-label">Over Groeimaten</span>
                <h1 className="page-hero__title">
                  Jong, ambitieus en
                  <br />
                  <em>100% toegewijd.</em>
                </h1>
                <p className="page-hero__subtitle">
                  Wij zijn geen groot corporate bureau. Wij zijn een team van specialisten met één missie: keuken- en
                  sanitairbedrijven laten groeien. Ons doel: bevestigde showroomafspraken in je agenda, geen losse leads.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <div className="page-hero__visual">
                <div className="about-photo-frame">
                  <div className="about-photo-frame__glow"></div>
                  <img
                    src="/images/founders-office.webp"
                    alt="Jelle en Thomas, founders van Groeimaten"
                    loading="eager"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* REVIEWS: hoog op de pagina */}
      <ReviewsMarquee />

      {/* MISSION */}
      <section className="about-mission">
        <div className="container">
          <div className="about-mission__inner">
            <ScrollReveal>
              <div className="about-mission__content">
                <span className="section-label">Onze missie</span>
                <h2 className="section-title section-title--white">
                  Sanitair- en keukenbedrijven volledig ontzorgen van marketing
                </h2>
                <p>{OMSCHRIJVING}</p>
                <p>
                  Van onbekende consument tot showroomafspraak die daadwerkelijk opdaagt. Dat is waar we elke dag aan
                  werken. We geloven dat elk premium keuken- of sanitairbedrijf recht heeft op marketing die écht werkt.
                </p>
                <p>
                  We werken uitsluitend voor bedrijven in het midden- en hoogsegment. Projecten boven €20.000. Dat
                  betekent dat we jouw klant door en door kennen, weten welke triggers werken en welke boodschap
                  resoneert.
                </p>
                <div className="about-mission__numbers">
                  <div className="about-num">
                    <div className="about-num__row">
                      <span className="about-num__val">100</span>
                      <span className="about-num__plus">+</span>
                    </div>
                    <span className="about-num__label">Afspraken gegenereerd</span>
                  </div>
                  <div className="about-num">
                    <div className="about-num__row">
                      <span className="about-num__val">€279k</span>
                      <span className="about-num__plus">+</span>
                    </div>
                    <span className="about-num__label">Omzet uit ads, één klant</span>
                  </div>
                  <div className="about-num">
                    <div className="about-num__row">
                      <span className="about-num__val"><GoogleScore /></span>
                      <span className="about-num__plus"> ★</span>
                    </div>
                    <span className="about-num__label">Google score</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              <div className="about-photo-frame">
                <div className="about-photo-frame__glow"></div>
                <img
                  src="/images/founders-close.webp"
                  alt="Jelle en Thomas, de oprichters van Groeimaten"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* IN DE MEDIA */}
      <section className="media-mention-section" id="media" aria-labelledby="about-media-heading">
        <div className="container">
          <div className="media-mention__inner">
            <ScrollReveal>
              <div className="media-mention__visual">
                <div className="media-mention__frame">
                  <img
                    src="/images/magazine-article.webp"
                    alt="Groeimaten in K&D Magazine: Met AI en marketing naar meer afspraken"
                    loading="lazy"
                  />
                  <span className="media-mention__stamp">In de media</span>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <div className="media-mention__content">
                <div className="media-mention__eyebrow">Erkend door de branche</div>
                <h2 className="media-mention__title" id="about-media-heading">
                  Uitgelicht in
                  <br />
                  <em>K&amp;D Magazine</em>
                </h2>
                <p className="media-mention__text">
                  <a href="https://www.keukenendesign.nl/" target="_blank" rel="noopener" className="media-mention__link">K&amp;D Magazine</a>, hét vakblad voor de keuken- en sanitairsector, schreef over de aanpak van
                  Groeimaten. Hoe wij als jonge specialist met AI en marketing keuken- en sanitairbedrijven helpen aan
                  meer showroomafspraken.
                </p>
                <blockquote className="media-mention__quote">
                  &quot;Met AI en marketing naar meer afspraken&quot;
                </blockquote>
                <div className="media-mention__publication">
                  <span>K&amp;D Magazine</span>
                  <span className="media-mention__pub-dot"></span>
                  <span>Keuken &amp; Bad vakblad</span>
                  <span className="media-mention__pub-dot"></span>
                  <a
                    href="https://keukenendesign.nl/het-verhaal-achter-groeimaten-met-ai-en-marketing-naar-meer-afspraken/"
                    target="_blank"
                    rel="noopener"
                    className="media-mention__link"
                  >
                    Lees het artikel op keukenendesign.nl →
                  </a>
                  <span className="media-mention__pub-dot"></span>
                  <a href="https://www.keukenendesign.nl/" target="_blank" rel="noopener" className="media-mention__link">
                    Bekijk K&amp;D →
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FOUNDER: THOMAS */}
      <section className="founder-split">
        <div className="container">
          <div className="founder-split__inner">
            <ScrollReveal>
              <div className="founder-split__photo">
                <div className="about-photo-frame about-photo-frame--portrait">
                  <div className="about-photo-frame__glow"></div>
                  <img src="/images/thomas.webp" alt="Thomas Ghobadi, Co-founder Groeimaten" loading="lazy" />
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <div className="founder-split__content">
                <span className="section-label">Co-founder</span>
                <h2 className="section-title section-title--white">Thomas Ghobadi</h2>
                <p>
                  Thomas begon op zijn 14e met websites bouwen. Vandaag specialiseert hij zich in website development en
                  Google ranking voor keuken- en sanitairbedrijven, zodat jouw bedrijf niet alleen gevonden wordt, maar
                  ook gekozen wordt.
                </p>
                <p>
                  Leergierig, energiek en altijd bezig met de nieuwste technieken. Van technische SEO tot
                  AI-zoekoptimalisatie: Thomas bouwt aan tastbare resultaten.
                </p>
                <div className="founder-traits">
                  <span className="founder-trait">Website Development</span>
                  <span className="founder-trait">Google &amp; AI Ranking</span>
                  <span className="founder-trait">SEO</span>
                  <span className="founder-trait">Conversie-optimalisatie</span>
                </div>
                <p style={{ marginTop: "20px" }}>
                  <Link href="/over-ons/thomas-ghobadi" style={{ color: "oklch(72% 0.09 75)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "8px" }}>Meer over Thomas en wat hij schreef {arrowIcon}</Link>
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FOUNDER: JELLE */}
      <section className="founder-split founder-split--alt">
        <div className="container">
          <div className="founder-split__inner founder-split__inner--reversed">
            <ScrollReveal>
              <div className="founder-split__content">
                <span className="section-label">Co-founder</span>
                <h2 className="section-title section-title--white">Jelle Westerbroek</h2>
                <p>
                  Jelle begon op zijn 15e al met advertentiecampagnes voor keuken- en sanitairbedrijven. Specialist in
                  Facebook- en Instagram-advertenties en geautomatiseerde opvolgsystemen.
                </p>
                <p>
                  Direct, resultaatgericht en snel. Hij zorgt dat elke euro die je investeert in advertenties ook
                  daadwerkelijk terugkomt als kwalitatieve afspraken in jouw agenda.
                </p>
                <div className="founder-traits">
                  <span className="founder-trait">Meta Ads</span>
                  <span className="founder-trait">Funnel-strategie</span>
                  <span className="founder-trait">Lead-opvolging</span>
                  <span className="founder-trait">Campagne-optimalisatie</span>
                </div>
                <p style={{ marginTop: "20px" }}>
                  <Link href="/over-ons/jelle-westerbroek" style={{ color: "oklch(72% 0.09 75)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "8px" }}>Meer over Jelle en wat hij schreef {arrowIcon}</Link>
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <div className="founder-split__photo">
                <div className="about-photo-frame about-photo-frame--portrait">
                  <div className="about-photo-frame__glow"></div>
                  <img src="/images/jelle.webp" alt="Jelle Westerbroek, Co-founder Groeimaten" loading="lazy" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* BEHIND THE SCENES */}
      <section className="about-bts">
        <div className="container">
          <div className="about-bts__inner">
            <ScrollReveal>
              <div className="about-bts__photo">
                <div className="about-photo-frame">
                  <div className="about-photo-frame__glow"></div>
                  <img
                    src="/images/founders-hero.webp"
                    alt="Jelle en Thomas van Groeimaten aan het werk"
                    loading="lazy"
                  />
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <div className="about-bts__content">
                <span className="section-label">Achter de schermen</span>
                <h2 className="section-title section-title--white">Jong, hongerig en altijd bezig.</h2>
                <p>
                  Geen kantoortijden van negen tot vijf. We denken voortdurend na over hoe we jouw campagnes nóg beter
                  kunnen maken. Elke dag testen, analyseren en optimaliseren.
                </p>
                <p>
                  Dat jonge en energieke is precies ons voordeel. We kennen de nieuwste platforms, stappen snel mee met
                  algoritme-updates en zitten nooit vast in &quot;zo doen we het altijd&quot;.
                </p>
                <Link href="/afspraak" className="btn btn--blue">
                  Maak kennis met ons
                  {arrowIcon}
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values-section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">Onze waarden</span>
              <h2 className="section-title section-title--white">Waar we voor staan</h2>
            </div>
          </ScrollReveal>

          <div className="values-grid">
            <ScrollReveal delay={1}>
              <div className="value-card">
                <div className="value-card__number" aria-hidden="true">01</div>
                <h3>Resultaatgericht</h3>
                <p>
                  Geen vage beloftes. We sturen op concrete cijfers: meer afspraken, meer klanten die echt komen opdagen, lagere kosten
                  per lead. Elke euro die je investeert moet renderen.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <div className="value-card">
                <div className="value-card__number" aria-hidden="true">02</div>
                <h3>Eerlijk &amp; transparant</h3>
                <p>
                  We vertellen je wat werkt en wat niet. Geen mooipraterij. Maandelijkse rapportages met alle data open
                  op tafel. Altijd.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={3}>
              <div className="value-card">
                <div className="value-card__number" aria-hidden="true">03</div>
                <h3>Innovatief</h3>
                <p>
                  We zijn jong en hongerig. Nieuwe platforms, technieken en trends passen we als eerste toe.
                  {KIGO_LIVE && (
                    <>
                      {" "}Daarom bouwden we <Link href="/kigo" className="media-mention__link">Kigo</Link>, onze eigen
                      AI-tool voor keuken- en badkamerbedrijven.
                    </>
                  )}
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={4}>
              <div className="value-card">
                <div className="value-card__number" aria-hidden="true">04</div>
                <h3>Persoonlijk</h3>
                <p>
                  Geen ticketsysteem of wachtlijst. Directe lijnen, snelle reacties en een team dat jouw bedrijf écht
                  kent. We zijn een partner, geen leverancier.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* WHY KITCHEN & BATH */}
      <section className="about-niche">
        <div className="container">
          <div className="about-niche__inner">
            <ScrollReveal>
              <div className="about-niche__content">
                <span className="section-label">Onze niche</span>
                <h2 className="section-title section-title--white">Waarom alleen keuken &amp; sanitair?</h2>
                <p>
                  Omdat specialisatie werkt. Een generiek bureau moet jouw sector eerst leren kennen. Dat kost tijd,
                  geld en slechte resultaten. Wij slaan die fase over.
                </p>
                <p>
                  We weten hoe de koper van een premium keuken denkt. We kennen de seizoenspatronen, de concurrenten,
                  de zoektermen en de sociale triggers. Die kennis zit ingebakken in alles wat we doen.
                </p>

                <div className="niche-points">
                  <div className="niche-point">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>We kennen de DGA&apos;s in deze branche</span>
                  </div>
                  <div className="niche-point">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>We weten welke ad creatives converteren</span>
                  </div>
                  <div className="niche-point">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>We begrijpen het aankoopproces van premium badkamers en keukens</span>
                  </div>
                  <div className="niche-point">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>Onze aanpak is bewezen bij 35+ keuken- en sanitairbedrijven</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              <div className="about-niche__visual">
                <div className="about-photo-frame">
                  <div className="about-photo-frame__glow"></div>
                  <img
                    src="/images/founders-strategy.webp"
                    alt="Jelle en Thomas bespreken een groeistrategie"
                    loading="lazy"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-section__glow cta-section__glow--1" aria-hidden="true"></div>
        <div className="cta-section__glow cta-section__glow--2" aria-hidden="true"></div>
        <div className="container">
          <ScrollReveal>
            <div className="cta-inner">
              <span className="section-label section-label--blue">Kennismaken?</span>
              <h2 className="cta-title">Wij zijn benieuwd naar jouw verhaal</h2>
              <p className="cta-subtitle">
                Plan een gratis afsprakenscan. In een uur rekenen we met jouw cijfers door hoeveel showroomafspraken er in je regio te halen zijn. Het plan houd je, ook als je niet met ons verder gaat.
              </p>
              <Link href="/afspraak" className="btn btn--blue btn--xl">
                Plan je gratis gesprek
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <p className="cta-disclaimer">Geen verplichtingen. Wel eerlijk advies.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
