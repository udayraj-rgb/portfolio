"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUp } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const sections = [
  { id: "hero", label: "Hero" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function InteractiveScrollFX() {
  const containerRef = useRef(null);
  const orb1Ref = useRef(null);
  const orb2Ref = useRef(null);
  const orb3Ref = useRef(null);
  const pillRef = useRef(null);

  const [activeSection, setActiveSection] = useState("Hero");
  const [scrollDirection, setScrollDirection] = useState("down"); // 'up' | 'down'
  const [isScrolling, setIsScrolling] = useState(false);
  const lastScrollY = useRef(0);
  const scrollTimeout = useRef(null);

  // 1. GSAP Atmospheric Parallax Orbs that respond smoothly in both directions
  useGSAP(
    () => {
      if (typeof window === "undefined") return;

      // Cyan Orb: moves down and shifts left on scroll down, floats up on scroll up
      if (orb1Ref.current) {
        gsap.to(orb1Ref.current, {
          y: 400,
          x: -60,
          scale: 1.15,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.8,
          },
        });
      }

      // Cobalt Blue Orb: drifts upwards in counter-parallax
      if (orb2Ref.current) {
        gsap.to(orb2Ref.current, {
          y: -500,
          x: 80,
          scale: 1.25,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 2.2,
          },
        });
      }

      // Purple/Indigo Orb: cycles in deep scroll area
      if (orb3Ref.current) {
        gsap.to(orb3Ref.current, {
          y: -350,
          scale: 1.3,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 2.5,
          },
        });
      }

      // 2. Physics-based card lift & perspective tilt on scroll velocity (Both directions)
      const cards = gsap.utils.toArray(".skill-card, .project-card, .stat-card");
      if (cards.length > 0) {
        ScrollTrigger.create({
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            const velocity = self.getVelocity();
            // Positive velocity = scrolling down; Negative velocity = scrolling up
            const clampedShift = gsap.utils.clamp(-14, 14, velocity * -0.01);
            const clampedTilt = gsap.utils.clamp(-2.5, 2.5, velocity * 0.002);

            gsap.to(cards, {
              y: clampedShift,
              rotateX: clampedTilt,
              duration: 0.35,
              ease: "power2.out",
              overwrite: "auto",
            });
          },
        });
      }
    },
    { scope: containerRef }
  );

  // 3. Detect both downward and upward scroll & active section for the smart floating pill
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const diff = currentY - lastScrollY.current;

      // Only show after user starts scrolling past the hero header area
      if (Math.abs(diff) > 2 && currentY > 200) {
        const dir = diff < 0 ? "up" : "down";
        setScrollDirection(dir);
        setIsScrolling(true);
      } else if (currentY <= 200) {
        setIsScrolling(false);
      }

      lastScrollY.current = currentY;

      // Determine active section based on scroll offset
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 280 && rect.bottom >= 140) {
            setActiveSection(section.label);
            break;
          }
        }
      }

      // Auto-hide pill after stopping
      clearTimeout(scrollTimeout.current);
      scrollTimeout.current = setTimeout(() => {
        setIsScrolling(false);
      }, 2200);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout.current);
    };
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none">
      {/* Dynamic Background Parallax Lighting Orbs */}
      <div className="fixed inset-0 overflow-hidden z-0 pointer-events-none">
        {/* Top-Right Cyan/Aqua Glow Orb */}
        <div
          ref={orb1Ref}
          className="absolute -top-32 -right-32 w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.09)_0%,rgba(6,182,212,0.01)_60%,transparent_75%)] blur-[100px]"
          aria-hidden="true"
        />

        {/* Center-Left Cobalt Blue Atmospheric Orb */}
        <div
          ref={orb2Ref}
          className="absolute top-1/2 -left-48 w-[650px] h-[650px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.08)_0%,rgba(59,130,246,0.01)_60%,transparent_75%)] blur-[120px]"
          aria-hidden="true"
        />

        {/* Bottom-Right Indigo / Violet Deep Ambient Orb */}
        <div
          ref={orb3Ref}
          className="absolute bottom-10 -right-40 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.07)_0%,rgba(139,92,246,0.01)_60%,transparent_75%)] blur-[120px]"
          aria-hidden="true"
        />
      </div>

      {/* Smart Directional Scroll Pill: Appears dynamically when scrolling DOWN or UP */}
      <div
        ref={pillRef}
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-40 pointer-events-auto transition-all duration-300 ${
          isScrolling
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 -translate-y-4 scale-95 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-blue-500/30 bg-[#0b0f19]/90 backdrop-blur-md shadow-xl shadow-black/50 text-xs font-semibold text-slate-200">
          <div
            className={`flex items-center gap-1.5 transition-colors ${
              scrollDirection === "up" ? "text-cyan-400" : "text-blue-400"
            }`}
          >
            {scrollDirection === "up" ? (
              <ArrowUp className="w-3.5 h-3.5 animate-bounce" />
            ) : (
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            )}
            <span className="tracking-wide font-medium">
              {scrollDirection === "up" ? "Scrolling Up" : "Scrolling Down"}
            </span>
          </div>

          <span className="w-1 h-1 rounded-full bg-slate-600" />

          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 font-normal">Section:</span>
            <span className="text-white font-bold bg-blue-500/20 px-2 py-0.5 rounded-md border border-blue-500/30">
              {activeSection}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 pl-1 border-l border-slate-700/60">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  activeSection === s.label
                    ? "bg-[#3b82f6] scale-125 shadow-sm shadow-blue-500"
                    : "bg-slate-700 hover:bg-slate-500"
                }`}
                title={`Jump to ${s.label}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
