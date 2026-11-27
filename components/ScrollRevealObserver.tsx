"use client";

import { useEffect } from "react";

export function ScrollRevealObserver() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-reveal]")
    );

    if (targets.length === 0) return;

    const root = document.documentElement;

    for (const target of targets) {
      const bounds = target.getBoundingClientRect();
      const alreadyVisible = bounds.top < window.innerHeight - 48 && bounds.bottom > 0;
      target.dataset.scrollRevealState = alreadyVisible ? "visible" : "waiting";
    }

    root.dataset.scrollRevealReady = "true";

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          (entry.target as HTMLElement).dataset.scrollRevealState = "visible";
          currentObserver.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0.08 }
    );

    for (const target of targets) {
      if (target.dataset.scrollRevealState === "waiting") observer.observe(target);
    }

    const motionFrame = window.requestAnimationFrame(() => {
      root.dataset.scrollRevealMotion = "true";
    });

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(motionFrame);
      delete root.dataset.scrollRevealReady;
      delete root.dataset.scrollRevealMotion;
      for (const target of targets) delete target.dataset.scrollRevealState;
    };
  }, []);

  return null;
}

