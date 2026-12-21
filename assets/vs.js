// Presentation only: reveal-on-scroll, highlights gallery and hero video.
// Lead form, analytics and navigation stay in site.js.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal sections as they enter the viewport.
  const items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    items.forEach((el) => io.observe(el));
  }

  // Highlights gallery: arrows and dots.
  document.querySelectorAll("[data-gallery]").forEach((root) => {
    const track = root.querySelector(".gallery");
    const cards = [...track.children];
    const dots = root.querySelector(".gallery-dots");
    const prev = root.querySelector("[data-prev]");
    const next = root.querySelector("[data-next]");
    cards.forEach((card, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show highlight ${i + 1} of ${cards.length}`);
      dot.addEventListener("click", () => go(i));
      dots.append(dot);
    });
    const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
    const current = () => Math.round(track.scrollLeft / step());
    const go = (i) =>
      track.scrollTo({
        left: Math.max(0, Math.min(cards.length - 1, i)) * step(),
        behavior: reduce ? "auto" : "smooth",
      });
    const sync = () => {
      const i = Math.min(cards.length - 1, current());
      [...dots.children].forEach((d, n) =>
        d.setAttribute("aria-current", String(n === i)),
      );
      prev.disabled = track.scrollLeft < 8;
      next.disabled =
        track.scrollLeft > track.scrollWidth - track.clientWidth - 8;
    };
    prev.addEventListener("click", () => go(current() - 1));
    next.addEventListener("click", () => go(current() + 1));
    track.addEventListener("scroll", () => requestAnimationFrame(sync), {
      passive: true,
    });
    addEventListener("resize", sync);
    sync();
  });

  // Background hero video: loops muted, pauses off-screen, can be paused.
  const video = document.querySelector("[data-hero-video]");
  const toggle = document.querySelector("[data-video-toggle]");
  const saveData = navigator.connection && navigator.connection.saveData;
  if (video && !reduce && !saveData) {
    const small = matchMedia("(max-width: 734px)").matches;
    let userPaused = false;
    let visible = true;
    let loaded = false;
    const start = () => {
      if (!video.src) {
        video.src = small ? video.dataset.srcMobile : video.dataset.src;
        video.load();
      }
      video.play().catch(() => {});
    };
    video.addEventListener("playing", () => {
      video.classList.add("is-playing");
      if (toggle) toggle.hidden = false;
    });
    video.addEventListener("error", () => {
      video.classList.remove("is-playing");
      if (toggle) toggle.hidden = true;
    });
    const sync = () => {
      if (!loaded) return;
      if (visible && !userPaused && !document.hidden) start();
      else if (video.src) video.pause();
    };
    if (toggle)
      toggle.addEventListener("click", () => {
        userPaused = !userPaused;
        toggle.setAttribute("aria-pressed", String(userPaused));
        toggle.setAttribute(
          "aria-label",
          userPaused ? "Play background video" : "Pause background video",
        );
        sync();
      });
    document.addEventListener("visibilitychange", sync);
    if ("IntersectionObserver" in window)
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        sync();
      }).observe(video.parentElement);
    // Let the page and first image load before fetching the video.
    const ready = () => {
      loaded = true;
      sync();
    };
    if (document.readyState === "complete") ready();
    else addEventListener("load", ready, { once: true });
  }
})();
