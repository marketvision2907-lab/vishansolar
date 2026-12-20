(() => {
  "use strict";
  const config = window.VISHAN_CONFIG;
  const firstTouchKey = "vishan_first_touch_v1";
  const allowedKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "gclid",
    "fbclid",
    "gbraid",
    "wbraid",
  ];
  const internalCampaign = (value) =>
    /production_test|zoho_mobile_field_migration|website_qa/i.test(
      String(value || ""),
    );
  const query = new URLSearchParams(location.search);
  if (allowedKeys.some((key) => internalCampaign(query.get(key)))) {
    allowedKeys.forEach((key) => query.delete(key));
    window.history.replaceState(
      null,
      "",
      location.pathname + (query.size ? "?" + query : "") + location.hash,
    );
  }
  let firstTouch = {};
  try {
    firstTouch = JSON.parse(localStorage.getItem(firstTouchKey) || "{}") || {};
  } catch {}
  if (typeof firstTouch !== "object" || Array.isArray(firstTouch))
    firstTouch = {};
  if (allowedKeys.some((key) => internalCampaign(firstTouch[key])))
    firstTouch = {};
  firstTouch = Object.fromEntries(
    Object.entries(firstTouch).filter(([key]) =>
      [...allowedKeys, "landing_page_url", "referrer", "captured_at"].includes(
        key,
      ),
    ),
  );
  const incoming = Object.fromEntries(
    allowedKeys.map((key) => [key, (query.get(key) || "").slice(0, 255)]),
  );
  // Retain only marketing parameters in URLs; never propagate arbitrary query fields or PII.
  function marketingUrl(value) {
    try {
      const url = new URL(value);
      if (!["http:", "https:"].includes(url.protocol)) return "";
      const params = new URLSearchParams();
      const contaminated = allowedKeys.some((key) =>
        internalCampaign(url.searchParams.get(key)),
      );
      allowedKeys.forEach((key) => {
        if (!contaminated && url.searchParams.has(key))
          params.set(key, url.searchParams.get(key).slice(0, 255));
      });
      return url.origin + url.pathname + (params.size ? "?" + params : "");
    } catch {
      return "";
    }
  }
  Object.assign(incoming, {
    landing_page_url: marketingUrl(location.href),
    referrer: marketingUrl(document.referrer),
    captured_at: Date.now(),
  });
  Object.keys(incoming).forEach((key) => {
    if (!firstTouch[key] && incoming[key]) firstTouch[key] = incoming[key];
  });
  firstTouch.landing_page_url = marketingUrl(firstTouch.landing_page_url);
  firstTouch.referrer = marketingUrl(firstTouch.referrer);
  try {
    localStorage.setItem(firstTouchKey, JSON.stringify(firstTouch));
  } catch {}
  const readCookie = (name) => {
    const entry = document.cookie
      .split(";")
      .map((v) => v.trim())
      .find((v) => v.startsWith(name + "="));
    try {
      return entry ? decodeURIComponent(entry.slice(name.length + 1)) : "";
    } catch {
      return "";
    }
  };
  function metaIds() {
    let fbc = readCookie("_fbc");
    if (!fbc && firstTouch.fbclid) {
      fbc = `fb.1.${Number(firstTouch.captured_at) || Date.now()}.${firstTouch.fbclid}`;
      document.cookie = `_fbc=${encodeURIComponent(fbc)}; Max-Age=7776000; Path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    }
    return { fbp: readCookie("_fbp"), fbc };
  }
  // Reuse existing GTM / Meta only on the official domain, keeping local QA out of production analytics.
  if (["vishansolar.com", "www.vishansolar.com"].includes(location.hostname)) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const gtm = document.createElement("script");
    gtm.async = true;
    gtm.src = "https://www.googletagmanager.com/gtm.js?id=GTM-K4GWXZKC";
    document.head.append(gtm);
    if (!window.fbq) {
      const fbq = (window.fbq = function () {
        fbq.callMethod
          ? fbq.callMethod.apply(fbq, arguments)
          : fbq.queue.push(arguments);
      });
      window._fbq = fbq;
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      fbq.queue = [];
      const pixel = document.createElement("script");
      pixel.async = true;
      pixel.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.append(pixel);
      fbq("init", "1623722882692138");
      fbq("track", "PageView");
    }
    metaIds();
  }
  function track(key, extra = {}) {
    const name = config.events[key];
    if (!name) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...extra });
    const metaNames = {
      consultation: "ConsultationCTAClick",
      phone: "PhoneClick",
      whatsapp: "WhatsAppClick",
      category: "CustomerCategorySelect",
      residential: "ResidentialOfferClick",
      project: "ProjectView",
    };
    if (metaNames[key] && typeof window.fbq === "function") {
      window.fbq("trackCustom", metaNames[key], extra);
    }
  }
  document.querySelectorAll("[data-event]").forEach((link) => {
    if (link.dataset.category || link.dataset.event === "residential") {
      const target = new URL(link.href);
      // Only configured first-party solar destinations receive campaign attribution.
      if (
        target.origin === location.origin ||
        /(^|\.)vishansolar\.com$/.test(target.hostname)
      ) {
        allowedKeys.forEach((key) => {
          if (firstTouch[key] && !target.searchParams.has(key))
            target.searchParams.set(key, firstTouch[key]);
        });
        link.href = target.href;
      }
    }
    link.addEventListener("click", () =>
      track(link.dataset.event, {
        click_location:
          link.closest("section")?.id ||
          (link.closest("footer") ? "footer" : "navigation"),
        ...(link.dataset.category
          ? { property_type: link.dataset.category }
          : {}),
      }),
    );
  });
  document.querySelectorAll("[data-project]").forEach((el) =>
    el.addEventListener("toggle", () => {
      if (el.open) track("project");
    }),
  );
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navigation");
  function closeMenu(restore = false) {
    menu.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    if (restore) menu.focus();
  }
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true")
      closeMenu(true);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
  });
  document.addEventListener("focusin", (event) => {
    if (!event.target.closest(".site-header")) closeMenu();
  });
  matchMedia("(min-width:801px)").addEventListener("change", () => closeMenu());
  const form = document.querySelector("#leadForm");
  if (!form) return;
  const fields = [
    "fullName",
    "phone",
    "propertyType",
    "location",
    "billRange",
    "message",
  ];
  if (config.propertyOptions.some(([id]) => id === query.get("property")))
    form.elements.propertyType.value = query.get("property");
  document.querySelectorAll('a[data-event="consultation"]').forEach((link) =>
    link.addEventListener("click", () => {
      const target = new URL(link.href);
      if (target.pathname === location.pathname && target.hash === "#contact")
        setTimeout(
          () => form.elements.fullName.focus({ preventScroll: true }),
          150,
        );
    }),
  );
  let started = false,
    busy = false,
    completed = false,
    pending = null;
  const status = form.querySelector(".form-status");
  const alternatives = form.querySelector(".failure-options");
  const submit = form.querySelector('[type="submit"]');
  const submitHtml = submit.innerHTML;
  form.addEventListener("focusin", () => {
    if (!started) {
      started = true;
      track("formStart", { form_name: "solar_consultation" });
    }
  });
  function error(name, text) {
    form.elements[name].setAttribute("aria-invalid", String(Boolean(text)));
    form.querySelector(`[data-error-for="${name}"]`).textContent = text;
  }
  fields.forEach((name) =>
    form.elements[name].addEventListener("input", () => error(name, "")),
  );
  function phone(value) {
    const input = value.trim();
    if (
      /[^\d+\s()-]/.test(input) ||
      (input.match(/\+/g) || []).length > 1 ||
      (input.includes("+") && !input.startsWith("+"))
    )
      return "";
    let digits = input.replace(/\D/g, "");
    if (/^0?91[6-9]\d{9}$/.test(digits)) digits = digits.replace(/^0?91/, "");
    return /^[6-9]\d{9}$/.test(digits) ? "+91" + digits : "";
  }
  function validate() {
    fields.forEach((name) => error(name, ""));
    const values = Object.fromEntries(
      fields.map((name) => [name, form.elements[name].value.trim()]),
    );
    values.phone = phone(values.phone);
    if (!values.fullName) error("fullName", "Enter your full name.");
    if (!values.phone)
      error(
        "phone",
        "Enter a valid Indian mobile number, with or without +91.",
      );
    if (!config.propertyOptions.some(([id]) => id === values.propertyType))
      error("propertyType", "Select your property type.");
    if (!values.location) error("location", "Enter your area or location.");
    if (!config.billRanges.includes(values.billRange))
      error("billRange", "Select an approximate monthly bill range.");
    const invalid = form.querySelector('[aria-invalid="true"]');
    if (invalid) {
      invalid.focus();
      return null;
    }
    return values;
  }
  async function send(payload) {
    for (let attempt = 0; attempt < 3; attempt++) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 35000);
      try {
        const response = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        if ([500, 502, 503, 504].includes(response.status) && attempt < 2) {
          await new Promise((resolve) =>
            setTimeout(resolve, 500 * 2 ** attempt),
          );
          continue;
        }
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success !== true)
          throw new Error("REJECTED");
        return result;
      } catch (err) {
        if (err.message === "REJECTED" || attempt === 2) throw err;
        await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** attempt));
      } finally {
        clearTimeout(timeout);
      }
    }
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy || completed) return;
    const values = validate();
    if (!values) return;
    busy = true;
    form.setAttribute("aria-busy", "true");
    submit.disabled = true;
    submit.textContent = "Submitting your request…";
    status.textContent = "Please wait while we securely submit your details.";
    alternatives.hidden = true;
    try {
      // Retain the same submission ID on retries, including a manual retry after uncertain failure.
      if (!pending)
        pending = {
          ...values,
          formVersion: 2,
          companyWebsite: form.elements.companyWebsite.value,
          idempotencyKey: crypto.randomUUID(),
          attribution: firstTouch,
          meta: { ...metaIds(), eventSourceUrl: marketingUrl(location.href) },
        };
      pending.meta.eventId = "vishan_lead_" + pending.idempotencyKey;
      const result = await send(pending);
      completed = true;
      if (pending.propertyType !== "support") {
        if (
          result.eventId === pending.meta.eventId &&
          typeof window.fbq === "function"
        )
          window.fbq(
            "track",
            "Lead",
            { content_name: "Solar Consultation" },
            { eventID: result.eventId },
          );
        track("lead", {
          lead_source: "website_form",
          form_name: "solar_consultation",
          property_type: pending.propertyType,
        });
      }
      form.reset();
      status.textContent =
        "Your request has been received. Vishan Solar will review your details and contact you about the next step.";
      submit.textContent = "Request received";
      status.focus();
    } catch {
      status.textContent =
        "We could not confirm your submission. Please retry or contact us by phone or WhatsApp. Your details have been kept for retry.";
      alternatives.hidden = false;
      status.focus();
    } finally {
      busy = false;
      form.setAttribute("aria-busy", "false");
      submit.disabled = completed;
      if (!completed) submit.innerHTML = submitHtml;
    }
  });
  // Editing after a failed attempt starts a new logical enquiry; unchanged retries stay idempotent.
  form.addEventListener("input", () => {
    if (!busy && !completed) pending = null;
  });
})();
