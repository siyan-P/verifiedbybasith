"use client";

import { useEffect } from "react";

export function LandingMotion({ advance }: { advance: boolean }) {
  useEffect(() => {
    const root = document.getElementById("main");
    if (!root || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let observer: IntersectionObserver | undefined;

    const observe = () => {
      observer?.disconnect();
      root.removeAttribute("data-reveal-ready");
      if (!motion.matches) return;

      const offscreen = new WeakSet<Element>();
      observer = new IntersectionObserver((entries, activeObserver) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) {
            offscreen.add(target);
            continue;
          }

          if (offscreen.has(target)) target.setAttribute("data-revealed", "");
          activeObserver.unobserve(target);
        }
        root.setAttribute("data-reveal-ready", "");
      });

      root.querySelectorAll("[data-reveal]:not([data-revealed])").forEach(element => {
        observer?.observe(element);
      });
    };

    observe();
    motion.addEventListener("change", observe);
    return () => {
      observer?.disconnect();
      root.removeAttribute("data-reveal-ready");
      motion.removeEventListener("change", observe);
    };
  }, []);

  useEffect(() => {
    const root = document.getElementById("main");
    if (!advance || !root) return;

    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const wide = window.matchMedia("(min-width: 768px)");
    const controller = new AbortController();
    let nearJourney = false;
    let pending = false;
    let stop: (() => void) | undefined;
    let journeyObserver: IntersectionObserver | undefined;

    const load = () => {
      if (pending || !preference.matches || window.scrollY < 32 || (!wide.matches && !nearJourney)) return;
      pending = true;
      window.removeEventListener("scroll", load);
      journeyObserver?.disconnect();
      import("@/lib/cinematic-motion").then(({ startCinematicMotion }) => {
        if (!controller.signal.aborted) stop = startCinematicMotion(root);
      }).catch(() => {
        if (!controller.signal.aborted) root.querySelector("[data-verification]")?.removeAttribute("data-verification");
      });
    };

    const journey = root.querySelector("[data-journey]");
    if (journey && "IntersectionObserver" in window) {
      journeyObserver = new IntersectionObserver(([entry]) => {
        nearJourney = entry.isIntersecting;
        load();
      }, { rootMargin: "260px 0px" });
      journeyObserver.observe(journey);
    }

    window.addEventListener("scroll", load, { passive: true, signal: controller.signal });
    preference.addEventListener("change", load, { signal: controller.signal });
    wide.addEventListener("change", load, { signal: controller.signal });
    load();
    return () => {
      controller.abort();
      journeyObserver?.disconnect();
      stop?.();
    };
  }, [advance]);

  return null;
}
