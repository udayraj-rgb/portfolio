"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, ArrowRight, Moon, Sun, Download } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

// Inline brand SVGs for guaranteed bundling stability
function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" {...props}>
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
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function CodeforcesIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" {...props}>
      <rect x="2" y="9" width="4.5" height="12" rx="1.5" fill="#318CE7" />
      <rect x="9.5" y="3" width="4.5" height="18" rx="1.5" fill="#FFD43B" />
      <rect x="17" y="12" width="4.5" height="9" rx="1.5" fill="#E24A4A" />
    </svg>
  );
}

function LeetcodeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" {...props}>
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 7.64l4.353-4.664c.54-.54.54-1.414 0-1.955A1.374 1.374 0 0 0 13.483 0zm-2.88 9.387a1.374 1.374 0 0 0-1.374 1.374v.005a1.374 1.374 0 0 0 1.374 1.374h7.942a1.374 1.374 0 0 0 1.374-1.374v-.005a1.374 1.374 0 0 0-1.374-1.374z" />
    </svg>
  );
}

const navLinks = [
  { name: "Hero", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isNightMode, setIsNightMode] = useState(true);

  // Initialize theme on mount
  useEffect(() => {
    const saved = localStorage.getItem("site-theme");
    if (saved === "light") {
      setIsNightMode(false);
      document.documentElement.classList.add("light-mode");
    } else {
      setIsNightMode(true);
      document.documentElement.classList.remove("light-mode");
    }
  }, []);

  const toggleTheme = () => {
    setIsNightMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.remove("light-mode");
        localStorage.setItem("site-theme", "night");
      } else {
        document.documentElement.classList.add("light-mode");
        localStorage.setItem("site-theme", "light");
      }
      return next;
    });
  };

  // Track scroll position for subtle depth enhancement
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll and handle Escape key when mobile menu is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md border-b border-slate-800 ${
          scrolled ? "bg-[#0b0f19]/90 shadow-lg shadow-black/20" : "bg-[#0b0f19]/75"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:pr-28 lg:pr-36 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <Link
            href="#hero"
            className="group flex items-center space-x-2 text-lg sm:text-xl font-bold tracking-tight"
          >
            <span className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[#3b82f6] group-hover:border-blue-400/50 transition-colors">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent group-hover:from-white group-hover:via-blue-200 group-hover:to-[#3b82f6] transition-all duration-300 font-extrabold">
              Udayraj Patil
            </span>
          </Link>

          {/* Desktop Center/Right: Availability Badge, Nav Links, Profiles, Resume & Mode Toggle */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
            {/* Live Availability Badge Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shadow-sm shadow-emerald-950/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="hidden xl:inline">Available for Opportunities</span>
              <span className="xl:hidden">Available</span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="flex items-center space-x-0.5 lg:space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-2.5 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Quick Direct Profile Access Icons */}
            <div className="hidden lg:flex items-center gap-1 p-1 rounded-full border border-slate-800 bg-slate-900/80">
              <a
                href="https://github.com/udayraj-rgb"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Profile"
                className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-all hover:scale-110"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span className="sr-only">GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/udayraj-patil-324466324/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn Profile"
                className="p-1.5 rounded-full text-slate-400 hover:text-[#3b82f6] hover:bg-slate-800 transition-all hover:scale-110"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span className="sr-only">LinkedIn</span>
              </a>

              <a
                href="https://codeforces.com/profile/udayraj_patil"
                target="_blank"
                rel="noopener noreferrer"
                title="Codeforces Profile"
                className="p-1.5 rounded-full text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-all hover:scale-110"
              >
                <CodeforcesIcon className="w-3.5 h-3.5" />
                <span className="sr-only">Codeforces</span>
              </a>

              <a
                href="https://leetcode.com"
                target="_blank"
                rel="noopener noreferrer"
                title="LeetCode Profile (200+ Solved)"
                className="p-1.5 rounded-full text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-all hover:scale-110"
              >
                <LeetcodeIcon className="w-3.5 h-3.5" />
                <span className="sr-only">LeetCode</span>
              </a>
            </div>

            {/* Resume Download Pill Button */}
            <a
              href="/resume.pdf"
              download="Udayraj_Patil_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-[#3b82f6] hover:text-white text-xs font-semibold hover:border-blue-400 transition-all hover:scale-105 active:scale-95 shadow-sm shadow-blue-950/40"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Right Controls: Top Corner Mode Toggle & Hamburger Menu */}
          <div className="flex md:hidden items-center space-x-2.5">
            {/* Mobile Top-Corner Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Night/Light mode"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-cyan-400/30 bg-slate-900/80 text-cyan-300 hover:bg-slate-800 text-xs font-medium transition-colors"
            >
              {isNightMode ? (
                <Moon className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              )}
              <span className="text-[11px] text-slate-300">
                {isNightMode ? "Night" : "Light"}
              </span>
            </button>

            {/* Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6] transition-colors"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Standalone Desktop Top-Right Corner Theme Toggle */}
      <div className="hidden md:flex fixed top-3.5 right-4 sm:top-4 sm:right-6 lg:top-5 lg:right-8 z-[60]">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle Night/Light mode"
          className="group flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-700/80 bg-[#0f1422]/90 backdrop-blur-md hover:border-cyan-400/60 hover:bg-[#131b2e] text-xs font-semibold text-slate-200 hover:text-white shadow-lg shadow-black/50 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <div
            className={`w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 group-hover:rotate-12 ${
              isNightMode
                ? "bg-[#082f49] text-cyan-300 border border-cyan-500/30 shadow-inner"
                : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
            }`}
          >
            {isNightMode ? (
              <Moon className="w-3 h-3 fill-cyan-400 text-cyan-400" />
            ) : (
              <Sun className="w-3 h-3 text-amber-400" />
            )}
          </div>
          <span className="text-slate-200 font-semibold tracking-tight">
            {isNightMode ? "Night" : "Light"}
          </span>
        </button>
      </div>

      {/* Mobile Drawer (Slide-in from right) */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[70] md:hidden">
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Sliding Drawer Container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 240 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-[#0b0f19] border-l border-slate-800 shadow-2xl flex flex-col justify-between p-6 z-10"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                  <div className="flex items-center space-x-2">
                    <span className="p-1 rounded bg-blue-500/10 text-[#3b82f6]">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <span className="text-base font-bold text-white tracking-tight">
                      Navigation
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800 transition-colors"
                    aria-label="Close navigation drawer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Navigation Links */}
                <nav className="mt-6 flex flex-col space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium text-slate-200 hover:text-white hover:bg-slate-800/70 border border-transparent hover:border-slate-700/60 transition-all duration-200"
                    >
                      <span>{link.name}</span>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#3b82f6] group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                </nav>

                {/* Mobile Quick Profiles & Resume Download */}
                <div className="mt-6 pt-4 border-t border-slate-800 space-y-3">
                  <a
                    href="/resume.pdf"
                    download="Udayraj_Patil_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 text-xs font-semibold hover:bg-cyan-500/20 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume (PDF)</span>
                  </a>

                  <div className="flex items-center justify-around p-2 rounded-xl border border-slate-800 bg-slate-900/60">
                    <a
                      href="https://github.com/udayraj-rgb"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-white"
                      title="GitHub"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/udayraj-patil-324466324/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-[#3b82f6]"
                      title="LinkedIn"
                    >
                      <LinkedinIcon className="w-4 h-4" />
                    </a>
                    <a
                      href="https://codeforces.com/profile/udayraj_patil"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-red-400"
                      title="Codeforces"
                    >
                      <CodeforcesIcon className="w-4 h-4" />
                    </a>
                    <a
                      href="https://leetcode.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-amber-400"
                      title="LeetCode"
                    >
                      <LeetcodeIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Drawer Footer with Theme Toggle & Availability Status */}
              <div className="pt-6 border-t border-slate-800 space-y-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle Night/Light mode"
                  className="w-full flex items-center justify-between p-3 rounded-xl border border-cyan-400/30 bg-slate-900/90 text-xs font-medium text-slate-200 shadow-sm"
                >
                  <span className="text-slate-300">Theme Mode</span>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        isNightMode
                          ? "bg-[#082f49] text-cyan-300"
                          : "bg-amber-500/20 text-amber-400"
                      }`}
                    >
                      {isNightMode ? (
                        <Moon className="w-3 h-3 fill-cyan-400 text-cyan-400" />
                      ) : (
                        <Sun className="w-3 h-3 text-amber-400" />
                      )}
                    </div>
                    <span className="font-semibold text-white">
                      {isNightMode ? "Night mode" : "Light mode"}
                    </span>
                  </div>
                </button>

                <div className="flex items-center gap-2.5 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="font-medium">Available for Opportunities</span>
                </div>
                <p className="text-[11px] text-slate-500 text-center">
                  Press Escape or tap outside to dismiss
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
