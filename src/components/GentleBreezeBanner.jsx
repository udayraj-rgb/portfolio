"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Sparkles, Wind } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function GentleBreezeBanner() {
  const containerRef = useRef(null);
  const planeRef = useRef(null);
  const trailRef = useRef(null);

  useGSAP(
    () => {
      if (!containerRef.current || !planeRef.current || !trailRef.current) return;

      // 1. Animate SVG curved trail stroke drawing
      const pathLength = trailRef.current.getTotalLength
        ? trailRef.current.getTotalLength()
        : 600;

      gsap.set(trailRef.current, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.8,
        defaults: { ease: "power2.inOut" },
      });

      // Animate the trail drawing into view
      tl.to(trailRef.current, {
        strokeDashoffset: 0,
        duration: 3.2,
      })
        // Fade trail out subtly at the end
        .to(
          trailRef.current,
          {
            opacity: 0.2,
            duration: 0.8,
          },
          "-=0.6"
        )
        .set(trailRef.current, {
          strokeDashoffset: pathLength,
          opacity: 1,
        });

      // 2. Animate the origami paper airplane swooping and banking along the curved arc
      const planeTl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.8,
      });

      planeTl
        .fromTo(
          planeRef.current,
          {
            x: -20,
            y: 40,
            rotation: -15,
            scale: 0.85,
            opacity: 0,
          },
          {
            x: 50,
            y: -30,
            rotation: 25,
            scale: 1.1,
            opacity: 1,
            duration: 1.6,
            ease: "power2.out",
          }
        )
        .to(planeRef.current, {
          x: 140,
          y: 70,
          rotation: 85,
          scale: 0.95,
          duration: 1.8,
          ease: "power1.inOut",
        })
        .to(planeRef.current, {
          x: 210,
          y: 160,
          rotation: 120,
          scale: 0.7,
          opacity: 0,
          duration: 0.8,
          ease: "power2.in",
        });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="py-14 sm:py-16 px-6 sm:px-10 max-w-6xl mx-auto rounded-3xl border border-slate-800/80 bg-[#070b12] relative overflow-hidden shadow-2xl"
    >
      {/* Subtle background ambient mesh */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
        {/* Left: Bold Display Typography matching Image 4 */}
        <div className="max-w-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-pink-500/10 border border-pink-500/20 text-pink-400">
            <Wind className="w-3.5 h-3.5" />
            <span>Fluid Motion Engineering</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#fdfbf7] leading-[1.08]">
            It&apos;s like a <br />
            <span className="bg-gradient-to-r from-[#fdfbf7] via-pink-200 to-purple-300 bg-clip-text text-transparent">
              gentle breeze
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
            Architected with frictionless physics, hardware-accelerated transforms,
            and natural easing curves that replicate messages taking flight with effortless speed.
          </p>
        </div>

        {/* Right: Origami Airplane & Sweeping Curved SVG Arc Trail */}
        <div className="relative w-72 h-72 sm:w-84 sm:h-84 flex items-center justify-center">
          {/* Sweeping Pink/Purple Curved SVG Arc */}
          <svg
            viewBox="0 0 320 320"
            className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="trailGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#c084fc" stopOpacity="0.2" />
                <stop offset="60%" stopColor="#f472b6" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#fb7185" stopOpacity="0.8" />
              </linearGradient>
              <filter id="arcGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Sweeping Arc Path matching reference Image 4 */}
            <path
              ref={trailRef}
              d="M 60 170 C 140 60, 240 80, 240 200 C 240 260, 180 290, 110 290"
              stroke="url(#trailGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              filter="url(#arcGlow)"
            />
          </svg>

          {/* 3D Multi-faceted Origami Airplane (GSAP Animated) */}
          <div
            ref={planeRef}
            className="relative z-20 w-24 h-24 drop-shadow-[0_8px_20px_rgba(192,132,252,0.45)]"
            style={{ willChange: "transform, opacity" }}
          >
            <svg
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <defs>
                <linearGradient id="wingLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#818cf8" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
                <linearGradient id="wingRight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f472b6" />
                  <stop offset="100%" stopColor="#c084fc" />
                </linearGradient>
                <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#60a5fa" />
                </linearGradient>
              </defs>

              {/* Origami Paper Airplane Facets matching Image 4 */}
              <polygon points="40,10 40,65 15,30" fill="url(#wingLeft)" opacity="0.95" />
              <polygon points="40,10 65,30 40,65" fill="url(#wingRight)" opacity="0.9" />
              <polygon points="40,10 40,65 43,45" fill="#e0e7ff" opacity="0.8" />
              <polygon points="40,10 37,45 40,65" fill="#38bdf8" opacity="0.85" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
