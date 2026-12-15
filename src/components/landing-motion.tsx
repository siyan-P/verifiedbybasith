"use client";

import { useEffect } from "react";

export function LandingMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let observer: IntersectionObserver | undefined;

    function observe() {
      observer?.disconnect();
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
      });

      document.querySelectorAll("[data-reveal]:not([data-revealed])").forEach(element => {
        observer?.observe(element);
      });
    }

    observe();
    motion.addEventListener("change", observe);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", observe);
    };
  }, []);

  return null;
}
