import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const motion = {
  scrub: 0.4,
  desktop: "(min-width: 1024px) and (pointer: fine)",
  sticky: "(min-width: 1024px) and (min-height: 680px)",
  wide: "(min-width: 768px)",
  allowed: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
};

function verificationTriggers(section: HTMLElement) {
  const chapters = [...section.querySelectorAll<HTMLElement>("[data-verification-chapter]")];
  const frames = [...section.querySelectorAll<HTMLElement>("[data-verification-frame]")];
  let active = 0;

  function setChapter(index: number) {
    if (index === active) return;
    chapters[active].dataset.active = "false";
    frames[active].dataset.active = "false";
    chapters[index].dataset.active = "true";
    frames[index].dataset.active = "true";
    active = index;
  }

  function update() {
    const readingLine = window.innerHeight * 0.52;
    const chapter = chapters.findIndex(element => element.getBoundingClientRect().bottom > readingLine);
    setChapter(chapter === -1 ? chapters.length - 1 : chapter);
  }

  ScrollTrigger.create({ trigger: section, start: "top bottom", end: "bottom top", onUpdate: update, onRefresh: update });
  return () => setChapter(0);
}

export function startCinematicMotion(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  const scope = gsap.matchMedia();

  scope.add({ desktop: motion.desktop, sticky: motion.sticky, wide: motion.wide, reduced: motion.reduced, allowed: motion.allowed }, context => {
    const { desktop, sticky, wide, reduced } = context.conditions ?? {};
    if (reduced) return;

    const opening = root.querySelector<HTMLElement>("[data-hero-opening]");
    const scene = root.querySelector<HTMLElement>("[data-cinematic-scene]");
    const story = root.querySelector<HTMLElement>("[data-story-visual]");
    const verification = root.querySelector<HTMLElement>("[data-verification]");
    const journey = root.querySelector<HTMLElement>("[data-journey]");
    let resetVerification: (() => void) | undefined;

    if (desktop && opening && scene) {
      const openingTimeline = gsap.timeline({
        scrollTrigger: { trigger: opening, start: "18% top", end: "bottom top", scrub: motion.scrub },
        defaults: { ease: "none" },
      });
      openingTimeline.to(opening.querySelector(".hero-media"), { scale: 1.04, yPercent: -1 }, 0);
      openingTimeline.to(opening.querySelector("h1 span"), { y: -20, opacity: 0.86 }, 0.2);
    }

    if (wide && scene) {
      const depthTimeline = gsap.timeline({
        scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: desktop ? motion.scrub : true },
        defaults: { ease: "none" },
      });
      depthTimeline.fromTo(scene.querySelector(".scene-foreground"), { y: desktop ? 12 : 4 }, { y: desktop ? -12 : -5, scale: desktop ? 1.06 : 1.02 }, 0);
    }

    if (wide && story) {
      gsap.fromTo(story.querySelector(".story-depth"), { scale: 1.06, yPercent: 2.5 }, {
        scale: 1.06, yPercent: -2.5, ease: "none",
        scrollTrigger: { trigger: story, start: "top bottom", end: "bottom top", scrub: true },
      });
    }

    if (sticky && verification) resetVerification = verificationTriggers(verification);

    if (journey) {
      const axis = wide ? "scaleX" : "scaleY";
      gsap.fromTo(journey.querySelector(".journey-progress"), { [axis]: 0 }, {
        [axis]: 1, ease: "none",
        scrollTrigger: { trigger: journey, start: "top 85%", end: "bottom 55%", scrub: true },
      });
      journey.setAttribute("data-journey-ready", "");
    }

    if (desktop) {
      for (const tile of root.querySelectorAll<HTMLElement>(".gallery-tile")) {
        gsap.fromTo(tile.querySelector(".gallery-depth"), { scale: 1.09, yPercent: 3 }, {
          scale: 1.09, yPercent: -3, ease: "none",
          scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    }

    return () => {
      resetVerification?.();
      journey?.removeAttribute("data-journey-ready");
    };
  }, root);

  return () => scope.revert();
}
