/* global gsap, ScrollTrigger */
(() => {
  const hero = document.querySelector(".flow-hero");
  if (!hero || !window.gsap || !window.ScrollTrigger) {
    document.documentElement.classList.remove("flow-motion");
    return;
  }
  const stage = hero.querySelector(".flow-stage");
  const copy = hero.querySelector(".ownership-hero-copy");
  const video = hero.querySelector("video");
  const header = document.querySelector(".site-header");
  const media = gsap.matchMedia();
  gsap.registerPlugin(ScrollTrigger);
  video.pause();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    let travel = 0,
      trigger,
      pending = 0,
      target = 0,
      disposed = false;
    const seek = () => {
      pending = 0;
      if (disposed || video.readyState < 1 || video.seeking) return;
      if (Math.abs(video.currentTime - target) > 0.008)
        video.currentTime = target;
    };
    const queueSeek = () => {
      if (!pending) pending = requestAnimationFrame(seek);
    };
    const update = (progress) => {
      const scene = Math.min(progress / 0.9, 1); // Last 10% holds the final frame.
      const t = gsap.utils.clamp(0, 1, (scene - 0.1) / 0.4);
      const eased = t * t * (3 - 2 * t);
      gsap.set(copy, { x: travel * eased });
      hero.classList.toggle("is-centered", scene >= 0.5);
      const contrast = gsap.utils.clamp(0, 1, (scene - 0.25) / 0.3);
      hero.style.setProperty(
        "--flow-ink",
        gsap.utils.interpolate("#162f54", "#ffffff", contrast),
      );
      hero.style.setProperty(
        "--flow-accent",
        gsap.utils.interpolate("#0037a6", "#f7b500", contrast),
      );
      if (Number.isFinite(video.duration)) {
        target = Math.min(
          scene * video.duration,
          Math.max(0, video.duration - 0.001),
        );
        queueSeek();
      }
    };
    const ready = () => {
      if (!disposed) update(trigger ? trigger.progress : 0);
    };
    const failed = () => {
      if (disposed) return;
      trigger?.kill();
      gsap.set(copy, { clearProps: "transform" });
      document.documentElement.classList.remove("flow-motion");
      hero.classList.remove("is-enhanced", "is-centered");
      hero.style.removeProperty("--flow-ink");
      hero.style.removeProperty("--flow-accent");
    };
    video.addEventListener("error", failed);
    video.addEventListener("loadedmetadata", ready);
    video.addEventListener("seeked", queueSeek);
    document.documentElement.classList.add("flow-motion");
    hero.classList.add("is-enhanced");
    video.src = video.dataset.src;
    trigger = ScrollTrigger.create({
      trigger: hero,
      start: () => "top top+=" + header.getBoundingClientRect().height,
      end: () => "+=" + (innerWidth <= 800 ? 900 : 1700),
      pin: stage,
      pinSpacing: false,
      invalidateOnRefresh: true,
      onUpdate: (self) => update(self.progress),
      onRefresh: (self) => {
        travel =
          (stage.clientWidth - copy.offsetWidth) / 2 -
          copy.offsetLeft -
          copy.parentElement.offsetLeft;
        update(self.progress);
      },
    });
    document.fonts.ready.then(() => {
      if (!disposed) trigger.refresh();
    });
    return () => {
      disposed = true;
      cancelAnimationFrame(pending);
      video.removeEventListener("error", failed);
      video.removeEventListener("loadedmetadata", ready);
      video.removeEventListener("seeked", queueSeek);
      trigger.kill();
      gsap.set(copy, { clearProps: "transform" });
      document.documentElement.classList.remove("flow-motion");
      hero.classList.remove("is-enhanced", "is-centered");
      hero.style.removeProperty("--flow-ink");
      hero.style.removeProperty("--flow-accent");
      video.removeAttribute("src");
      video.load();
    };
  });
})();
