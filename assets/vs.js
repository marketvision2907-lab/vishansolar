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

  // Hero film: plays once, muted, on larger screens; the poster stays otherwise.
  const video = document.querySelector("[data-hero-video]");
  const saveData = navigator.connection && navigator.connection.saveData;
  if (video && !reduce && !saveData && innerWidth >= 735) {
    video.src = video.dataset.src;
    video.addEventListener("error", () => video.removeAttribute("src"));
    const start = () => video.play().catch(() => {});
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          start();
          io.disconnect();
        }
      });
      io.observe(video);
    } else start();
  }
})();
