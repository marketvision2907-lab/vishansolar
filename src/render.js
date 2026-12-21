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
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  car: '<path d="M5 17h14M6 17v2m12-2v2M4 13l2-5h12l2 5v4H4v-4Zm3 1h1m8 0h1"/>',
  plan: '<path d="M4 4h16v16H4zM4 10h9v10M13 4v4m4 4h3"/>',
  doc: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6m-6 4h6"/>',
  rupee: '<path d="M7 4h10M7 8.5h10M7 4c6.5 0 6.5 9 0 9h-1l8 8"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/>',
  folder: '<path d="M3 6h7l2 2h9v11H3z"/>',
  shield: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"/>',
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
  `<a class="brand" href="/" aria-label="Vishan Solar home"><img src="/assets/logo.webp" width="30" height="30" alt=""><span>Vishan <b>Solar</b></span></a>`;
function header() {
  return `<a class="skip" href="#main">Skip to content</a><div class="ribbon">Free Solar Suitability Report within 24 hours. No deposit, no obligation. <a href="/#contact" data-event="consultation">Get yours</a></div><header class="site-header"><div class="header-row">${logo()}<nav id="navigation" aria-label="Main navigation">${[
    ["Your Plan", "solutions"],
    ["Free Report", "services"],
    ["Our Promise", "why"],
    ["How It Works", "process"],
    ["Answers", "faqs"],
    ["Contact", "contact"],
  ]
    .map(([label, id]) => `<a href="/#${id}">${label}</a>`)
    .join(
      "",
    )}</nav><div class="header-actions"><a class="button secondary call" href="tel:${d.contact.phone}" data-event="phone">Call us</a>${button("Free report", "/#contact", "consultation")}<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="navigation" aria-label="Menu">Menu <span aria-hidden="true">☰</span></button></div></div></header>`;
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
  return `<section class="section contact-section" id="contact"><div class="wrap contact-layout"><div><p class="eyebrow">Start with your bill or drawing</p><h2>${isHomepage ? "Get your free Solar Suitability Report." : "Get your free En Veetu Solar Plan report."}</h2><p>Share a few details. An advisor will call to confirm what we need, usually your latest EB bill or terrace drawing, and whether a free site visit will help. Your report is due within 24 hours once that is complete. No deposit and no obligation.</p><div class="contact-options"><a href="tel:${d.contact.phone}" data-event="phone"><small>Talk to a Solar Advisor</small>${d.contact.displayPhone}</a><a href="${d.contact.whatsapp}" data-event="whatsapp" target="_blank" rel="noopener noreferrer"><small>Prefer a conversation?</small>Chat on WhatsApp ${icon()}</a><a href="mailto:${d.contact.email}"><small>Email us</small>${d.contact.email}</a></div><p class="small">Existing customer? Choose “Existing customer/support” and describe how we can help. Please do not include bank details, identity documents or other sensitive information.</p></div><form id="leadForm" novalidate><h3>Request a Solar Consultation</h3><p class="small">Fields marked * are required.</p><div class="form-grid">${input("fullName", "Full name *", "text", "name", 80)}${input("phone", "Phone number *", "tel", "tel", 24)}${field("propertyType", "Customer / property type *", `<select id="propertyType" name="propertyType" required aria-describedby="propertyType-error"><option value="">Select your property</option>${d.propertyOptions.map(([v, l]) => `<option value="${v}" ${v === property ? "selected" : ""}>${l}</option>`).join("")}</select>`)}${input("location", "Chennai area / location *", "text", "address-level2", 255)}${field("billRange", "Approximate monthly electricity bill *", `<select id="billRange" name="billRange" required aria-describedby="billRange-help billRange-error"><option value="">Select a bill range</option>${d.billRanges.map((r) => `<option>${r}</option>`).join("")}</select><small id="billRange-help">For a two-month bill, use approximately half. For support, select the closest range.</small>`)}${field("message", "Message (optional)", `<textarea id="message" name="message" rows="3" maxlength="1500" aria-describedby="message-error"></textarea>`)}</div><div class="honey" aria-hidden="true"><label for="companyWebsite">Company website</label><input id="companyWebsite" name="companyWebsite" tabindex="-1" autocomplete="off"></div><p class="small">By submitting, you request contact from Vishan Solar about this enquiry. Read our <a href="/privacy/">Privacy Policy</a>.</p><button class="button submit" type="submit">Request a Solar Consultation${icon()}</button><p class="form-status" role="status" aria-live="polite" tabindex="-1"></p><div class="failure-options" hidden>${button("Call Our Team", `tel:${d.contact.phone}`, "phone", true)}${button("Chat on WhatsApp", d.contact.whatsapp, "whatsapp", true)}</div><noscript><p>The online form requires JavaScript. Please call ${d.contact.displayPhone} or use the WhatsApp link to send your enquiry.</p></noscript></form></div></section>`;
}
function footer() {
  return `<footer><div class="wrap footer-grid"><div>${logo()}<p>Rooftop solar for Chennai homes, planned around how your family uses electricity, with one team to call even after the warranty ends.</p></div><div><h2>Solar solutions</h2>${d.categories.map((c) => `<a href="${esc(d.icpDestinations[c.id])}" data-event="category" data-category="${c.id}">${c.title}</a>`).join("")}</div><div><h2>Vishan Solar</h2><a href="/#solutions">Your Plan</a><a href="/#services">Free Solar Report</a><a href="/#why">Our Promise</a><a href="/#process">How It Works</a>${d.projects.length >= 2 ? '<a href="/#projects">Projects</a>' : ""}<a href="/#faqs">Answers</a><a href="/choose-solar-installer-chennai/">Installer checklist</a><a href="/#contact">Contact</a><a href="/?property=support#contact">Existing customer support</a></div><div><h2>Here to help</h2><a href="tel:${d.contact.phone}" data-event="phone">${d.contact.displayPhone}</a><a href="mailto:${d.contact.email}">${d.contact.email}</a><a href="${d.contact.whatsapp}" data-event="whatsapp">Chat on WhatsApp</a><p>${d.contact.location}</p><a class="qr" href="${d.contact.whatsapp}" data-event="whatsapp"><img src="/assets/whatsapp-chat-qr.png" width="92" height="92" alt="Scan to chat with Vishan Solar on WhatsApp" loading="lazy"></a></div></div><div class="wrap footer-bottom"><span>© <span data-year>${new Date().getFullYear()}</span> Vishan Solar. All rights reserved.</span><div><a href="/privacy/">Privacy Policy</a><a href="/terms/">Terms & Conditions</a></div></div></footer><div class="mobile-contact" aria-label="Quick contact"><a href="tel:${d.contact.phone}" data-event="phone">Call an advisor</a><a href="${d.contact.whatsapp}" data-event="whatsapp">WhatsApp</a><a href="/#contact" data-event="consultation">Free report ${icon()}</a></div>`;
}
function documentPage(title, description, path, body) {
  const canonical = `${d.contact.origin}${path}`;
  const org = {
    "@type": "Organization",
    "@id": `${d.contact.origin}/#organization`,
    name: d.contact.name,
    url: `${d.contact.origin}/`,
    logo: `${d.contact.origin}/assets/logo.webp`,
    telephone: d.contact.phone,
    email: d.contact.email,
    areaServed: { "@type": "City", name: "Chennai" },
  };
  const schema =
    path === "/"
      ? homepageSchema(d)
      : {
          "@context": "https://schema.org",
          "@graph": [
            org,
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${d.contact.origin}/` },
                { "@type": "ListItem", position: 2, name: title.split(" | ")[0], item: canonical },
              ],
            },
            ...(path === "/residential/"
              ? [
                  {
                    "@type": "Service",
                    name: "En Veetu Solar Plan",
                    alternateName: "என் வீட்டு சோலார் பிளான்",
                    serviceType: "Residential rooftop solar installation",
                    provider: { "@id": `${d.contact.origin}/#organization` },
                    areaServed: { "@type": "City", name: "Chennai" },
                    url: canonical,
                    description,
                    offers: {
                      "@type": "Offer",
                      name: "Free Solar Suitability Report",
                      price: "0",
                      priceCurrency: "INR",
                      url: `${canonical}#contact`,
                    },
                  },
                ]
              : []),
            ...(path === GUIDE_PATH
              ? [
                  {
                    "@type": "Article",
                    headline: title.split(" | ")[0],
                    description,
                    url: canonical,
                    inLanguage: "en-IN",
                    dateModified: "2026-12-21",
                    author: { "@id": `${d.contact.origin}/#organization` },
                    publisher: { "@id": `${d.contact.origin}/#organization` },
                    mainEntityOfPage: canonical,
                  },
                ]
              : []),
          ],
        };
  return `<!DOCTYPE html><html lang="en-IN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${canonical}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:site_name" content="Vishan Solar"><meta property="og:locale" content="en_IN"><meta property="og:image" content="${d.contact.origin}/assets/${path === "/" ? "chennai-terrace-1536.webp" : "vishan-solar-chennai-family-social-1200x630.webp"}"><meta property="og:image:alt" content="Illustrative rooftop solar on a Chennai home"><meta property="og:image:width" content="${path === "/" ? "1536" : "1200"}"><meta property="og:image:height" content="${path === "/" ? "1024" : "630"}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${d.contact.origin}/assets/${path === "/" ? "chennai-terrace-1536.webp" : "vishan-solar-chennai-family-social-1200x630.webp"}"><meta name="theme-color" content="#ffffff"><link rel="icon" href="/favicon.ico"><link rel="icon" href="/favicon-32x32.png" sizes="32x32"><link rel="icon" href="/favicon-16x16.png" sizes="16x16"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><script>document.documentElement.classList.add("js")</script>${path === "/" ? '<link rel="preload" as="image" href="/assets/hero-bg-poster.webp" media="(min-width: 735px)" fetchpriority="high"><link rel="preload" as="image" href="/assets/hero-bg-mobile-poster.webp" media="(max-width: 734px)" fetchpriority="high">' : ""}<link rel="stylesheet" href="/assets/site.css?v=research-20261221"><script src="/assets/vs.js?v=hero-20261221" defer></script><script type="application/ld+json">${JSON.stringify(schema)}</script><script src="/assets/client-config.js" defer></script><script src="/assets/site.js?v=customer-design-20260910" defer></script></head><body${path === "/" ? ' class="homepage"' : ""}>${header()}<main id="main" tabindex="-1">${body}</main>${footer()}</body></html>`;
}
function homepage() {
  return renderHomepage({ d, esc, icon, button, leadForm, documentPage });
}
function residential() {
  const row = (cells) => `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
  const body = `<section class="page-hero"><div class="wrap"><p class="eyebrow">Residential rooftop solar · Chennai</p><h1 class="headline-xl">En Veetu Solar Plan</h1><p class="lede"><span lang="ta">என் வீட்டு சோலார் பிளான்</span> · <b>Your Solar. Our Responsibility.</b></p><p class="lede" style="margin-top:12px">How much solar does your home really need? Send us your EB bill or terrace drawing. We will show you the size that fits, what it could cost, what you could still pay on your EB bill and when waiting makes more sense.</p><div class="actions">${button("Get my free solar report", "/residential/#contact")}${button("Call Vishan Solar", `tel:${d.contact.phone}`, "phone", true)}</div><p class="small" style="margin-top:20px">Free Solar Suitability Report within 24 hours of sharing the required details and completing any necessary free site inspection. No deposit. No obligation. Keep it even if you choose another installer.</p>${d.schemeNotice ? `<p class="scheme-note"><b>Subsidy update · ${d.schemeNotice.date}</b> ${d.schemeNotice.text} <a href="${d.schemeNotice.source}" target="_blank" rel="noopener noreferrer">Official portal</a></p>` : ""}</div><figure class="hero-media"><img src="/assets/vishan-solar-chennai-family-hero-1600.webp" srcset="/assets/vishan-solar-chennai-family-hero-768.webp 768w, /assets/vishan-solar-chennai-family-hero-1024.webp 1024w, /assets/vishan-solar-chennai-family-hero-1600.webp 1600w" sizes="(max-width:734px) 100vw, 1260px" width="1600" height="900" alt="Illustrative image of a Chennai family beside rooftop solar panels" fetchpriority="high"></figure></section><section class="section prose"><div class="wrap-text"><h2>Start with the question that brought you here.</h2><div class="table-scroll"><table><thead><tr><th>Your decision</th><th>Send us</th><th>What you’ll learn</th></tr></thead><tbody>${row(["My EB bill keeps climbing.", "One recent bill to start.", "What you could still owe each billing cycle, and whether a smaller system would be enough."])}${row(["I’m getting an EV.", "Your bill, weekly kilometres and usual charging location.", "What the car adds at home, and whether to buy extra panels now or leave room for later."])}${row(["My home is under construction.", "A terrace drawing and your builder’s next decision date.", "A marked plan to give your builder showing what to reserve now and what can wait."])}</tbody></table></div><h2>What the free report includes.</h2><p>A recommendation to install now, prepare for later or wait, with the reasons and what would change the advice. The recommended size beside a practical smaller option. An itemized price with GST and outside fees, and any potential subsidy shown separately. For a loan, EMI plus the remaining EB bill compared with what you pay today. One note on anything specific to your roof, such as tanks, trees or access for cleaning.</p><p>A zero bill is not promised. Actual bills depend on usage, generation and applicable charges. A partial first billing cycle is not treated as a full-year result.</p><h2>What comes with installation.</h2><ul class="check-list"><li><strong>Design and equipment approval.</strong> Layout, panel capacity, inverter rating, models, structure, wiring, earthing and safety provisions reviewed before procurement.</li><li><strong>Installation and handover.</strong> Tested, explained and handed over with one folder: your original estimate, models and serial numbers, commissioning record, warranty dates and service contact.</li><li><strong>Subsidy and net metering.</strong> Applications, documents and coordination at no extra service charge. Official fees are shown in the quote. Approvals, subsidy amounts and timing depend on the authorities.</li><li><strong>Financing assistance.</strong> Help with applicable solar financing schemes and the loan paperwork. The lender decides approval, amount, rate and terms.</li><li><strong>First-year care.</strong> Two complimentary panel cleaning visits and one year of proactive monitoring for compatible connected systems.</li><li><strong>Long-term support.</strong> Five years of installation workmanship protection and lifetime service coordination, including manufacturer follow-up.</li></ul><h2>Four commitments you can hold us to.</h2><ul class="check-list"><li><strong>1. A written price for the agreed work.</strong> An itemized quote before booking. No surprise charges for the agreed scope; any change needs your written approval first.</li><li><strong>2. Installation within 10 working days.</strong> Once the order is confirmed, the 50% advance is received and the site is ready. Government approvals and net-metering delays are excluded and updated separately. If Vishan causes the delay, you automatically receive two extra cleaning visits and a sixth year of workmanship protection.</li><li><strong>3. Five years of workmanship protection.</strong> We correct covered defects in mounting, structure installation, wiring and earthing. Panels and inverters carry the manufacturer’s terms for the selected model. Eligible PM Surya Ghar installations include the scheme’s five-year maintenance and warranty obligations in writing.</li><li><strong>4. A response within 24 hours.</strong> Report an issue once. We acknowledge it, give you a ticket reference and begin troubleshooting within 24 hours, and arrange a site visit within 48 hours if needed. The ticket stays open until we confirm the outcome with you.</li></ul><h2>Years later, you still have one number to call.</h2><p>If the inverter fails, Vishan opens a ticket, works with the manufacturer and follows through to resolution. We continue coordinating after warranty expiry. After warranty, you pay applicable repair or replacement charges, explained before work begins.</p><h2>Payments, staged against progress.</h2><p>The report is free. For a self-funded installation: 50% when you confirm the order, 40% when materials are delivered to your site and 10% after installation, testing and handover. Before each payment we check together that the equipment and work match the approved quote. For financed installations, lender disbursement stages are confirmed in writing before procurement.</p><h2>Bring your first full EB bill back.</h2><p>Keep the estimate. After activation, share your first complete EB bill and we will show you how to check the result against the original plan. If something looks wrong, we help you work out whether your use changed, the bill covers different dates or the system needs attention.</p><p>Verify current scheme rules on the <a href="https://pmsuryaghar.gov.in/">official PM Surya Ghar portal</a> and <a href="https://www.tnebltd.gov.in/usrp/">TNPDCL rooftop solar portal</a>.</p></div></section>${leadForm("residential")}`;
  return documentPage(
    "Home Rooftop Solar in Chennai | En Veetu Solar Plan | Vishan Solar",
    "En Veetu Solar Plan: a free Solar Suitability Report for Chennai homes, a written price, installation in 10 working days and one team to call after warranty.",
    "/residential/",
    body,
  );
}
const GUIDE_PATH = "/choose-solar-installer-chennai/";
function guide() {
  const stages = [
    [
      "Before the quote",
      [
        ["Did they look at a full year of your usage?", "One summer bill makes almost every home look like it needs a bigger system. Ask what months they used and how they allowed for a new AC, an EV or a family change."],
        ["Did they show you a smaller option?", "A good installer explains what the extra capacity actually buys. If every option is the largest one your roof allows, ask why."],
        ["Did someone review your roof?", "Water tanks, stair rooms, neighbouring buildings and the path for cleaning all change the design. Ask what they checked and what they assumed."],
      ],
    ],
    [
      "The written price",
      [
        ["Are the panel and inverter models named?", "“Tier-1 panels” and “branded inverter” are categories, not products. The quote should name the make and model you will receive."],
        ["Is everything else itemized?", "Mounting structure and its height, wiring, earthing, lightning and surge protection, GST, net-meter and official fees, and what is excluded."],
        ["Is the subsidy shown separately?", "Subsidy is decided by the authorities. A quote that only shows a price after subsidy hides what you pay if the claim is delayed or rejected."],
      ],
    ],
    [
      "Promises worth testing",
      [
        ["“Your EB bill will be zero.”", "Fixed charges remain, usage changes and generation varies by season. Ask for an expected range for your bill, in writing."],
        ["“Subsidy in your account within days.”", "Nobody but the authorities controls that timeline. Ask what they file, when, and how they will keep you updated."],
        ["“Installed in a day.”", "Ask when the net meter will be working, because that is when your savings start. Then ask what happens if they miss the date."],
      ],
    ],
    [
      "Payment and paperwork",
      [
        ["Are payments tied to progress?", "Staged payments linked to delivery, installation and handover protect you better than paying everything upfront."],
        ["Will you get a handover file?", "Serial numbers, test records, warranty dates, cleaning schedule and a service contact. You will need these years later."],
      ],
    ],
    [
      "After the warranty",
      [
        ["Who do you call in year seven?", "Panel and inverter warranties come from manufacturers. Ask who logs the fault, who deals with the manufacturer and how quickly someone responds, in writing."],
        ["Can they show local work?", "Ask for homes near you that you can see or call. Review counts and “#1” labels are easy to claim and hard to check."],
      ],
    ],
  ];
  let n = 0;
  const body = `<section class="page-hero"><div class="wrap"><p class="eyebrow">Buyer’s checklist · Chennai</p><h1 class="headline-xl">How to choose a rooftop solar installer in Chennai.</h1><p class="lede">Thirteen questions to ask any installer before you pay, including us. <b>Take them to every quote you compare.</b></p><div class="actions">${button("Get my free solar report")}${button("Chat on WhatsApp", d.contact.whatsapp, "whatsapp", true)}</div></div></section><section class="section prose checklist"><div class="wrap-text">${stages
    .map(
      ([stage, items]) =>
        `<h2>${stage}</h2><ol start="${n + 1}">${items
          .map(([q, a]) => {
            n += 1;
            return `<li><h3>${q}</h3><p>${a}</p></li>`;
          })
          .join("")}</ol>`,
    )
    .join(
      "",
    )}<h2>How Vishan Solar answers these</h2><p>Every quote names the panel and inverter models and itemizes the structure, wiring, earthing, GST and official fees, with any potential subsidy shown separately. You see the recommended size beside a smaller option and an expected range for what you could still pay on your EB bill. <b>We do not promise a zero bill.</b></p><p>Installation is committed within 10 working days of order, 50% advance and site readiness, with net metering tracked separately. Payments are staged at 50% on order, 40% on delivery and 10% after handover. After commissioning, one call to us starts troubleshooting within 24 hours, including after the warranty ends. <a href="/#why">See our written commitments</a>.</p><p class="small">This checklist is general guidance, not legal or financial advice. Scheme rules, approvals and timelines depend on the relevant authorities. Check the <a href="https://pmsuryaghar.gov.in/" target="_blank" rel="noopener noreferrer">official PM Surya Ghar portal</a> for current subsidy status.</p></div></section><section class="section dark navy-bg center final-cta"><div class="wrap"><h2 class="headline-l">Compare us with the same questions.</h2><p class="lede">Get a free Solar Suitability Report within 24 hours of sharing your details and any needed free site visit. <b>Keep it even if you choose another installer.</b></p><div class="actions">${button("Get my free solar report")}${button("Call Vishan Solar", `tel:${d.contact.phone}`, "phone", true)}</div></div></section>`;
  return documentPage(
    "How to Choose a Rooftop Solar Installer in Chennai | Vishan Solar",
    "Thirteen questions to ask any rooftop solar installer in Chennai before you pay: written price, named models, subsidy, net-meter timeline, payments and service after warranty.",
    GUIDE_PATH,
    body,
  );
}
function legal(kind) {
  const privacy = kind === "privacy";
  const title = privacy ? "Privacy Policy" : "Terms & Conditions";
  const content = privacy
    ? `<h2>Your enquiry information</h2><p>The form collects your name, phone number, property type, location, approximate monthly electricity bill and optional message. Vishan Solar uses these details to review and respond to your enquiry. Please avoid including sensitive personal information in the message.</p><h2>How this website processes information</h2><p>Enquiries are sent through the website’s server endpoint to Vishan Solar’s configured Zoho CRM. The website retains campaign parameters, click identifiers, landing-page URL and referrer in browser storage to attribute enquiries.</p><p>This website uses Google Tag Manager and Meta Pixel. When configured on the server, Meta Conversions API receives a lead event after the CRM accepts an enquiry. This can include a hashed phone number, browser identifiers, IP address, browser information and source URL. Hashing does not make personal information anonymous.</p><h2>Your choices and requests</h2><p>You can contact Vishan Solar by phone or email instead of using the form. Browser settings can restrict cookies and local storage. For questions about your information, access, correction or deletion, contact <a href="mailto:${d.contact.email}">${d.contact.email}</a>. Contact us for information about applicable retention and handling practices.</p>`
    : `<h2>Website information</h2><p>This website provides general information and an enquiry route. It does not constitute a final design, quotation, financing approval or performance guarantee. The accepted project proposal and agreed terms define the actual equipment, scope, payment, schedule, service and warranty obligations.</p><h2>Property-specific assessment</h2><p>Capacity, cost, generation, savings and payback depend on the property, consumption, sanctioned load, roof, shadows, equipment, tariff, fixed charges and financing. En Veetu Solar Plan is a residential offer name; a zero bill is not guaranteed. Commitments such as installation timelines, workmanship protection and service response times apply as written in the accepted quotation.</p><h2>Independent authorities and providers</h2><p>Government scheme rules and eligibility may change. Utility and government approvals depend on the relevant authority. Financing depends on the selected lender and applicant. Manufacturer warranties vary by product and model. Vishan Solar provides coordination within the agreed scope and does not control these organisations’ decisions or timelines.</p><h2>Service enquiries</h2><p>Submission of an enquiry does not confirm project acceptance. Non-residential requirements are subject to feasibility and service-scope review. Contact <a href="mailto:${d.contact.email}">${d.contact.email}</a> to clarify the terms applicable to your project.</p>`;
  return documentPage(
    `${title} | Vishan Solar`,
    `${title} for the Vishan Solar website and enquiry form.`,
    `/${kind}/`,
    `<section class="section prose legal"><div class="wrap-text"><p class="eyebrow">Vishan Solar</p><h1 class="headline-l">${title}</h1><p class="small">Website notice · Updated ${privacy ? "10 September 2026" : "20 December 2026"}</p>${content}</div></section>`,
  );
}
module.exports = { homepage, residential, legal, guide };
