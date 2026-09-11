"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function ScrollProgress() {
  const progressBarRef = useRef(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // GSAP ScrollTrigger for scrubbed progress bar
  useGSAP(() => {
    if (!progressBarRef.current || typeof window === "undefined") return;

    gsap.fromTo(
      progressBarRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
        },
      }
    );
  }, []);

  // Track scroll position for Back-to-Top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Scrubbed Scroll Progress Bar at the top edge */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 origin-left z-50 shadow-sm shadow-blue-500/50"
        style={{ willChange: "transform" }}
        aria-hidden="true"
      />

      {/* Floating Back to Top Action Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed bottom-6 right-6 p-3 rounded-full bg-[#0f1422] border border-slate-700 text-slate-300 hover:text-white hover:border-[#3b82f6] hover:bg-slate-800 shadow-xl shadow-black/50 transition-all duration-300 z-40 ${
          showBackToTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
}
