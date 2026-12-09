const TWEAK_DEFAULTS = { "scale": "Editorial" };
const MAP = { scale: { "Compact": "compact", "Editorial": "editorial", "Grand": "grand" } };
const JOURNEY_IDS = ["explorer", "boutique", "signature"];
const SITE = "https://stimulustrips.com";
const SEASON_IDS = ["summer", "winter"];
function pathFor(view, id, season) {
  const q = season === "winter" ? "?season=winter" : "";
  if (view === "journeys") return "/journeys" + q;
  if (view === "chapter") return "/" + id + q;
  if (view === "about") return "/about";
  if (view === "experiences") return "/experiences" + (id ? "?experience=" + id : "");
  if (view === "experience") return "/experiences/" + id;
  if (view === "contact") return "/contact";
  if (view === "legal") return "/legal-notice";
  if (view === "privacy") return "/privacy";
  if (view === "plan") { const qs = []; if (id) qs.push("journey=" + id); if (season === "winter" || season === "summer") qs.push("season=" + season); return "/plan-a-journey" + (qs.length ? "?" + qs.join("&") : ""); }
  return "/";
}
/* Applies WINTER_MODE (content.js): which ?season=winter views still exist. */
function seasonFor(view, id, season) {
  const mode = window.WINTER_MODE || "current";
  if (season !== "winter" || mode === "current") return season;
  if (mode === "hidden") return "summer";
  if (view === "chapter" && (mode === "on-request" || id !== "signature")) return "summer";
  return season;
}
function parsePath(pathname, search) {
  const path = pathname.replace(/\/index\.html$/, "").replace(/\/+$/, "") || "/";
  const sp = new URLSearchParams(search || "");
  const se = (sp.get("season") || "").toLowerCase();
  const season = SEASON_IDS.indexOf(se) > -1 ? se : "summer";
  if (path === "/journeys") return { view: "journeys", season: seasonFor("journeys", null, season) };
  const m = path.match(/^\/(?:journeys\/)?(explorer|boutique|signature)$/);
  if (m) return { view: "chapter", id: m[1], season: seasonFor("chapter", m[1], season) };
  if (path === "/about") return { view: "about" };
  if (path === "/experiences") { const x = (sp.get("experience") || "").toLowerCase(); return { view: "experiences", id: EXPERIENCES.some(e => e.id === x) ? x : "" }; }
  const xm = path.match(/^\/experiences\/([a-z-]+)$/);
  if (xm && EXPERIENCES.some(e => e.id === xm[1])) return { view: "experience", id: xm[1] };
  if (path === "/contact") return { view: "contact" };
  if (path === "/legal-notice") return { view: "legal" };
  if (path === "/privacy") return { view: "privacy" };
  if (path === "/plan-a-journey") {
    const j = (sp.get("journey") || "").toLowerCase();
    return { view: "plan", id: JOURNEY_IDS.indexOf(j) > -1 ? j : "", season: SEASON_IDS.indexOf(se) > -1 ? se : "" };
  }
  return { view: "home" };
}
const META = {
  home: ["Stimulus Trips — Journeys through Switzerland", "Stimulus is a network of people shaping journeys through Switzerland from within. Curated by us. Shaped around you.", "assets/signature-hero.jpg"],
  journeys: ["Journeys — Explorer, Boutique, Signature | Stimulus Trips", "Three ways to experience Switzerland: Explorer, Boutique and Signature. Every journey is shaped around you.", "assets/chapter-explorer.jpg"],
  explorer: ["Explorer — Discover Switzerland through movement | Stimulus Trips", "Eight days from Lake Lucerne to the Lauterbrunnen valley, by rail, boat, e-bike and on foot. The route is fixed. The intensity is not.", "assets/chapter-explorer.jpg"],
  boutique: ["Boutique — Fewer places. More depth. | Stimulus Trips", "Eight days with two nights each in Appenzell, on Lake Lucerne and in Zermatt, and a last night in Zürich. Stay longer. Look closer.", "assets/hero-photo.jpg"],
  signature: ["Signature — A journey written with you | Stimulus Trips", "A Swiss journey designed entirely around your interests, your people and your reason for travelling.", "assets/journeys-signature.jpg"],
  experiences: ["Day experiences in Zurich and beyond | Stimulus Trips", "One day, curated. Swiss wine and cheese, a chef's table, Lucerne and Rigi, Appenzell and more, shaped by people who know Switzerland from within.", "assets/signature-hero.jpg"],
  experience: ["Swiss Wine & Cheese in Zurich | Stimulus Trips", "Three hours in Zurich's old town with a sommelier: five Swiss wines and the cheeses they belong with. Price and availability on request.", "assets/signature-hero.jpg"],
  about: ["About Stimulus — A network of people | Stimulus Trips", "We connect remarkable people to create remarkable journeys through Switzerland.", "assets/about-planning.jpg"],
  contact: ["Contact | Stimulus Trips", "Talk to Stimulus Trips: hi@stimulustrips.com or WhatsApp +41 76 237 33 74.", "assets/signature-hero.jpg"],
  legal: ["Legal notice | Stimulus Trips", "Legal notice for stimulustrips.com: Stimulus Trips, sole proprietorship of Alejandro Ruiz Kissling, Zürich, Switzerland.", "assets/signature-hero.jpg"],
  privacy: ["Privacy policy | Stimulus Trips", "How Stimulus Trips handles personal data sent through this website, under the Swiss Federal Act on Data Protection (FADP).", "assets/signature-hero.jpg"],
  plan: ["Plan a journey | Stimulus Trips", "Tell us about the journey you have in mind and we'll start the conversation.", "assets/signature-hero.jpg"]
};
function setMeta(sel, attr, value) {
  let el = document.head.querySelector(sel);
  if (!el) return;
  el.setAttribute(attr, value);
}
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = React.useState(() => parsePath(window.location.pathname, window.location.search));
  const first = React.useRef(true);
  const nav = (view, id, season) => {
    if (view === "plan") window.track && window.track("CTA: Plan a journey", { from: route.view === "chapter" ? route.id : route.view });
    season = seasonFor(view, id, season);
    setRoute({ view, id, season });
    window.history.pushState({ view, id, season }, "", pathFor(view, id, season));
    toTop.current = true;
  };
  /* New page always opens at the top. Instant, after the new view has rendered:
     a smooth scroll started before the swap got cut off on long pages (iOS). */
  const toTop = React.useRef(false);
  React.useLayoutEffect(() => {
    if (!toTop.current) return;
    toTop.current = false;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [route]);
  React.useEffect(() => {
    const onPop = () => setRoute(parsePath(window.location.pathname, window.location.search));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const view = route.view;
  React.useEffect(() => {
    const key = view === "chapter" ? route.id : view;
    const m = (view === "experience" && expMeta(route.id)) || META[key] || META.home;
    document.title = m[0];
    setMeta('meta[name="description"]', "content", m[1]);
    setMeta('meta[property="og:title"]', "content", m[0]);
    setMeta('meta[property="og:description"]', "content", m[1]);
    setMeta('meta[property="og:image"]', "content", SITE + "/" + m[2]);
    const canonicalPath = pathFor(view, route.id, route.season).split("?")[0];
    setMeta('link[rel="canonical"]', "href", SITE + canonicalPath);
    setMeta('meta[property="og:url"]', "content", SITE + canonicalPath);
    if (first.current) { first.current = false; window.pageview && window.pageview(); return; }
    window.pageview && window.pageview();
  }, [view, route.id]);
  const current = view === "chapter" ? "journeys" : view === "experience" ? "experiences" : view;
  return React.createElement("div", { className: "st-app", "data-scale": MAP.scale[t.scale] || "editorial" },
    React.createElement(Nav, { onNav: nav, current }),
    React.createElement("main", null,
      view === "home" && React.createElement(HomePage, { c: COPY, onNav: nav }),
      view === "journeys" && React.createElement(JourneysPage, { c: COPY, onNav: nav, season: route.season || "summer",
        onSeason: s => { setRoute({ view: "journeys", season: s }); window.history.replaceState({ view: "journeys", season: s }, "", pathFor("journeys", null, s)); } }),
      view === "chapter" && React.createElement(ChapterPage, { id: route.id, onNav: nav, season: route.season || "summer" }),
      view === "about" && React.createElement(AboutPage, { c: COPY, onNav: nav }),
      view === "experiences" && React.createElement(ExperiencesPage, { onNav: nav, preset: route.id }),
      view === "experience" && React.createElement(ExperienceDetailPage, { onNav: nav, id: route.id }),
      view === "contact" && React.createElement(ContactPage, { c: COPY, onNav: nav }),
      view === "legal" && React.createElement(LegalPage, { d: LEGAL.notice }),
      view === "privacy" && React.createElement(LegalPage, { d: LEGAL.privacy }),
      view === "plan" && React.createElement(PlanPage, { c: COPY, journey: route.id, season: route.season })),
    React.createElement(Footer, { onNav: nav }),
    React.createElement(WhatsAppFab, null),
    React.createElement(ChefNotice, { view, onNav: nav }),
    React.createElement(TweaksPanel, { title: "Tweaks" },
      React.createElement(TweakSection, { label: "Typography" }),
      React.createElement(TweakRadio, { label: "Display scale", value: t.scale, options: ["Compact", "Editorial", "Grand"], onChange: v => setTweak("scale", v) })));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App, null));
