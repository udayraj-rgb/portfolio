"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Safely register ScrollTrigger with GSAP on the client side
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/**
 * Custom hook to apply ScrollTrigger reveal animations to an element or its children
 * @param {Object} options
 * @param {'up' | 'down' | 'left' | 'right'} [options.direction='up'] - Reveal animation origin
 * @param {number} [options.delay=0] - Delay in seconds
 * @param {number} [options.duration=0.8] - Animation duration in seconds
 * @param {number} [options.stagger=0] - Stagger interval between matched selector targets
 * @param {number} [options.distance=40] - Initial offset distance in pixels
 * @param {string} [options.threshold="top 80%"] - ScrollTrigger start threshold
 * @param {string | null | undefined} [options.selector=undefined] - Optional child selector to animate individually
 * @param {boolean} [options.once=true] - Whether the reveal plays only once
 * @returns {React.RefObject} Ref to attach to the container element
 */
export function useScrollReveal({
  direction = "up",
  delay = 0,
  duration = 0.8,
  stagger = 0,
  distance = 40,
  threshold = "top 80%",
  selector = undefined,
  once = false,
} = {}) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      if (!containerRef.current || typeof window === "undefined") return;

      // Calculate translation offsets based on direction
      let x = 0;
      let y = 0;

      switch (direction) {
        case "up":
          y = distance;
          break;
        case "down":
          y = -distance;
          break;
        case "left":
          x = distance;
          break;
        case "right":
          x = -distance;
          break;
        default:
          y = distance;
      }

      // Determine animation target: either child selector items or the container itself
      const targets = selector
        ? containerRef.current.querySelectorAll(selector)
        : containerRef.current;

      // 1. Entrance & Re-engagement reveal (triggers on enter and onEnterBack when scrolling UP)
      gsap.fromTo(
        targets,
        { x, y, opacity: 0.15, scale: 0.98 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          duration,
          delay,
          stagger: stagger > 0 ? stagger : 0,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: containerRef.current,
            start: threshold,
            toggleActions: once
              ? "play none none none"
              : "restart none restart none",
          },
        }
      );

      // 2. Smooth parallax depth scrub that stays continuously responsive when scrolling up and down
      gsap.to(targets, {
        y: -16,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    },
    {
      scope: containerRef,
      dependencies: [
        direction,
        delay,
        duration,
        stagger,
        distance,
        threshold,
        selector,
        once,
      ],
    }
  );

  return containerRef;
}
