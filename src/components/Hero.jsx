"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Download, FolderGit2, Mail, Sparkles } from "lucide-react";

// Inline brand SVGs for guaranteed bundling stability
function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function CodeforcesIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" {...props}>
      <rect x="2" y="9" width="4.5" height="12" rx="1.5" fill="#318CE7" />
      <rect x="9.5" y="3" width="4.5" height="18" rx="1.5" fill="#FFD43B" />
      <rect x="17" y="12" width="4.5" height="9" rx="1.5" fill="#E24A4A" />
    </svg>
  );
}

function LeetcodeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 7.64l4.353-4.664c.54-.54.54-1.414 0-1.955A1.374 1.374 0 0 0 13.483 0zm-2.88 9.387a1.374 1.374 0 0 0-1.374 1.374v.005a1.374 1.374 0 0 0 1.374 1.374h7.942a1.374 1.374 0 0 0 1.374-1.374v-.005a1.374 1.374 0 0 0-1.374-1.374z" />
    </svg>
  );
}

// Register useGSAP plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const roles = [
  "Java & Spring Boot Specialist",
  "Software Engineer",
  "Backend & Cloud Systems",
  "Distributed Systems Developer",
  "200+ LeetCode Problem Solver",
];

export default function Hero() {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      // 1. Entrance timeline
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      // Left column entrance with rock-solid fromTo and clearProps
      tl.fromTo(
        ".hero-greeting",
        { y: -15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, clearProps: "transform,opacity" }
      )
        .fromTo(
          ".hero-name",
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity" },
          "-=0.2"
        )
        .fromTo(
          ".hero-headline-item",
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, clearProps: "transform,opacity" },
          "-=0.3"
        )
        .fromTo(
          ".hero-badge",
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, clearProps: "transform,opacity" },
          "-=0.3"
        )
        .fromTo(
          ".hero-description",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, clearProps: "transform,opacity" },
          "-=0.3"
        )
        .fromTo(
          ".hero-cta-btn",
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.7)",
            clearProps: "transform,opacity",
          },
          "-=0.2"
        )
        .fromTo(
          ".hero-profiles-bar",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, clearProps: "transform,opacity" },
          "-=0.2"
        )
        // Right column avatar entrance
        .fromTo(
          ".hero-avatar",
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.5)", clearProps: "transform,opacity" },
          "-=0.8"
        );

      // 2. Continuous GSAP Text Transition Sequence for Engineering Specializations
      const roleEl = heroRef.current.querySelector(".role-text-cycler");
      if (roleEl) {
        let currentIdx = 0;
        const cycleTl = gsap.timeline({ repeat: -1 });

        roles.forEach(() => {
          cycleTl
            .to(roleEl, {
              opacity: 0,
              y: -8,
              duration: 0.35,
              ease: "power2.in",
              delay: 2.6,
              onComplete: () => {
                currentIdx = (currentIdx + 1) % roles.length;
                roleEl.textContent = roles[currentIdx];
              },
            })
            .fromTo(
              roleEl,
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
            );
        });
      }
    },
    { scope: heroRef }
  );

  return (
    <section
      id="hero"
      ref={heroRef}
      className="min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative overflow-hidden py-16 sm:py-24"
    >
      {/* Ambient background glow */}
      <div
        className="absolute top-1/3 right-1/4 w-[500px] h-[350px] bg-[#3b82f6]/10 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
        {/* Left Column: Greeting, Name, Role, Description, CTAs */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* 1. Greeting */}
          <div className="hero-greeting">
            <span className="text-base sm:text-lg font-medium text-slate-300">
              Hello, I&apos;m
            </span>
          </div>

          {/* 2. Bold Name matching reference image */}
          <h1
            className="hero-name text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-none"
           
          >
            Udayraj Patil
          </h1>

          {/* 3. Primary Role Subtitle */}
          <div className="space-y-3">
            <h2
              className="hero-headline-item text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight leading-snug"
             
            >
              Software Developer &amp; Computer Science Student
            </h2>

            {/* Specialization Badge */}
            <div
              className="hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#3b82f6]/10 border border-[#3b82f6]/30 text-[#3b82f6] shadow-sm shadow-blue-950/40"
             
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="role-text-cycler font-mono tracking-tight min-w-[220px]">
                Java &amp; Spring Boot Specialist
              </span>
            </div>
          </div>

          {/* 4. Description Paragraph matching reference style */}
          <p
            className="hero-description text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed"
           
          >
            Building impactful digital solutions through clean code and modern architecture. Specialized in high-performance Java backends, Spring Boot microservices, and resilient cloud systems.
          </p>

          {/* 5. Staggered Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="#projects"
              className="hero-cta-btn group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3b82f6] hover:bg-blue-600 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
             
            >
              <FolderGit2 className="w-4 h-4" />
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href="/resume.pdf"
              download="Udayraj_Patil_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-sm shadow-cyan-950/40"
             
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>Download Resume</span>
            </a>

            <Link
              href="#contact"
              className="hero-cta-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700 bg-[#0f1422] hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5"
             
            >
              <Mail className="w-4 h-4 text-[#3b82f6]" />
              <span>Contact Me</span>
            </Link>

          </div>

          {/* Quick Direct Profile Access Bar */}
          <div
            className="hero-profiles-bar flex flex-wrap items-center gap-3 pt-3"
           
          >
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Direct Profiles:
            </span>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/udayraj-rgb"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-800 bg-[#0f1422] hover:bg-slate-800 hover:border-slate-600 hover:text-white text-slate-300 text-xs font-medium transition-all hover:scale-105 active:scale-95"
              >
                <GithubIcon className="text-slate-400 hover:text-white" />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/udayraj-patil-324466324/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-800 bg-[#0f1422] hover:bg-slate-800 hover:border-blue-500/40 hover:text-white text-slate-300 text-xs font-medium transition-all hover:scale-105 active:scale-95"
              >
                <LinkedinIcon className="text-[#3b82f6]" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://codeforces.com/profile/udayraj_patil"
                target="_blank"
                rel="noopener noreferrer"
                title="Codeforces Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-800 bg-[#0f1422] hover:bg-slate-800 hover:border-red-500/40 hover:text-white text-slate-300 text-xs font-medium transition-all hover:scale-105 active:scale-95"
              >
                <CodeforcesIcon />
                <span>Codeforces</span>
              </a>

              <a
                href="https://leetcode.com"
                target="_blank"
                rel="noopener noreferrer"
                title="LeetCode Profile"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-800 bg-[#0f1422] hover:bg-slate-800 hover:border-amber-500/40 hover:text-white text-slate-300 text-xs font-medium transition-all hover:scale-105 active:scale-95"
              >
                <LeetcodeIcon className="text-amber-400" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Big Circular Photo Frame matching reference image */}
        <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
          <div
            className="hero-avatar relative group"
           
          >
            {/* Ambient subtle glow ring */}
            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-blue-500/20 via-indigo-500/10 to-cyan-400/20 blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Circular photo container matching reference image */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[350px] lg:h-[350px] rounded-full p-1.5 bg-gradient-to-tr from-slate-700 via-slate-800 to-blue-500/40 shadow-2xl ring-4 ring-[#0b0f19] overflow-hidden">
              <Image
                src="/udayraj.jpg"
                alt="Udayraj Patil"
                width={360}
                height={360}
                priority
                className="w-full h-full object-cover object-top rounded-full group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Live Active Status Beacon */}
            <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0b0f19]/90 border border-slate-700 shadow-xl backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-medium text-slate-200">Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
