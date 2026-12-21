const content = require("./homepage-data");

const TITLE = "Rooftop Solar in Chennai for Homes | Vishan Solar";
const DESCRIPTION =
  "Rooftop solar for Chennai homes, planned around your EB bill, EV or new build. Get a free Solar Suitability Report and one team to call, even after warranty.";

function homepageSchema(d) {
  const base = d.contact.origin + "/";
  const plain = (html) => html.replace(/<[^>]+>/g, "");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": base + "#organization",
        name: d.contact.name,
        url: base,
        logo: base + "assets/logo.webp",
        slogan: "Your Solar. Our Responsibility.",
        telephone: d.contact.phone,
        email: d.contact.email,
        description:
          "Vishan Solar designs and installs residential rooftop solar in Chennai and stays responsible for coordinating its care, including warranty claims and repairs after warranty.",
        areaServed: { "@type": "City", name: "Chennai" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chennai",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: d.contact.phone,
          email: d.contact.email,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["en", "ta"],
        },
      },
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": base + "#business",
        name: d.contact.name,
        url: base,
        image: base + "assets/chennai-terrace-1536.webp",
        logo: base + "assets/logo.webp",
        telephone: d.contact.phone,
        email: d.contact.email,
        parentOrganization: { "@id": base + "#organization" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chennai",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Chennai" },
          ...d.serviceAreas.map((name) => ({
            "@type": "Place",
            name: `${name}, Chennai`,
          })),
        ],
        knowsLanguage: ["en", "ta"],
      },
      {
        "@type": "WebSite",
        "@id": base + "#website",
        url: base,
        name: d.contact.name,
        inLanguage: "en-IN",
        publisher: { "@id": base + "#organization" },
      },
      {
        "@type": "WebPage",
        "@id": base + "#webpage",
        url: base,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: "en-IN",
        isPartOf: { "@id": base + "#website" },
        about: { "@id": base + "#organization" },
        mainEntity: { "@id": base + "#rooftop-solar-service" },
      },
      {
        "@type": "Service",
        "@id": base + "#rooftop-solar-service",
        name: "Residential rooftop solar design, installation and service",
        serviceType: "Residential rooftop solar installation",
        provider: { "@id": base + "#business" },
        areaServed: { "@type": "City", name: "Chennai" },
        description:
          "Free Solar Suitability Report, written itemized price, installation within 10 working days of order, advance and site readiness, five years of workmanship protection and service coordination after warranty.",
        offers: {
          "@type": "Offer",
          name: "Free Solar Suitability Report",
          price: "0",
          priceCurrency: "INR",
          url: base + "#contact",
        },
      },
      {
        "@type": "FAQPage",
        "@id": base + "#faqs",
        mainEntity: content.answers.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: plain(a) },
        })),
      },
    ],
  };
}

function renderHomepage({ d, esc, icon, button, leadForm, documentPage }) {
  const routeHref = (id) =>
    id === "support" ? "/?property=support#contact" : "/?property=residential#contact";
  const fn = (n) => `<sup><a href="#fn${n}" aria-label="Footnote ${n}">${n}</a></sup>`;
  const [eb, ev, build, support] = content.routes;
  const routeTile = ([id, symbol, title, text, action]) =>
    `<a class="tile" href="${esc(routeHref(id))}" data-event="category" data-category="${id}"><span class="tile-icon">${icon(symbol)}</span><h3>${title}</h3><p>${text}</p><span class="text-link">${action}</span></a>`;
  const benefits = [
    ["doc", "Subsidy and net metering", `Applications, documents and coordination at no extra service charge. Official fees are shown in your quote.${fn(6)}`],
    ["rupee", "Financing assistance", `Help with applicable solar financing schemes and the loan paperwork.${fn(6)}`],
    ["check", "Staged payments", "50% on order, 40% when materials reach your site and 10% after testing and handover."],
    ["drop", "First-year care", "Two complimentary panel cleaning visits and a year of proactive monitoring for compatible connected systems."],
    ["folder", "One handover folder", "Your estimate, models and serial numbers, test records, warranty dates and service contact in one place."],
    ["shield", "Five years of workmanship", "We correct covered defects in mounting, structure installation, wiring and earthing."],
  ];
  const stats = [
    ["24", "h", `Free report${fn(1)}`],
    ["10", "", `Working days to install${fn(2)}`],
    ["24", "h", `First response to an issue${fn(3)}`],
    ["5", " yrs", "Workmanship protection"],
  ];
  const footnotes = [
    "The free Solar Suitability Report is due within 24 hours of sharing the required details and completing any necessary free site inspection. No deposit. No obligation.",
    "The 10-working-day installation period starts once the order is confirmed, the 50% advance is received and the site is ready. Government approvals and net-metering timelines are excluded and updated separately. If Vishan causes a delay, you automatically receive two extra cleaning visits and a sixth year of workmanship protection.",
    "Acknowledgement, ticket reference and troubleshooting begin within 24 hours of your report. A site visit is arranged within 48 hours if needed.",
    "After warranty, applicable repair and replacement charges are payable by the customer and explained before work begins. Manufacturer approvals, parts availability and third-party timelines remain subject to their terms.",
    "A zero EB bill is not promised. Actual bills depend on usage, generation and applicable charges. A partial first billing cycle is not treated as a full-year result.",
    'Subsidy amounts, approvals and timing depend on the relevant authorities. The lender decides financing approval, amount, rate and terms. For current rules, refer to the <a href="https://pmsuryaghar.gov.in/" target="_blank" rel="noopener noreferrer">official PM Surya Ghar portal</a> and the <a href="https://www.tnebltd.gov.in/usrp/" target="_blank" rel="noopener noreferrer">TNPDCL rooftop solar portal</a>. Eligibility and scheme rules can change.',
  ];
  const projectsBlock =
    d.projects.length >= 2
      ? `<section class="section" id="projects"><div class="wrap"><h2 class="headline-m">See how the work is planned and completed.</h2><div class="tiles">${d.projects.map((p) => `<article class="tile"><img src="${esc(p.image)}" alt="${esc(p.alt)}" width="${p.width}" height="${p.height}" loading="lazy"><h3>${esc(p.title)}</h3><p>${esc(p.category)} · ${esc(p.area)} · ${esc(p.capacity)}</p><p>${esc(p.objective)}</p><details data-project><summary>Project details</summary><p>${esc(p.engineering)} · ${esc(p.status)}</p></details></article>`).join("")}</div></div></section>`
      : "";

  const body = `<section class="hero hero-video dark" aria-label="Rooftop solar for Chennai homes"><div class="hero-bg" aria-hidden="true"><picture><source media="(max-width:734px)" srcset="/assets/hero-bg-mobile-poster.webp" width="480" height="640"><img src="/assets/hero-bg-poster.webp" width="1280" height="720" alt="" fetchpriority="high" decoding="async"></picture><video data-hero-video muted playsinline loop preload="none" tabindex="-1" data-src="/assets/hero-bg-1280.mp4" data-src-mobile="/assets/hero-bg-mobile.mp4"></video><div class="hero-shade"></div></div><div class="wrap hero-copy"><p class="eyebrow">En Veetu Solar Plan</p><h1 class="headline-xl">Lower EB bills.<br>One team responsible.</h1><p class="lede">Rooftop solar for Chennai homes, planned around how your family uses electricity. <b>With one team to call, even after the warranty ends.</b></p><div class="actions">${button("Get my free solar report")}${button("See how it works", "/#process", "process", true)}</div><p class="tamil-line" lang="ta">உங்கள் சோலார். எங்கள் பொறுப்பு.</p></div><button class="hero-toggle" type="button" data-video-toggle aria-label="Pause background video" hidden><svg class="i-pause" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><svg class="i-play" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z"/></svg></button></section><section class="hero-after"><div class="offer-bar"><p><strong>Free Solar Suitability Report</strong>Within 24 hours.${fn(1)} No deposit. No obligation. Yours to keep.</p>${button("Get my free report")}</div></section>

  <section class="promise-strip" aria-label="What you get"><div class="wrap-wide"><ol>${[
    ["doc", "Free report in 24 hours", fn(1)],
    ["rupee", "Itemized written price", ""],
    ["bolt", "Installed in 10 working days", fn(2)],
    ["shield", "Service after warranty", fn(4)],
  ].map(([symbol, text, note], i) => `<li><span class="strip-icon">${icon(symbol)}</span><span><b>0${i + 1}</b>${text}${note}</span></li>`).join("")}</ol></div></section>

  <section class="section" id="about"><div class="wrap-wide split-layout reveal"><div><p class="eyebrow">Why families hesitate</p><h2 class="headline-m">A big decision.<br>Made with clear numbers.</h2></div><div><p class="lede" style="margin-top:0">You want a smaller EB bill. You also want to know <b>the system fits your home</b>, and <b>who will help if something goes wrong.</b></p><ul class="ticks"><li>${icon("check")}<span>We start with what your family uses across the year, not one hot summer bill.</span></li><li>${icon("check")}<span>You see the recommended size beside a smaller option.</span></li><li>${icon("check")}<span>You get an itemized price and what you could still owe EB.${fn(5)}</span></li><li>${icon("check")}<span>The team that plans your system installs it and stays responsible for it.</span></li></ul></div></div></section>

  <section class="section" id="solutions" style="padding-top:0"><div class="wrap"><div class="section-head split reveal"><div><p class="eyebrow">Your plan</p><h2 class="headline-m">Start with the question<br>that brought you here.</h2></div><p class="side-note">High bills, an EV on the way or a house under construction. Pick yours and we’ll plan around it.</p></div><div class="tiles reveal">${[eb, ev, build].map(routeTile).join("")}<a class="tile wide" href="/?property=residential#contact" data-event="category" data-category="residential"><div><h3>I already have a quote.</h3><p>Bring it with your EB bill. We put it beside ours, line by line: panel and inverter models, structure, inclusions and who handles service after warranty.</p></div><span class="text-link">Compare my quote</span></a><a class="tile wide" href="${esc(routeHref(support[0]))}" data-event="category" data-category="${support[0]}"><div><h3>${support[2]}</h3><p>${support[3]}</p></div><span class="text-link">${support[4]}</span></a></div><p class="below-note">Apartment associations, businesses and institutions can also <a href="/?property=other#contact">enquire for a feasibility review</a>.</p></div></section>

  <section class="section alt" id="services"><div class="wrap-wide report-layout"><div class="report-intro reveal"><p class="eyebrow">En Veetu Solar Plan · <span lang="ta">என் வீட்டு சோலார் பிளான்</span></p><h2 class="headline-m">See the numbers before you buy. Check them after.</h2><p class="lede">Get a free Solar Suitability Report within 24 hours.${fn(1)} <b>No deposit. No obligation.</b> Keep it even if you choose another installer.</p><div class="boundary-card"><h3>What the report won’t do.</h3><p>It won’t promise a zero bill.${fn(5)} It shows the likely range and what could change it, such as a new AC, an EV or a change in shade. If a larger system adds little value, we will say so.</p></div><div class="actions">${button("Get my free solar report")}</div></div><ol class="number-list reveal">${content.report.map(([title, text], i) => `<li><span class="n">0${i + 1}</span><div><h3>${title}</h3><p>${text}</p></div>${icon("check")}</li>`).join("")}</ol></div></section>

  <section class="section dark blue-band center" id="why"><div class="wrap"><div class="reveal"><p class="eyebrow">Your Solar. Our Responsibility.</p><h2 class="headline-l">What you can hold us to.</h2><p class="lede">If you install with us, these commitments go into your quotation and handover file. <b>The warranty may expire. Our responsibility doesn’t.</b></p></div><div class="stats reveal">${stats.map(([n, unit, label]) => `<div class="stat"><strong>${n}<small>${unit}</small></strong><span>${label}</span></div>`).join("")}</div><div class="commitments reveal" style="text-align:left">${content.commitments.map((r) => `<article><span class="phase">${r.phase}</span><h3>${r.title}</h3><ul>${r.items.map((t) => `<li>${icon("check")}<span>${t}</span></li>`).join("")}</ul></article>`).join("")}</div></div></section>

  <section class="section" id="engineering"><div class="wrap-wide feature"><figure class="reveal"><img src="/assets/engineering-detail-1536.webp" srcset="/assets/engineering-detail-768.webp 768w, /assets/engineering-detail-1536.webp 1536w" sizes="(max-width:734px) 100vw, 55vw" width="1536" height="1024" alt="AI-generated close-up illustrating a module clamp, mounting rail and protected cable route; not a documented Vishan Solar project" loading="lazy"><figcaption><span>The details make the difference.</span><strong>Planned. Installed. Checked.</strong></figcaption></figure><div class="reveal"><p class="eyebrow">Installation integrity</p><h2 class="headline-m">Know what goes<br>onto your roof.</h2><div class="points">${content.engineering.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join("")}</div><p class="small" style="margin-top:28px">Equipment, structure and protection are named in your quote and checked against delivery before you release each payment.</p></div></div></section>

  <section class="section alt" id="process"><div class="wrap-wide"><div class="section-head center reveal"><p class="eyebrow">How it works</p><h2 class="headline-l">Start free.<br>Approve only when it fits.</h2></div><ol class="steps reveal">${content.steps.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join("")}</ol><div class="pay reveal"><div class="pay-split" aria-label="Payment stages: 50, 40 and 10 percent"><span>50%<small>On order</small></span><span>40%<small>On delivery</small></span><span>10%<small>After handover</small></span></div><div><h3>Installation and grid activation are separate milestones.</h3><p>Government approvals and net metering follow the relevant authority’s schedule, and we update you on each. Before each payment, we check together that the equipment and work match the approved quote.</p></div></div></div></section>

  <section class="section center statement"><div class="wrap reveal"><p class="eyebrow">Years after installation</p><h2 class="headline-l">If your inverter fails<br>in year seven.</h2><p class="headline-l gradient-text" style="margin-top:12px">The warranty may expire.<br>Our responsibility doesn’t.</p><div class="wrap-text"><p>Call Vishan once. We check the fault and your coverage. If it is covered, we raise the claim and coordinate the manufacturer’s replacement. If coverage has ended, we explain the repair or replacement charges before any work begins, then coordinate it.${fn(4)} Either way, you know who is following up.</p><p lang="ta"><b>ஒரு கால் போதும். பிரச்சினை சரியாகும் வரை நாங்களே தொடர்ந்து பார்த்துக்கறோம்.</b></p><a class="text-link" href="${esc(d.icpDestinations.residential)}" data-event="residential">See the full home solar plan</a></div></div></section>

  <section class="section alt"><div class="wrap"><div class="section-head center reveal"><p class="eyebrow">Included with En Veetu Solar Plan</p><h2 class="headline-l">More than panels on a roof.</h2></div><div class="tiles reveal">${benefits.map(([symbol, title, text]) => `<div class="tile"><span class="tile-icon">${icon(symbol)}</span><h3>${title}</h3><p>${text}</p></div>`).join("")}${d.projects.length >= 2 ? "" : `<div class="tile wide" id="projects"><div><h3>Want to see work relevant to your roof?</h3><p>Ask our team what project information is available for your requirement.</p></div>${button("Request project information", "/#contact", "project", true)}</div>`}</div></div></section>
  ${projectsBlock}

  <section class="section" id="areas"><div class="wrap-wide split-layout reveal"><div><p class="eyebrow">Chennai, Tamil Nadu</p><h2 class="headline-m">Homes across Chennai.</h2><p class="lede">Independent houses, villas and new builds across Chennai and selected nearby areas. <b>Share your location and we will confirm availability</b> and whether a free site visit will help.</p></div><div><div class="chips">${d.serviceAreas.map((a) => `<span>${a}</span>`).join("")}</div><div class="actions"><a class="text-link" href="/#contact" data-event="consultation">Check your location</a></div></div></div></section>

  <section class="section alt" id="faqs"><div class="wrap-wide faq-layout"><div class="reveal"><p class="eyebrow">Questions homeowners ask</p><h2 class="headline-m">Rooftop solar in Chennai, answered plainly.</h2><p class="lede">From EB bills and subsidy to EVs and service after warranty, get a straight answer before you decide.</p><div class="actions"><a class="text-link" href="tel:${d.contact.phone}" data-event="phone">Talk to Vishan Solar</a></div></div><div class="faq-list reveal">${content.answers.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary><h3>${q}</h3><span aria-hidden="true">+</span></summary><p>${a}</p></details>`).join("")}</div></div></section>

  ${leadForm("", true)}

  <section class="section dark navy-bg center final-cta"><div class="wrap reveal"><p class="eyebrow" lang="ta">உங்கள் சோலார். எங்கள் பொறுப்பு.</p><h2 class="headline-xl">Your Solar.<br>Our Responsibility.</h2><p class="lede">Send your latest EB bill or terrace drawing. <b>Keep the report whether you install now, later or elsewhere.</b></p><div class="actions">${button("Get my free solar report")}${button("Call Vishan Solar", `tel:${d.contact.phone}`, "phone", true)}${button("Chat on WhatsApp", d.contact.whatsapp, "whatsapp", true)}</div></div></section>

  <section class="footnotes" aria-label="Notes"><div class="wrap"><ol>${footnotes.map((t, i) => `<li id="fn${i + 1}">${t}</li>`).join("")}</ol><p>Images are illustrative and do not show documented Vishan Solar projects.</p></div></section>`;
  return documentPage(TITLE, DESCRIPTION, "/", body);
}
module.exports = { renderHomepage, homepageSchema };
