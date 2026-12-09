function PageIntro({ eyebrow, title, lead }) {
  return React.createElement("section", { style: { padding: "clamp(56px,8vw,104px) 0 8px" } }, React.createElement("div", { className: "st-wrap" },
    React.createElement(Reveal, { className: "st-section-head", style: { maxWidth: 880 } },
      React.createElement(Eyebrow, null, eyebrow),
      React.createElement("h1", { className: "st-section-title" }, lines(title)),
      lead && React.createElement("p", { className: "st-lead", style: { marginTop: 8, maxWidth: 720 } }, lead))));
}

function HomePage({ c, onNav }) {
  return React.createElement(React.Fragment, null,
    React.createElement(Hero, { c, onNav }),
    React.createElement(MeaningBand, { c }),
    React.createElement(WhyStimulus, { onNav }),
    React.createElement(Spotlight, { c }),
    React.createElement(ChefSeriesSection, null),
    React.createElement(CTABand, { eyebrow: c.finalEyebrow, title: c.finalTitle, lead: c.finalLead, cta: "Plan a journey \u2192", onClick: () => onNav("plan"), dark: true }));
}

function PlanPage({ c, journey, season }) {
  const [sent, setSent] = React.useState(false);
  return React.createElement(React.Fragment, null,
    !sent && React.createElement(PageIntro, { eyebrow: c.planEyebrow, title: c.planTitle, lead: c.planLead }),
    React.createElement("div", { className: "st-plan-flow" },
      !sent && React.createElement(PlanSteps, null),
      React.createElement(PlanForm, { journey, season, sent, onSent: () => setSent(true) })));
}

/* /journeys hero: seasonal photo behind the intro text; changes with the Summer / Winter switch. */
const JOURNEYS_BAND = {
  summer: { src: "assets/signature-summer-hero.jpg", alt: "A red train passing a mountain lake in summer", pos: "50% 75%" },
  winter: { src: "assets/journeys-winter-matterhorn.jpg", alt: "The Matterhorn in evening light above Zermatt", pos: "50% 40%" }
};

function JourneysIntro({ c, season, onSeason }) {
  const base = SEASONS.find(x => x.id === season) || SEASONS[0];
  const alt = season === "winter" && (WINTER_MODE === "on-request" ? WINTER_ALT.onRequest : WINTER_MODE === "signature-only" ? WINTER_ALT.signatureOnly : null);
  const s = alt ? Object.assign({}, base, alt) : base;
  const b = JOURNEYS_BAND[season] || JOURNEYS_BAND.summer;
  return React.createElement(React.Fragment, null,
    React.createElement("section", { className: "st-jhero", "data-screen-label": "Journeys \u00B7 Intro" },
      React.createElement("div", { className: "st-jhero-photo" },
        React.createElement("img", Object.assign(imgAttrs(b.src, 2000, "100vw"), { key: b.src, alt: b.alt, fetchpriority: "high", style: { objectPosition: b.pos } }))),
      React.createElement("div", { className: "st-jhero-scrim" }),
      React.createElement("div", { className: "st-wrap st-jhero-in" },
        React.createElement("div", { className: "st-section-head", style: { maxWidth: 820 } },
          React.createElement(Eyebrow, null, "Curated journeys"),
          React.createElement("h1", { className: "st-section-title" }, s.title),
          React.createElement("p", { className: "st-lead", style: { maxWidth: 620 } }, s.lead),
          React.createElement("p", { className: "st-principle" }, c.journeysPrinciple)))),
    WINTER_MODE !== "hidden" && React.createElement("section", { className: "st-jintro" }, React.createElement("div", { className: "st-wrap st-jintro-in" },
      React.createElement(SeasonSwitch, { season, onSeason }))));
}

function JourneysPage({ c, onNav, season = "summer", onSeason }) {
  return React.createElement(React.Fragment, null,
    React.createElement(JourneysIntro, { c, season, onSeason }),
    React.createElement(JourneyCompare, { season, onNav }),
    React.createElement(EscapeBand, { c, onNav }));
}

const ABOUT_STEPS = [
  ["01", "We go there.", "We experience the places, routes and connections ourselves before they become part of a journey."],
  ["02", "We build the right network.", "Guides, hosts, makers, hoteliers, chefs and specialists bring local knowledge, context and access."],
  ["03", "We connect the journey.", "Stimulus brings everything together \u2014 route, rhythm, stays, people and experiences \u2014 around the traveller."]
];

const FOUNDER_STORY = [
  "Switzerland was part of my life before it was part of my work. My mother is Swiss, I went to the Swiss School in Barcelona, and holidays meant my grandparents\u2019 farm. At twenty I spent my first winter in Grindelwald. Since then I have lived and worked across Switzerland, from Zermatt and Andermatt to Lucerne and Basel. Today I live near Z\u00FCrich.",
  "I started as a guide in Barcelona, then worked across travel, hospitality and gastronomy, and trained as a sommelier. What held my attention was never the sight itself, but everything around it: the people you meet, the table you sit at, the way a place is entered. Stimulus is where I build that, in the country I know best."
];

function AboutFounder() {
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    const img = new Image();
    img.onload = () => setReady(true);
    img.src = "assets/founder-alex.jpg";
    return () => { img.onload = null; };
  }, []);
  if (!ready) return null;
  return React.createElement("section", { className: "ab-founder", "data-screen-label": "About \u00B7 Alex" }, React.createElement("div", { className: "st-wrap" },
    React.createElement(Reveal, { className: "ab-founder-grid" },
      React.createElement("figure", { className: "ab-founder-fig" }, React.createElement("div", { className: "ab-founder-img" }, React.createElement("img", { src: "assets/founder-alex.jpg", alt: "Alex Ruiz", loading: "lazy", decoding: "async" }))),
      React.createElement("div", { className: "ab-founder-body" },
        React.createElement(Eyebrow, null, "Behind Stimulus"),
        React.createElement("h2", { className: "ab-founder-title" }, "I\u2019m Alex Ruiz."),
        FOUNDER_STORY.map((p, i) => React.createElement("p", { key: i, className: "ab-founder-text" }, p)),
        React.createElement("p", { className: "ab-founder-note" }, "Your enquiry comes directly to Stimulus. I shape the first version of your journey with you and stay close to it as it develops. The guides, hosts, chefs and hoteliers we work with bring it to life on the ground.")))));
}

function AboutPage({ c, onNav }) {
  return React.createElement(React.Fragment, null,
    React.createElement("section", { className: "ab-open", "data-screen-label": "About \u00B7 Who we are" }, React.createElement("div", { className: "st-wrap" },
      React.createElement(Eyebrow, null, "About Stimulus"),
      React.createElement("h1", { className: "ab-open-title" }, "Switzerland, experienced from within"),
      React.createElement(Reveal, { className: "ab-open-grid" },
        React.createElement("blockquote", { className: "ab-statement" }, "Stimulus is a network of people shaping journeys through Switzerland ", React.createElement("em", null, "from within"), "."),
        React.createElement("div", { className: "ab-open-body" },
          React.createElement("p", null, "We design and coordinate every journey ourselves, bringing together places, routes and remarkable people into one coherent experience."))))),
    React.createElement("section", { className: "ab-proof", "data-screen-label": "About \u00B7 Why trust us" }, React.createElement("div", { className: "st-wrap" },
      React.createElement(Eyebrow, null, "How we work"),
      React.createElement("h2", { className: "ab-proof-title" }, "We go there before you do."),
      React.createElement("p", { className: "ab-proof-lead" }, "Stimulus learns the country by moving through it \u2014 season by season, and always with the right people alongside us."),
      React.createElement(Reveal, { as: "figure", className: "ab-figure" },
        React.createElement("div", { className: "ab-figure-img" }, React.createElement("img", Object.assign(imgAttrs("assets/about-planning.jpg", 1600, "(max-width: 1200px) 100vw, 1120px"), { alt: "Alex Ruiz planning a route on a Swiss map", loading: "lazy", style: { objectPosition: "50% 42%" } })))),
      React.createElement("div", { className: "ab-steps" }, ABOUT_STEPS.map(([n, name, text]) => React.createElement(Reveal, { key: n, className: "ab-step" },
        React.createElement("div", { className: "ab-step-num" }, n),
        React.createElement("h3", { className: "ab-step-name" }, name),
        React.createElement("p", { className: "ab-step-text" }, text)))))),
    React.createElement(AboutFounder, null),
    React.createElement("section", { className: "ab-close", "data-screen-label": "About \u00B7 Conversation" }, React.createElement("div", { className: "st-wrap" },
      React.createElement(Eyebrow, { style: { color: "rgba(246,241,232,.6)" } }, "The network"),
      React.createElement("h2", { className: "ab-close-title" }, "We connect remarkable people to create remarkable journeys"),
      React.createElement("p", { className: "ab-close-body" }, "We bring together the right places, people and experiences around you."),
      React.createElement("p", { className: "ab-close-line" }, "Curated by us. Shaped around you."),
      React.createElement("p", { className: "ab-close-ways" }, "Three ways to travel with us: Explorer, Boutique and Signature."),
      React.createElement("div", { className: "ab-cta-row" },
        React.createElement(Button, { variant: "lime", onClick: () => onNav("plan") }, "Plan a journey \u2192"),
        React.createElement(TextLink, { href: "/journeys", onClick: () => onNav("journeys") }, "Discover our journeys \u2192")),
      React.createElement("a", { className: "ab-cta-mail", href: "mailto:" + EMAIL }, EMAIL))));
}

function LegalPage({ d }) {
  const lineBreaks = arr => arr.map((l, i) => React.createElement(React.Fragment, { key: i }, i > 0 && React.createElement("br", null), l));
  return React.createElement(React.Fragment, null,
    React.createElement(PageIntro, { eyebrow: d.eyebrow, title: d.title, lead: d.updated }),
    React.createElement("section", { className: "st-legal" }, React.createElement("div", { className: "st-wrap" },
      React.createElement("div", { className: "st-legal-body" }, d.blocks.map((b, i) =>
        b.h ? React.createElement("h2", { key: i, className: "st-legal-h" }, b.h)
        : b.sub ? React.createElement("h3", { key: i, className: "st-legal-sub" }, b.sub)
        : b.list ? React.createElement("ul", { key: i, className: "st-legal-list" }, b.list.map(([k, v]) => React.createElement("li", { key: k }, React.createElement("strong", null, k), v)))
        : React.createElement("p", { key: i }, lineBreaks(b.p)))))));
}

function ContactPage({ c, onNav }) {
  return React.createElement(React.Fragment, null,
    React.createElement(PageIntro, { eyebrow: c.contactEyebrow, title: c.contactTitle }),
    React.createElement(ContactChannels, { onNav }));
}
function ExplorerPage({ onNav, season }) {
  const winter = season === "winter";
  const d = winter ? EXPLORER_CONTENT.winter : EXPLORER_CONTENT.summer;
  const value = winter ? Object.assign({}, d.included, { price: d.price }) : valueFromConversion(d.conversion);
  return React.createElement(React.Fragment, null,
    React.createElement(ExHero, { d: d.hero, onNav, journey: "explorer", season }),
    React.createElement(ExRoute, { d: winter ? d.route : d.journey }),
    React.createElement(ExStages, { stages: d.stages }),
    React.createElement(ExShaped, { d: d.shaped, compact: true }),
    React.createElement(ExValue, { d: value, onNav, journey: "explorer", season }),
    React.createElement(ExFinal, { d: d.final, onNav, journey: "explorer", season }));
}

function BoutiquePage({ onNav, season }) {
  const winter = season === "winter";
  const d = winter ? BOUTIQUE_CONTENT.winter : BOUTIQUE_CONTENT.summer;
  const value = winter ? Object.assign({}, d.included, { price: d.price }) : valueFromConversion(d.conversion);
  return React.createElement(React.Fragment, null,
    React.createElement(ExHero, { d: d.hero, onNav, journey: "boutique", season }),
    React.createElement(ExRoute, { d: winter ? d.route : d.journey }),
    React.createElement(ExStages, { stages: d.stages }),
    React.createElement(ExShaped, { d: d.shaped, compact: true }),
    React.createElement(ExValue, { d: value, onNav, journey: "boutique", season }),
    React.createElement(ExFinal, { d: d.final, onNav, journey: "boutique", season }));
}

function SignaturePage({ onNav, season }) {
  const d = SIGNATURE;
  const winter = season === "winter";
  const hero = Object.assign({}, d.hero, { eyebrow: winter ? "Winter" : "Summer", photo: winter ? "assets/winter-signature-hero.jpg" : d.hero.photo, photoPos: winter ? undefined : d.hero.photoPos });
  return React.createElement(React.Fragment, null,
    React.createElement(ExHero, { d: hero, onNav, journey: "signature", season }),
    React.createElement(SigSteps, { d: d.steps }),
    React.createElement(ExShaped, { d: d.shaped, compact: true }),
    React.createElement(ExPrice, { d: d.pricing, onNav, journey: "signature", season }),
    React.createElement(ExFinal, { d: d.final, onNav, journey: "signature", season }));
}

function ChapterPage({ id, onNav, season }) {
  if (id === "boutique") return React.createElement(BoutiquePage, { onNav, season });
  if (id === "signature") return React.createElement(SignaturePage, { onNav, season });
  return React.createElement(ExplorerPage, { onNav, season });
}
Object.assign(window, { LegalPage, HomePage, JourneysPage, ChapterPage, ExplorerPage, BoutiquePage, SignaturePage, AboutPage, AboutFounder, ContactPage, PlanPage, PageIntro });
