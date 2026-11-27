"use client";

import { useEffect } from "react";

function getStaggerGroups(target: HTMLElement) {
  const nestedGroups = Array.from(
    target.querySelectorAll<HTMLElement>("[data-scroll-stagger]")
  );

  return target.matches("[data-scroll-stagger]")
    ? [target, ...nestedGroups]
    : nestedGroups;
}

function setStaggeredItems(target: HTMLElement, state: "waiting" | "visible") {
  for (const group of getStaggerGroups(target)) {
    Array.from(group.children).forEach((child, index) => {
      if (!(child instanceof HTMLElement)) return;

      child.dataset.scrollRevealItemState = state;
      child.style.setProperty(
        "--scroll-reveal-delay",
        `${Math.min(index, 4) * 55}ms`
      );
    });
  }
}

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
      setStaggeredItems(target, alreadyVisible ? "visible" : "waiting");
    }

    root.dataset.scrollRevealReady = "true";

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const target = entry.target as HTMLElement;
          target.dataset.scrollRevealState = "visible";
          setStaggeredItems(target, "visible");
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
      for (const target of targets) {
        delete target.dataset.scrollRevealState;
        for (const group of getStaggerGroups(target)) {
          for (const child of Array.from(group.children)) {
            if (!(child instanceof HTMLElement)) continue;
            delete child.dataset.scrollRevealItemState;
            child.style.removeProperty("--scroll-reveal-delay");
          }
        }
      }
    };
  }, []);

  return null;
}

