"use client"

import { useEffect } from "react"

type Gtag = (command: "event", eventName: string, parameters?: Record<string, string>) => void

// Intern verkeer (team, testen) markeren: open één keer een pagina met ?intern=1.
// Daarna krijgt elk eigen event traffic_type=internal, zodat het GA4-filter
// "Internal Traffic" het uit de cijfers haalt. ?intern=0 zet het weer uit.
const INTERN_KEY = "gm_intern"

const isIntern = () => {
  try {
    return window.localStorage.getItem(INTERN_KEY) === "1"
  } catch {
    return false
  }
}

const track = (eventName: string, parameters: Record<string, string>) => {
  const params = isIntern() ? { ...parameters, traffic_type: "internal" } : parameters
  ;(window as Window & { gtag?: Gtag }).gtag?.("event", eventName, params)
}

// Het Growzy-agendawidget (LeadConnector) draait in een iframe en meldt
// gebeurtenissen via postMessage. We luisteren alleen mee; het widget zelf
// blijft onaangeroerd.
const GROWZY_ORIGIN = /(^|\.)(growzy\.io|leadconnectorhq\.com|msgsndr\.com)$/i
const BOOKED = /booking[-_ ]?(complete|completed|confirmed|success)|appointment[-_ ]?(booked|scheduled|created)/i

export default function AnalyticsEvents() {
  useEffect(() => {
    try {
      const flag = new URLSearchParams(window.location.search).get("intern")
      if (flag === "1") window.localStorage.setItem(INTERN_KEY, "1")
      if (flag === "0") window.localStorage.removeItem(INTERN_KEY)
    } catch {
      // localStorage niet beschikbaar: niets markeren
    }

    const handleClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null
      const href = target?.getAttribute("href") ?? ""
      if (!href) return

      if (href.startsWith("tel:")) {
        track("phone_call", { link_url: href })
      } else if (href.startsWith("mailto:")) {
        track("email_click", { link_url: href })
      } else if (href === "/afspraak" || href.startsWith("/afspraak?") || href.startsWith("/afspraak#")) {
        track("appointment_start", { link_url: href, page_path: window.location.pathname })
      }
    }

    let booked = false
    const handleMessage = (event: MessageEvent) => {
      if (booked) return
      let host = ""
      try {
        host = new URL(event.origin).hostname
      } catch {
        return
      }
      if (!GROWZY_ORIGIN.test(host)) return
      let data = ""
      try {
        data = typeof event.data === "string" ? event.data : JSON.stringify(event.data)
      } catch {
        return
      }
      if (!BOOKED.test(data)) return
      booked = true
      track("appointment_booked", { page_path: window.location.pathname })
    }

    document.addEventListener("click", handleClick)
    window.addEventListener("message", handleMessage)
    return () => {
      document.removeEventListener("click", handleClick)
      window.removeEventListener("message", handleMessage)
    }
  }, [])

  return null
}
