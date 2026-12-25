import Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export const startSmoothScroll = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => undefined;
  }

  const lenis = new Lenis({
    duration: 1.15,
    easing: (progress) => Math.min(1, 1.001 - Math.pow(2, -10 * progress)),
    smoothWheel: true,
    wheelMultiplier: 1,
    anchors: true,
  });
  lenisInstance = lenis;

  let frameId = 0;
  const raf = (time: number) => {
    lenis.raf(time);
    frameId = window.requestAnimationFrame(raf);
  };
  frameId = window.requestAnimationFrame(raf);

  return () => {
    window.cancelAnimationFrame(frameId);
    lenis.destroy();
    if (lenisInstance === lenis) lenisInstance = null;
  };
};

export const scrollPageTo = (target: number | HTMLElement) => {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.15 });
    return;
  }

  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior });
  } else {
    target.scrollIntoView({ behavior, block: "start" });
  }
};
