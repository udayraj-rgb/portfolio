"use client";

import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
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

  return (
    <div className="fixed top-4 right-4 sm:top-5 sm:right-6 z-50">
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
        <span className="font-semibold tracking-tight">
          {isNightMode ? "Night" : "Light"}
        </span>
      </button>
    </div>
  );
}
