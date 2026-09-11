"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Moon, Sun } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

export default function NightModeOrbs() {
  const containerRef = useRef(null);
  const orbLeftRef = useRef(null);
  const orbRightRef = useRef(null);
  const [isNightMode, setIsNightMode] = useState(true);

  useGSAP(
    () => {
      if (!orbLeftRef.current || !orbRightRef.current) return;

      // 1. Organic floating animation for left luminous orb
      gsap.to(orbLeftRef.current, {
        y: -12,
        x: -6,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // 2. Out-of-phase floating animation for right shaded orb
      gsap.to(orbRightRef.current, {
        y: 12,
        x: 6,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  // Mouse proximity magnetic interaction
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    gsap.to(orbLeftRef.current, {
      x: x * 15 - 6,
      y: y * 15,
      duration: 0.5,
      ease: "power2.out",
    });

    gsap.to(orbRightRef.current, {
      x: -x * 12 + 6,
      y: -y * 12,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleToggle = () => {
    setIsNightMode(!isNightMode);

    // Dynamic GSAP pulse on toggle
    gsap.fromTo(
      [orbLeftRef.current, orbRightRef.current],
      { scale: 0.95 },
      { scale: 1, duration: 0.45, ease: "back.out(2)" }
    );
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="p-8 rounded-3xl border border-slate-800 bg-[#070b14] shadow-2xl flex flex-col items-center justify-center relative overflow-hidden select-none"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(6,182,212,0.15),transparent_70%)] pointer-events-none" />

      {/* Dual Luminous Celestial Spheres Container */}
      <div className="relative w-64 h-48 sm:w-72 sm:h-52 flex items-center justify-center">
        {/* Left Glowing Sphere */}
        <div
          ref={orbLeftRef}
          className="absolute left-4 sm:left-6 w-36 h-36 sm:w-40 sm:h-40 rounded-full shadow-2xl shadow-cyan-400/40"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #ffffff 0%, #a5f3fc 35%, #22d3ee 70%, #0891b2 100%)",
            willChange: "transform",
          }}
        />

        {/* Right Shaded Celestial Sphere */}
        <div
          ref={orbRightRef}
          className="absolute right-4 sm:right-6 w-36 h-36 sm:w-40 sm:h-40 rounded-full shadow-2xl shadow-cyan-900/50 mix-blend-screen"
          style={{
            background:
              "radial-gradient(circle at 38% 38%, #38bdf8 0%, #0284c7 45%, #0369a1 70%, #082f49 100%)",
            willChange: "transform",
          }}
        />
      </div>

      {/* Sleek Night Mode Toggle Pill */}
      <div className="mt-4 relative z-10">
        <button
          type="button"
          onClick={handleToggle}
          className="group relative flex items-center gap-3 px-6 py-2.5 rounded-full border border-cyan-400/30 transition-all duration-300 hover:scale-105 shadow-lg shadow-cyan-500/20"
          style={{
            background:
              "linear-gradient(90deg, #7dd3fc 0%, #bae6fd 50%, #e0f2fe 100%)",
          }}
        >
          {/* Crescent Moon Emblem */}
          <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-[#082f49] text-cyan-200 shadow-inner">
            <Moon className="w-4 h-4 fill-cyan-400 text-cyan-400" />
          </div>

          <span className="text-sm font-semibold text-slate-900 tracking-tight">
            {isNightMode ? "Night mode" : "Day ambient"}
          </span>
        </button>
      </div>
    </div>
  );
}
