"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function CursorSpotlight() {
  const spotlightRef = useRef(null);

  useEffect(() => {
    // Disable on touch devices
    if (
      typeof window === "undefined" ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const element = spotlightRef.current;
    if (!element) return;

    // Use gsap.quickTo for high-performance 120 FPS cursor interpolation
    const xTo = gsap.quickTo(element, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(element, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    const handleMouseMove = (e) => {
      // Center the 500px glow on cursor
      xTo(e.clientX - 250);
      yTo(e.clientY - 250);
      element.style.opacity = "1";
    };

    const handleMouseLeave = () => {
      element.style.opacity = "0";
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      className="pointer-events-none fixed top-0 left-0 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,rgba(59,130,246,0.02)_45%,transparent_70%)] blur-[90px] z-30 transition-opacity duration-300 opacity-0"
      style={{ willChange: "transform, opacity" }}
      aria-hidden="true"
    />
  );
}
