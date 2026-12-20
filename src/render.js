const d = require("./site-data");
const { renderHomepage, homepageSchema } = require("./homepage");
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ],
  );
const paths = {
  home: '<path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-8h6v8"/>',
  building:
    '<path d="M5 21V3h14v18M3 21h18M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3"/>',
  shop: '<path d="M3 10h18l-2-7H5l-2 7Zm2 0v11h14V10M9 21v-7h6v7M3 10c0 4 5 4 6 0 0 4 6 4 6 0 1 4 6 4 6 0"/>',
  factory: '<path d="M3 21V9l7 4V9l7 4V3h4v18H3Zm3-4h1m4 0h1m4 0h1"/>',
  institution: '<path d="m2 8 10-5 10 5H2Zm2 13h16M6 11v7m6-7v7m6-7v7"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
};
const icon = (name = "arrow") =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.arrow}</svg>`;
function button(
  text,
  href = "/#contact",
  event = "consultation",
  secondary = false,
  extra = "",
) {
  return `<a class="button ${secondary ? "secondary" : ""}" href="${esc(href)}" data-event="${event}" ${extra}>${esc(text)}${icon()}</a>`;
}
const logo = () =>
  `<a class="brand" href="/" aria-label="Vishan Solar home"><img src="/assets/logo.webp" width="44" height="44" alt=""><span>VISHAN <b>SOLAR</b><small>YOUR COMPLETE SOLAR PARTNER</small></span></a>`;
function header() {
  return `<a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="wrap header-row">${logo()}<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="navigation">Menu <span aria-hidden="true">☰</span></button><nav id="navigation" aria-label="Main navigation">${[
    ["What We Do", "services"],
    ["How It Works", "process"],
    ["Why Vishan Solar", "why"],
    ["Projects", "projects"],
    ["Answers", "faqs"],
    ["Contact", "contact"],
  ]
    .map(([label, id]) => `<a href="/#${id}">${label}</a>`)
    .join(
      "",
    )}</nav>${button("Request a Solar Consultation", "/#contact", "consultation")}</div></header>`;
}
function field(name, label, control) {
  return `<div class="field"><label for="${name}">${label}</label>${control}<span id="${name}-error" class="error" data-error-for="${name}"></span></div>`;
}
function leadForm(property = "", isHomepage = false) {
  const input = (name, label, type, autocomplete, max) =>
    field(
      name,
      label,
      `<input id="${name}" name="${name}" type="${type}" autocomplete="${autocomplete}" maxlength="${max}" required aria-describedby="${name}-error">`,
    );
  return `<section class="section contact-section" id="contact"><div class="wrap contact-layout"><div><p class="eyebrow">Start with your property</p><h2>${isHomepage ? "Start with a clear assessment of your requirement." : "Find out what solar could mean for you."}</h2><p>${isHomepage ? "Tell us about your property, electricity usage and objective. Vishan Solar will review the initial information and explain whether a site survey or further feasibility discussion is the appropriate next step." : "Tell us about your roof and electricity usage. Our team will review your requirement and explain the appropriate next step."}</p><div class="contact-options"><a href="tel:${d.contact.phone}" data-event="phone"><small>Talk to a Solar Advisor</small>${d.contact.displayPhone}</a><a href="${d.contact.whatsapp}" data-event="whatsapp" target="_blank" rel="noopener noreferrer"><small>Prefer a conversation?</small>Chat on WhatsApp ${icon()}</a><a href="mailto:${d.contact.email}"><small>Email us</small>${d.contact.email}</a></div><p class="small">Existing customer? Choose “Existing customer/support” and describe how we can help. Please do not include bank details, identity documents or other sensitive information.</p></div><form id="leadForm" novalidate><h3>Request a Solar Consultation</h3><p class="small">Fields marked * are required.</p><div class="form-grid">${input("fullName", "Full name *", "text", "name", 80)}${input("phone", "Phone number *", "tel", "tel", 24)}${field("propertyType", "Customer / property type *", `<select id="propertyType" name="propertyType" required aria-describedby="propertyType-error"><option value="">Select your property</option>${d.propertyOptions.map(([v, l]) => `<option value="${v}" ${v === property ? "selected" : ""}>${l}</option>`).join("")}</select>`)}${input("location", "Chennai area / location *", "text", "address-level2", 255)}${field("billRange", "Approximate monthly electricity bill *", `<select id="billRange" name="billRange" required aria-describedby="billRange-help billRange-error"><option value="">Select a bill range</option>${d.billRanges.map((r) => `<option>${r}</option>`).join("")}</select><small id="billRange-help">For a two-month bill, use approximately half. For support, select the closest range.</small>`)}${field("message", "Message (optional)", `<textarea id="message" name="message" rows="3" maxlength="1500" aria-describedby="message-error"></textarea>`)}</div><div class="honey" aria-hidden="true"><label for="companyWebsite">Company website</label><input id="companyWebsite" name="companyWebsite" tabindex="-1" autocomplete="off"></div><p class="small">By submitting, you request contact from Vishan Solar about this enquiry. Read our <a href="/privacy/">Privacy Policy</a>.</p><button class="button submit" type="submit">Request a Solar Consultation${icon()}</button><p class="form-status" role="status" aria-live="polite" tabindex="-1"></p><div class="failure-options" hidden>${button("Call Our Team", `tel:${d.contact.phone}`, "phone", true)}${button("Chat on WhatsApp", d.contact.whatsapp, "whatsapp", true)}</div><noscript><p>The online form requires JavaScript. Please call ${d.contact.displayPhone} or use the WhatsApp link to send your enquiry.</p></noscript></form></div></section>`;
}
function footer() {
  return `<footer><div class="wrap footer-grid"><div>${logo()}<p>Rooftop solar design, installation, coordination and ongoing support in Chennai. One team to talk to throughout the journey.</p></div><div><h2>Solar solutions</h2>${d.categories.map((c) => `<a href="${esc(d.icpDestinations[c.id])}" data-event="category" data-category="${c.id}">${c.title}</a>`).join("")}</div><div><h2>Vishan Solar</h2><a href="/#services">What We Do</a><a href="/#process">How It Works</a><a href="/#why">Why Vishan Solar</a>${d.projects.length >= 2 ? '<a href="/#projects">Projects</a>' : ""}<a href="/#faqs">Answers</a><a href="/#contact">Contact</a><a href="/?property=support#contact">Existing customer support</a></div><div><h2>Here to help</h2><a href="tel:${d.contact.phone}" data-event="phone">${d.contact.displayPhone}</a><a href="mailto:${d.contact.email}">${d.contact.email}</a><a href="${d.contact.whatsapp}" data-event="whatsapp">Chat on WhatsApp</a><p>${d.contact.location}</p><a class="qr" href="${d.contact.whatsapp}" data-event="whatsapp"><img src="/assets/whatsapp-chat-qr.png" width="92" height="92" alt="Scan to chat with Vishan Solar on WhatsApp" loading="lazy"></a></div></div><div class="wrap footer-bottom"><span>© <span data-year>${new Date().getFullYear()}</span> Vishan Solar. All rights reserved.</span><div><a href="/privacy/">Privacy Policy</a><a href="/terms/">Terms & Conditions</a></div></div></footer><div class="mobile-contact" aria-label="Quick contact"><a href="tel:${d.contact.phone}" data-event="phone">Call an advisor</a><a href="${d.contact.whatsapp}" data-event="whatsapp">WhatsApp</a><a href="/#contact" data-event="consultation">Consultation ${icon()}</a></div>`;
}
function documentPage(title, description, path, body) {
  const canonical = `${d.contact.origin}${path}`;
  const schema =
    path === "/"
      ? homepageSchema(d)
      : {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: d.contact.name,
          url: d.contact.origin,
          logo: `${d.contact.origin}/assets/logo.webp`,
          telephone: d.contact.phone,
          email: d.contact.email,
          areaServed: { "@type": "City", name: "Chennai" },
        };
  return `<!DOCTYPE html><html lang="en-IN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${canonical}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:site_name" content="Vishan Solar"><meta property="og:image" content="${d.contact.origin}/assets/${path === "/" ? "chennai-terrace-1536.webp" : "vishan-solar-chennai-family-social-1200x630.webp"}"><meta property="og:image:alt" content="Illustrative rooftop solar scene"><meta property="og:image:width" content="${path === "/" ? "1536" : "1200"}"><meta property="og:image:height" content="${path === "/" ? "1024" : "630"}"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#13306E"><link rel="icon" href="/favicon.ico"><link rel="icon" href="/favicon-32x32.png" sizes="32x32"><link rel="icon" href="/favicon-16x16.png" sizes="16x16"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><link rel="preload" href="/assets/poppins-400.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/poppins-${path === "/" ? "600" : "700"}.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/site.css">${path === "/" ? '<script>if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("flow-motion");</script><link rel="stylesheet" href="/assets/homepage.css?v=flow-20260911"><link rel="stylesheet" href="/assets/hero-flow.css?v=flow-20260911"><script src="/assets/vendor/gsap.min.js" defer></script><script src="/assets/vendor/ScrollTrigger.min.js" defer></script><script src="/assets/hero-flow.js?v=flow-20260911" defer></script>' : ""}<script type="application/ld+json">${JSON.stringify(schema)}</script><script src="/assets/client-config.js" defer></script><script src="/assets/site.js?v=customer-design-20260910" defer></script></head><body${path === "/" ? ' class="homepage"' : ""}>${header()}<main id="main" tabindex="-1">${body}</main>${footer()}</body></html>`;
}
function homepage() {
  return renderHomepage({ d, esc, icon, button, leadForm, documentPage });
}
function residential() {
  const body = `<section class="section soft"><div class="wrap narrow"><p class="eyebrow">Residential rooftop solar · Chennai</p><h1>ZeroBill Solar System™</h1><p class="hero-subtitle">Your EB bill comes down. We take care of the rest.</p><p>A home-solar journey designed around your usage, sanctioned load and rooftop. One team coordinates survey, design, installation, applicable documentation, monitoring and post-installation support.</p>${button("Request a Home Solar Consultation", "/residential/#contact")}<p class="small">ZeroBill is our residential offer name, not a guarantee of a zero bill. Generation and bill reduction depend on site conditions, system design, consumption, tariff and fixed charges.</p></div></section><section class="section"><div class="wrap narrow"><h2>Begin with your bill and your roof.</h2><p>Share recent electricity bills and discuss roof access, shading, ownership permissions and future loads. A site survey reviews structure, mounting, waterproofing considerations, cable routes and electrical safety before a final design.</p><h2>A proposal with the details that matter.</h2><p>Review capacity, named equipment, expected generation assumptions, itemised cost, warranty coverage, exclusions and project responsibilities. Ask how seasonal generation and your consumption pattern affect the expected benefit.</p><h2>Subsidy and utility coordination.</h2><p>Subsidy eligibility depends on current PM Surya Ghar rules and consumer and system requirements. Vishan Solar assists with applicable documentation and net-meter coordination. Customers complete required identity, banking and consent steps; authority decisions and timelines cannot be guaranteed.</p><p>Verify current information on the <a href="https://pmsuryaghar.gov.in/">official PM Surya Ghar portal</a> and <a href="https://www.tnebltd.gov.in/usrp/">TNPDCL rooftop solar portal</a>.</p><h2>Understand financing before deciding.</h2><p>If financing is being considered, compare the total repayable amount, interest, fees and monthly instalments against your household budget. Availability and terms depend on the selected lender and applicant eligibility. Vishan Solar is not a lender.</p><h2>A property-specific savings assessment.</h2><p>A monthly bill alone cannot establish capacity, savings or payback. Request an assessment that includes tariff, sanctioned load, usable roof, shading, generation assumptions, fixed charges and any financing costs.</p><h2>Support after installation.</h2><p>Monitoring guidance, a clear handover and a direct point of contact help you understand your system. Maintenance scope and manufacturer warranty terms vary and must be stated in your proposal. A standard on-grid system does not provide power during a grid outage; discuss any backup requirement separately.</p></div></section>${leadForm("residential")}`;
  return documentPage(
    "Home Solar in Chennai | ZeroBill Solar System™ | Vishan Solar",
    "Explore residential rooftop solar with Vishan Solar in Chennai: bill analysis, design, installation, applicable subsidy guidance and ongoing support.",
    "/residential/",
    body,
  );
}
function legal(kind) {
  const privacy = kind === "privacy";
  const title = privacy ? "Privacy Policy" : "Terms & Conditions";
  const content = privacy
    ? `<h2>Your enquiry information</h2><p>The form collects your name, phone number, property type, location, approximate monthly electricity bill and optional message. Vishan Solar uses these details to review and respond to your enquiry. Please avoid including sensitive personal information in the message.</p><h2>How this website processes information</h2><p>Enquiries are sent through the website’s server endpoint to Vishan Solar’s configured Zoho CRM. The website retains campaign parameters, click identifiers, landing-page URL and referrer in browser storage to attribute enquiries.</p><p>This website uses Google Tag Manager and Meta Pixel. When configured on the server, Meta Conversions API receives a lead event after the CRM accepts an enquiry. This can include a hashed phone number, browser identifiers, IP address, browser information and source URL. Hashing does not make personal information anonymous.</p><h2>Your choices and requests</h2><p>You can contact Vishan Solar by phone or email instead of using the form. Browser settings can restrict cookies and local storage. For questions about your information, access, correction or deletion, contact <a href="mailto:${d.contact.email}">${d.contact.email}</a>. Contact us for information about applicable retention and handling practices.</p>`
    : `<h2>Website information</h2><p>This website provides general information and an enquiry route. It does not constitute a final design, quotation, financing approval or performance guarantee. The accepted project proposal and agreed terms define the actual equipment, scope, payment, schedule, service and warranty obligations.</p><h2>Property-specific assessment</h2><p>Capacity, cost, generation, savings and payback depend on the property, consumption, sanctioned load, roof, shadows, equipment, tariff, fixed charges and financing. ZeroBill Solar System™ is a residential offer name; a zero bill is not guaranteed.</p><h2>Independent authorities and providers</h2><p>Government scheme rules and eligibility may change. Utility and government approvals depend on the relevant authority. Financing depends on the selected lender and applicant. Manufacturer warranties vary by product and model. Vishan Solar provides coordination within the agreed scope and does not control these organisations’ decisions or timelines.</p><h2>Service enquiries</h2><p>Submission of an enquiry does not confirm project acceptance. Non-residential requirements are subject to feasibility and service-scope review. Contact <a href="mailto:${d.contact.email}">${d.contact.email}</a> to clarify the terms applicable to your project.</p>`;
  return documentPage(
    `${title} | Vishan Solar`,
    `${title} for the Vishan Solar website and enquiry form.`,
    `/${kind}/`,
    `<section class="section"><div class="wrap narrow"><p class="eyebrow">Vishan Solar</p><h1>${title}</h1><p class="small">Website notice · Updated 10 September 2026</p>${content}</div></section>`,
  );
}
module.exports = { homepage, residential, legal };
