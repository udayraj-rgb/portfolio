"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Award, Binary, GraduationCap } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const statsData = [
  {
    id: "cgpa",
    icon: GraduationCap,
    target: 9.56,
    prefix: "",
    suffix: "",
    decimals: 2,
    label: "Academic CGPA",
    sublabel: "B.Tech CSE @ VIT (Top Performer)",
  },
  {
    id: "leetcode",
    icon: Binary,
    target: 300,
    prefix: "",
    suffix: "+",
    label: "LeetCode Solved",
    sublabel: "Data Structures & Algorithmic Problems",
  },
  {
    id: "certs",
    icon: Award,
    target: 8,
    prefix: "",
    suffix: " Certs",
    label: "Industry Credentials",
    sublabel: "Oracle, MongoDB, ServiceNow, Visa, NPTEL & Google",
  },
];

export default function StatsCounter() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      if (!containerRef.current || typeof window === "undefined") return;

      statsData.forEach((stat) => {
        const el = containerRef.current.querySelector(`.stat-val-${stat.id}`);
        if (!el) return;

        const obj = { val: 0 };
        const decimals = stat.decimals || 0;

        gsap.to(obj, {
          val: stat.target,
          duration: 2.0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none restart none",
          },
          onUpdate: () => {
            el.textContent =
              stat.prefix +
              (decimals > 0 ? obj.val.toFixed(decimals) : Math.floor(obj.val)) +
              stat.suffix;
          },
        });
      });

      // Subtle scale and fade for cards with robust fromTo and clearProps
      gsap.fromTo(
        ".stat-card",
        { y: 25, opacity: 0.2, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none restart none",
          },
        }
      );

      // Subtle responsive parallax scrub
      gsap.to(".stat-card", {
        y: -14,
        stagger: 0.04,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {statsData.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.id}
              className="stat-card p-6 rounded-2xl border border-slate-800 bg-[#0f1422]/70 backdrop-blur-sm hover:border-[#3b82f6]/40 hover:bg-[#111827] transition-all duration-300 shadow-xl group"
              style={{ willChange: "transform, opacity" }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-[#3b82f6] group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              <div className="space-y-1">
                <span
                  className={`stat-val-${stat.id} text-3xl sm:text-4xl font-extrabold text-white tracking-tight block font-mono`}
                >
                  {stat.prefix}0{stat.suffix}
                </span>
                <p className="text-sm font-semibold text-slate-200">
                  {stat.label}
                </p>
                <p className="text-xs text-slate-400 leading-normal">
                  {stat.sublabel}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
