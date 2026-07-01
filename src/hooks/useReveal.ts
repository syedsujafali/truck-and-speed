import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

type RevealOptions = {
  y?: number;
  opacity?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
};

/** Attach to a container; direct children with [data-reveal] animate in on scroll. */
export function useReveal<T extends HTMLElement>(options: RevealOptions = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.hasAttribute("data-reveal")
      ? [el]
      : Array.from(el.querySelectorAll("[data-reveal]"));

    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.set(targets, { y: options.y ?? 40, opacity: 0 });
      ScrollTrigger.batch(targets, {
        start: options.start ?? "top 85%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: options.duration ?? 0.9,
            stagger: options.stagger ?? 0.12,
            delay: options.delay ?? 0,
            ease: "power3.out",
          }),
      });
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
