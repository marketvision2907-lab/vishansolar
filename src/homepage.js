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
  const body = `<section class="ownership-hero flow-hero" aria-label="Rooftop solar for Chennai homes"><div class="flow-stage"><video class="flow-video" muted playsinline preload="auto" aria-hidden="true" tabindex="-1" poster="/assets/hero-flow-poster.webp" data-src="/assets/hero-flow.mp4"></video><div class="wrap ownership-hero-grid"><div class="ownership-hero-copy"><p class="eyebrow">Rooftop solar for Chennai homes</p><h1>Lower EB bills.<br><em>One team responsible.</em></h1><p class="hero-description">Rooftop solar planned around how your family uses electricity, with one team to call even after the warranty ends.</p><ul class="hero-quality" aria-label="What you get"><li>${icon("check")}Free solar report</li><li>${icon("check")}Written price first</li><li>${icon("check")}One call after warranty</li></ul><div class="actions">${button("Get My Free Solar Report")}${button("See How It Works", "/#process", "process", true)}</div><p class="hero-service-line"><span class="tamil-note" lang="ta">உங்கள் சோலார். எங்கள் பொறுப்பு.</span><span>Serving homes across Chennai and nearby areas.</span></p></div></div></div></section><div class="wrap ownership-strip">${["Free report in 24 hours", "Itemized written price", "Installed in 10 working days", "Service after warranty"].map((t, i) => `<span><b>0${i + 1}</b>${esc(t)}</span>`).join("")}</div>

  <section class="section ownership-problem" id="about"><div class="wrap problem-layout"><div><p class="eyebrow">Why families hesitate</p><h2>A big decision.<br><span>Made with clear numbers.</span></h2></div><div><p class="large-copy">You want a smaller EB bill. You also want to know the system fits your home, and who will help if something goes wrong.</p><p>We start with what your family uses across the year, not one hot summer bill. You see the recommended size beside a smaller option, an itemized price and what you could still owe EB. Actual bills depend on usage, generation and applicable charges.</p><p class="problem-resolution">If you go ahead, the same team that explains your system size installs it and stays responsible for coordinating its care, including warranty claims and repairs after warranty.</p></div></div></section>

  <section class="section requirement-section" id="solutions"><div class="wrap"><div class="section-heading"><div><p class="eyebrow">One plan, three decisions</p><h2>Start with the question<br>that brought you here.</h2></div><p>High bills, an EV on the way or a house under construction. Different reasons to look at solar. One team that plans it, installs it and stays responsible for it.</p></div><div class="property-selector">${content.routes.map(([id, symbol, title, text, action]) => `<a href="${esc(routeHref(id))}" data-event="category" data-category="${id}" class="property-option"><span class="property-icon">${icon(symbol)}</span><span><strong>${title}</strong><small>${text}</small><span class="property-action">${action}</span></span>${icon()}</a>`).join("")}</div><p class="selection-note">Apartment associations, businesses and institutions can also <a href="/?property=other#contact">enquire for a feasibility review</a>.</p></div></section>

  <section class="section ownership-scope" id="services"><div class="wrap scope-layout"><div class="scope-intro"><p class="eyebrow">En Veetu Solar Plan · <span lang="ta">என் வீட்டு சோலார் பிளான்</span></p><h2>See the numbers before you buy.<br>Check them after.</h2><p>Get a free Solar Suitability Report within 24 hours of sharing the required details and completing any necessary free site inspection. No deposit. No obligation. Keep it even if you choose another installer.</p><div class="scope-boundary"><h3>What the report won’t do.</h3><p>It won’t promise a zero bill. It shows the likely range and what could change it, such as a new AC, an EV or a change in shade. If a larger system adds little value, we will say so.</p></div>${button("Get My Free Solar Report")}</div><ol class="ownership-list">${content.report.map(([title, text], i) => `<li><span class="ownership-number">0${i + 1}</span><div><h3>${title}</h3><p>${text}</p></div>${icon("check")}</li>`).join("")}</ol></div></section>

  <section class="section responsibility-section" id="why"><div class="wrap"><p class="eyebrow">Your Solar. Our Responsibility.</p><div class="section-heading"><h2>What you can<br>hold us to.</h2><p>If you install with us, these commitments go into your quotation and handover file. The warranty may expire. Our responsibility doesn’t.</p></div><div class="responsibility-grid">${content.commitments.map((r, i) => `<article><span class="phase-label">0${i + 1} / ${r.phase}</span><h3>${r.title}</h3><ul>${r.items.map((t) => `<li>${icon("check")}<span>${t}</span></li>`).join("")}</ul></article>`).join("")}</div></div></section>

  <section class="section engineering-section" id="engineering"><div class="wrap engineering-layout"><figure class="engineering-visual engineering-photo"><img src="/assets/engineering-detail-1536.webp" srcset="/assets/engineering-detail-768.webp 768w, /assets/engineering-detail-1536.webp 1536w" sizes="(max-width:800px) 100vw, 50vw" width="1536" height="1024" alt="AI-generated close-up illustrating a module clamp, mounting rail and protected cable route; not a documented Vishan Solar project" loading="lazy"><figcaption><span>The details make the difference.</span><strong>Planned. Installed. Checked.</strong></figcaption></figure><div><p class="eyebrow">Installation integrity</p><h2>Know what goes<br>onto your roof.</h2><div class="engineering-points">${content.engineering.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join("")}</div><p class="small">Equipment, structure and protection are named in your quote and checked against delivery before you release each payment.</p></div></div></section>

  <section class="section clear-process" id="process"><div class="wrap"><p class="eyebrow">How En Veetu Solar Plan works</p><h2>Start free.<br>Approve only when it fits.</h2><ol class="process-grid">${content.steps.map(([title, text], i) => `<li><span class="step-number">0${i + 1}</span><h3>${title}</h3><p>${text}</p></li>`).join("")}</ol><div class="timeline-note"><strong>Installation and grid activation are separate milestones.</strong><p>Government approvals and net metering follow the relevant authority’s schedule, and we update you on each. Self-funded payments are staged: 50% on order, 40% when materials reach your site and 10% after testing and handover.</p></div></div></section>

  ${d.projects.length >= 2 ? `<section class="section" id="projects"><div class="wrap"><h2>See how the work is planned and completed.</h2><div class="cards">${d.projects.map((p) => `<article><img src="${esc(p.image)}" alt="${esc(p.alt)}" width="${p.width}" height="${p.height}" loading="lazy"><h3>${esc(p.title)}</h3><p>${esc(p.category)} · ${esc(p.area)} · ${esc(p.capacity)}</p><p>${esc(p.objective)}</p><details data-project><summary>Project details</summary><p>${esc(p.engineering)} · ${esc(p.status)}</p></details></article>`).join("")}</div></div></section>` : `<aside class="project-prompt" id="projects" aria-label="Project information"><div class="wrap"><div><strong>Want to see work relevant to your roof?</strong><p>Ask our team what project information is available for your requirement.</p></div>${button("Request Project Information", "/#contact", "project", true)}</div></aside>`}

  <section class="section flagship-section"><div class="wrap flagship-layout"><div><p class="eyebrow">Years after installation</p><h2>If your inverter fails<br>in year seven.</h2><p class="flagship-tagline">The warranty may expire. Our responsibility doesn’t.</p></div><div><p>Call Vishan once. We check the fault and your coverage. If it is covered, we raise the claim and coordinate the manufacturer’s replacement. If coverage has ended, we explain the repair or replacement charges before any work begins, then coordinate it. Either way, you know who is following up.</p><a class="text-link" href="${esc(d.icpDestinations.residential)}" data-event="residential">See the full home solar plan${icon()}</a><p class="small">After warranty, applicable repair and replacement charges are payable by the customer. Manufacturer approvals, parts availability and third-party timelines remain subject to their terms.</p></div></div></section>

  <section class="section chennai-section" id="areas"><div class="wrap area-layout"><div><p class="eyebrow">Chennai, Tamil Nadu</p><h2>Homes across<br>Chennai.</h2><p>Independent houses, villas and new builds across Chennai and selected nearby areas. Share your location and we will confirm availability and whether a free site visit will help.</p></div><div class="area-tags">${d.serviceAreas.map((a) => `<span>${a}</span>`).join("")}<a href="/#contact" data-event="consultation">Check your location ${icon()}</a></div></div></section>

  <section class="section answer-section" id="faqs"><div class="wrap faq-layout"><div><p class="eyebrow">Questions homeowners ask</p><h2>Rooftop solar in Chennai,<br>answered plainly.</h2><p>From EB bills and subsidy to EVs and service after warranty, get a straight answer before you decide.</p><a class="text-link" href="tel:${d.contact.phone}" data-event="phone">Talk to Vishan Solar${icon()}</a></div><div class="faqs">${content.answers.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary><h3>${q}</h3><span aria-hidden="true">+</span></summary><p>${a}</p></details>`).join("")}<p class="small source-links">For current rules, refer to the <a href="https://pmsuryaghar.gov.in/" target="_blank" rel="noopener noreferrer">official PM Surya Ghar portal</a> and <a href="https://www.tnebltd.gov.in/usrp/" target="_blank" rel="noopener noreferrer">TNPDCL rooftop solar portal</a>. Eligibility and scheme rules can change.</p></div></div></section>

  ${leadForm("", true)}
  <section class="final-cta ownership-final"><div class="wrap"><p class="eyebrow" lang="ta">உங்கள் சோலார். எங்கள் பொறுப்பு.</p><h2>Your Solar.<br>Our Responsibility.</h2><p>Send your latest EB bill or terrace drawing.<br>Keep the report whether you install now, later or elsewhere.</p><div class="actions">${button("Get My Free Solar Report")}${button("Call Vishan Solar", `tel:${d.contact.phone}`, "phone", true)}${button("Chat on WhatsApp", d.contact.whatsapp, "whatsapp", true)}</div></div></section>`;
  return documentPage(TITLE, DESCRIPTION, "/", body);
}
module.exports = { renderHomepage, homepageSchema };
