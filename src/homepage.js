const content = require("./homepage-data");

function homepageSchema(d) {
  const base = d.contact.origin + "/";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": base + "#organization",
        name: d.contact.name,
        url: base,
        logo: base + "assets/logo.webp",
        telephone: d.contact.phone,
        email: d.contact.email,
        description:
          "Vishan Solar is a Chennai rooftop-solar company providing assessment, design, installation, agreed approval coordination, monitoring and post-installation support.",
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
        },
      },
      {
        "@type": "WebSite",
        "@id": base + "#website",
        url: base,
        name: d.contact.name,
        publisher: { "@id": base + "#organization" },
      },
      {
        "@type": "WebPage",
        "@id": base + "#webpage",
        url: base,
        name: "Rooftop Solar Company in Chennai | Vishan Solar",
        isPartOf: { "@id": base + "#website" },
        about: { "@id": base + "#organization" },
        mainEntity: { "@id": base + "#rooftop-solar-service" },
      },
      {
        "@type": "Service",
        "@id": base + "#rooftop-solar-service",
        name: "Rooftop solar assessment, design and installation",
        serviceType: "Rooftop solar services",
        provider: { "@id": base + "#organization" },
        areaServed: { "@type": "City", name: "Chennai" },
        description:
          "Assessment, design, installation and commissioning, with applicable approval coordination, monitoring and support as included in the agreed project proposal.",
      },
    ],
  };
}

function renderHomepage({ d, esc, icon, button, leadForm, documentPage }) {
  const enquiryHref = (id) =>
    id === "support" ? "/?property=support#contact" : d.icpDestinations[id];
  const body = `<section class="ownership-hero flow-hero" aria-label="Rooftop solar"><div class="flow-stage"><video class="flow-video" muted playsinline preload="auto" aria-hidden="true" tabindex="-1" poster="/assets/hero-flow-poster.webp" data-src="/assets/hero-flow.mp4"></video><div class="wrap ownership-hero-grid"><div class="ownership-hero-copy"><p class="eyebrow">Rooftop solar company in Chennai</p><h1>A plan for lower EB bills.<br><em>One team to call.</em></h1><p class="hero-description">Know what solar could save, what’s included and who takes responsibility — from design and installation to agreed activation coordination and support.</p><ul class="hero-quality" aria-label="Our service approach"><li>${icon("check")}Understand your savings potential</li><li>${icon("check")}Choose with clarity</li><li>${icon("check")}Know who to call</li></ul><div class="actions">${button("Request a Solar Consultation")}${button("See How We Work", "/#process", "process", true)}</div><p class="hero-service-line"><span class="tamil-note" lang="ta">சோலார் பற்றி பேசலாம்.</span><span>Serving Chennai and selected nearby areas.</span></p></div></div></div></section><div class="wrap ownership-strip">${["Assess and design", "Install and commission", "Coordinate applicable approvals", "Monitor and support"].map((t, i) => `<span><b>0${i + 1}</b>${esc(t)}</span>`).join("")}</div>

  <section class="section ownership-problem" id="about"><div class="wrap problem-layout"><div><p class="eyebrow">What changes for you</p><h2>Less guesswork.<br><span>More confidence in your decision.</span></h2></div><div><p class="large-copy">You want a smaller EB bill. You also want to know the investment makes sense.</p><p>Start with what your roof and electricity usage can realistically support. We explain the proposed capacity, generation assumptions, costs and exclusions so you can weigh the decision. Actual bill reduction depends on your usage, roof, tariff and fixed charges.</p><p class="problem-resolution">One team coordinates the agreed work and stays your point of contact after installation — so you know who to call when something needs attention.</p></div></div></section>

  <section class="section ownership-scope" id="services"><div class="wrap scope-layout"><div class="scope-intro"><p class="eyebrow">One accountable team, before and after</p><h2>Your next step.<br>Already thought through.</h2><p>You should know what happens next without having to coordinate every part yourself. Your agreed scope gives you one team to contact throughout.</p><div class="scope-boundary"><h3>Clear scope. Clear boundaries.</h3><p>Your proposal defines the included work and coordination. Customers provide required information and permissions. Government, utility, lender and manufacturer decisions remain with those organisations.</p></div></div><ol class="ownership-list">${content.ownership.map(([title, text], i) => `<li><span class="ownership-number">0${i + 1}</span><div><h3>${title}</h3><p>${text}</p></div>${icon("check")}</li>`).join("")}</ol></div></section>

  <section class="section responsibility-section" id="why"><div class="wrap"><p class="eyebrow">Confidence at every step</p><div class="section-heading"><h2>What peace of mind<br>looks like in practice.</h2><p>Know what you are paying for, where your project stands and who to contact when you need help.</p></div><div class="responsibility-grid">${content.responsibility.map((r, i) => `<article><span class="phase-label">0${i + 1} / ${r.phase}</span><h3>${r.title}</h3><ul>${r.items.map((t) => `<li>${icon("check")}<span>${t}</span></li>`).join("")}</ul></article>`).join("")}</div></div></section>

  <section class="section requirement-section" id="solutions"><div class="wrap"><div class="section-heading"><div><p class="eyebrow">Every roof starts with a conversation</p><h2>What do you want<br>your roof to do for you?</h2></div><p>A lower household bill, reduced common-area costs or better control of business electricity spend — start with your property and the outcome you have in mind. Feasibility comes first.</p></div><div class="property-selector">${content.selector.map(([id, symbol, title, text]) => `<a href="${esc(enquiryHref(id))}" data-event="category" data-category="${id}" class="property-option"><span class="property-icon">${icon(symbol)}</span><span><strong>${title}</strong><small>${text}</small><span class="property-action">${id === "residential" ? "Explore the residential solution" : "Start an enquiry"}</span></span>${icon()}</a>`).join("")}</div><p class="selection-note">Apartment, institutional and industrial requirements are reviewed for feasibility and service scope before project acceptance.</p></div></section>

  <section class="section engineering-section" id="engineering"><div class="wrap engineering-layout"><figure class="engineering-visual engineering-photo"><img src="/assets/engineering-detail-1536.webp" srcset="/assets/engineering-detail-768.webp 768w, /assets/engineering-detail-1536.webp 1536w" sizes="(max-width:800px) 100vw, 50vw" width="1536" height="1024" alt="AI-generated close-up illustrating a module clamp, mounting rail and protected cable route; not a documented Vishan Solar project" loading="lazy"><figcaption><span>The details make the difference.</span><strong>Planned. Installed. Checked.</strong></figcaption></figure><div><p class="eyebrow">Built around your everyday needs</p><h2>Designed for the roof<br>you actually have.</h2><div class="engineering-points">${content.engineering.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join("")}</div><p class="small">Equipment, protection, mounting and maintenance requirements are selected for the site and stated in the final proposal.</p></div></div></section>

  <section class="section clear-process" id="process"><div class="wrap"><p class="eyebrow">Know the next step</p><h2>Know what happens<br>before you say yes.</h2><ol class="process-grid">${content.steps.map(([title, text], i) => `<li><span class="step-number">0${i + 1}</span><h3>${title}</h3><p>${text}</p></li>`).join("")}</ol><div class="timeline-note"><strong>Installation and activation are different milestones.</strong><p>Physical work follows the agreed project schedule. Utility approval and net-meter steps follow the relevant authority’s process. Monitoring and support continue after commissioning.</p></div></div></section>

  ${d.projects.length >= 2 ? `<section class="section" id="projects"><div class="wrap"><h2>See how the work is planned and completed.</h2><div class="cards">${d.projects.map((p) => `<article><img src="${esc(p.image)}" alt="${esc(p.alt)}" width="${p.width}" height="${p.height}" loading="lazy"><h3>${esc(p.title)}</h3><p>${esc(p.category)} · ${esc(p.area)} · ${esc(p.capacity)}</p><p>${esc(p.objective)}</p><details data-project><summary>Project details</summary><p>${esc(p.engineering)} · ${esc(p.status)}</p></details></article>`).join("")}</div></div></section>` : `<aside class="project-prompt" id="projects" aria-label="Project information"><div class="wrap"><div><strong>Want to review work relevant to your roof?</strong><p>Ask our team what project information is available for your requirement.</p></div>${button("Request Project Information", "/#contact", "project", true)}</div></aside>`}

  <section class="section flagship-section"><div class="wrap flagship-layout"><div><p class="eyebrow">Vishan Solar flagship residential offer</p><h2>Explore the<br>ZeroBill Solar System™</h2><p class="flagship-tagline">Your EB Bill Comes Down. We Take Care of the Rest.</p></div><div><p>A structured residential rooftop-solar journey for eligible Chennai homeowners, covering bill review, site assessment, design, installation, applicable subsidy and net-meter coordination, monitoring and continuing support.</p><a class="text-link" href="${esc(d.icpDestinations.residential)}" data-event="residential">Explore the Residential Solution${icon()}</a><p class="small">Final capacity, generation, bill reduction, savings, subsidy eligibility and payback depend on electricity usage, sanctioned load, roof conditions, shading, equipment, tariff, fixed charges, financing and applicable scheme rules.</p></div></div></section>

  <section class="section chennai-section" id="areas"><div class="wrap area-layout"><div><p class="eyebrow">Chennai, Tamil Nadu, India</p><h2>Different roofs.<br>Our Chennai.</h2><p>A home terrace, an apartment’s common meter or a business with daytime loads — the conversation starts with how you use electricity. Vishan Solar serves suitable rooftop-solar projects in Chennai and selected nearby areas. We confirm feasibility, scope and availability after reviewing your requirement.</p></div><div class="area-tags">${d.serviceAreas.map((a) => `<span>${a}</span>`).join("")}<a href="/#contact" data-event="consultation">Check your location ${icon()}</a></div></div></section>

  <section class="section answer-section" id="faqs"><div class="wrap faq-layout"><div><p class="eyebrow">The questions we start with</p><h2>Answers to common<br>rooftop solar questions.</h2><p>From EB bills to net meters, get a plain answer before you decide.</p><a class="text-link" href="tel:${d.contact.phone}" data-event="phone">Talk to Vishan Solar${icon()}</a></div><div class="faqs">${content.answers.map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary><h3>${q}</h3><span aria-hidden="true">+</span></summary><p>${a}</p></details>`).join("")}<p class="small source-links">For current rules, refer to the <a href="https://pmsuryaghar.gov.in/" target="_blank" rel="noopener noreferrer">official PM Surya Ghar portal</a> and <a href="https://www.tnebltd.gov.in/usrp/" target="_blank" rel="noopener noreferrer">TNPDCL rooftop solar portal</a>. Eligibility and scheme rules can change.</p></div></div></section>

  ${leadForm("", true)}
  <section class="final-cta ownership-final"><div class="wrap"><p class="eyebrow">Your questions are a good place to start</p><h2>Let’s see what solar<br>could change for you.</h2><p>Bring your latest EB bill and your questions.<br>Understand your options before you commit.</p><div class="actions">${button("Request a Solar Consultation")}${button("Call Vishan Solar", `tel:${d.contact.phone}`, "phone", true)}${button("Chat on WhatsApp", d.contact.whatsapp, "whatsapp", true)}</div></div></section>`;
  return documentPage(
    "Rooftop Solar Company in Chennai | Vishan Solar",
    "Vishan Solar assesses, designs and installs rooftop solar in Chennai, with one accountable team for agreed approval coordination, monitoring and ongoing support.",
    "/",
    body,
  );
}
module.exports = { renderHomepage, homepageSchema };
