"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Network, Sparkles } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function SvgPipeline() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      if (!containerRef.current || typeof window === "undefined") return;

      // 1. Animate SVG pipeline path dash offset for flowing current effect
      gsap.to(".pipeline-path", {
        strokeDashoffset: -40,
        repeat: -1,
        duration: 1.5,
        ease: "linear",
      });

      // 2. Animate pulsing packet particles traveling along path coordinates
      gsap.to(".packet-dot-1", {
        x: 180,
        repeat: -1,
        duration: 2,
        ease: "power1.inOut",
        yoyo: false,
      });

      gsap.to(".packet-dot-2", {
        x: 180,
        repeat: -1,
        duration: 2.2,
        delay: 0.5,
        ease: "power1.inOut",
        yoyo: false,
      });

      gsap.to(".packet-dot-3", {
        x: 180,
        repeat: -1,
        duration: 2,
        delay: 1,
        ease: "power1.inOut",
        yoyo: false,
      });

      // 3. Scroll entrance reveal for nodes
      gsap.from(".pipeline-node", {
        scale: 0.8,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="p-6 sm:p-8 rounded-2xl border border-slate-800 bg-[#0f1422]/90 shadow-2xl space-y-4 my-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-500/10 text-[#3b82f6]">
            <Network className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">
              Live Data Flow & Architecture Topology
            </h3>
            <p className="text-xs text-slate-400">
              Interactive GSAP SVG vector paths with dynamic streaming telemetry
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 border border-blue-500/20 text-blue-400 self-start sm:self-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
          <span>Active Pipeline Pulse</span>
        </div>
      </div>

      {/* SVG Pipeline Visualization */}
      <div className="w-full overflow-x-auto py-2">
        <svg
          viewBox="0 0 900 180"
          className="w-full min-w-[700px] h-auto select-none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#6366f1" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
            </linearGradient>

            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Connecting Lines */}
          <line
            x1="120"
            y1="90"
            x2="800"
            y2="90"
            stroke="#1e293b"
            strokeWidth="3"
          />

          {/* Animated Flowing SVG Dashed Paths */}
          <line
            x1="120"
            y1="90"
            x2="300"
            y2="90"
            stroke="url(#pathGradient)"
            strokeWidth="3"
            strokeDasharray="8 8"
            className="pipeline-path"
          />
          <line
            x1="300"
            y1="90"
            x2="500"
            y2="90"
            stroke="url(#pathGradient)"
            strokeWidth="3"
            strokeDasharray="8 8"
            className="pipeline-path"
          />
          <line
            x1="500"
            y1="90"
            x2="700"
            y2="90"
            stroke="url(#pathGradient)"
            strokeWidth="3"
            strokeDasharray="8 8"
            className="pipeline-path"
          />
          <line
            x1="700"
            y1="90"
            x2="820"
            y2="90"
            stroke="url(#pathGradient)"
            strokeWidth="3"
            strokeDasharray="8 8"
            className="pipeline-path"
          />

          {/* Flowing Data Packets (GSAP translated) */}
          <circle
            cx="120"
            cy="90"
            r="4.5"
            fill="#60a5fa"
            filter="url(#glow)"
            className="packet-dot-1"
          />
          <circle
            cx="300"
            cy="90"
            r="4.5"
            fill="#a5b4fc"
            filter="url(#glow)"
            className="packet-dot-2"
          />
          <circle
            cx="500"
            cy="90"
            r="4.5"
            fill="#67e8f9"
            filter="url(#glow)"
            className="packet-dot-3"
          />

          {/* Node 1: Client Gateway */}
          <g className="pipeline-node cursor-pointer">
            <rect
              x="30"
              y="50"
              width="110"
              height="80"
              rx="12"
              fill="#0b0f19"
              stroke="#3b82f6"
              strokeWidth="1.5"
            />
            <circle cx="85" cy="80" r="14" fill="#1e293b" />
            <text
              x="85"
              y="84"
              textAnchor="middle"
              fill="#3b82f6"
              fontSize="11"
              fontWeight="bold"
            >
              API
            </text>
            <text
              x="85"
              y="114"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="10"
              fontFamily="monospace"
            >
              Edge Gateway
            </text>
          </g>

          {/* Node 2: Message Broker */}
          <g className="pipeline-node cursor-pointer">
            <rect
              x="250"
              y="50"
              width="110"
              height="80"
              rx="12"
              fill="#0b0f19"
              stroke="#6366f1"
              strokeWidth="1.5"
            />
            <circle cx="305" cy="80" r="14" fill="#1e293b" />
            <text
              x="305"
              y="84"
              textAnchor="middle"
              fill="#818cf8"
              fontSize="11"
              fontWeight="bold"
            >
              MQ
            </text>
            <text
              x="305"
              y="114"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="10"
              fontFamily="monospace"
            >
              Kafka Topics
            </text>
          </g>

          {/* Node 3: Worker Clusters */}
          <g className="pipeline-node cursor-pointer">
            <rect
              x="470"
              y="50"
              width="110"
              height="80"
              rx="12"
              fill="#0b0f19"
              stroke="#06b6d4"
              strokeWidth="1.5"
            />
            <circle cx="525" cy="80" r="14" fill="#1e293b" />
            <text
              x="525"
              y="84"
              textAnchor="middle"
              fill="#22d3ee"
              fontSize="11"
              fontWeight="bold"
            >
              GO
            </text>
            <text
              x="525"
              y="114"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="10"
              fontFamily="monospace"
            >
              Worker Pool
            </text>
          </g>

          {/* Node 4: Database / OLAP */}
          <g className="pipeline-node cursor-pointer">
            <rect
              x="690"
              y="50"
              width="110"
              height="80"
              rx="12"
              fill="#0b0f19"
              stroke="#10b981"
              strokeWidth="1.5"
            />
            <circle cx="745" cy="80" r="14" fill="#1e293b" />
            <text
              x="745"
              y="84"
              textAnchor="middle"
              fill="#34d399"
              fontSize="11"
              fontWeight="bold"
            >
              DB
            </text>
            <text
              x="745"
              y="114"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="10"
              fontFamily="monospace"
            >
              ClickHouse/PG
            </text>
          </g>
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-[11px] text-slate-400 font-mono">
        <span className="flex items-center gap-1.5 text-slate-300">
          <Sparkles className="w-3.5 h-3.5 text-[#3b82f6]" /> Non-blocking async event propagation
        </span>
        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
          Sub-50ms End-to-End Latency
        </span>
      </div>
    </div>
  );
}
