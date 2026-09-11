"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Layers,
  Sparkles,
  Workflow,
  X,
  Zap,
} from "lucide-react";

function GithubIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function ProjectModal({ project, isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState("architecture");

  // Lock body scroll and handle Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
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
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative w-full max-w-3xl bg-[#0f1422] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header with Creative Project Backdrop */}
            <div className="relative border-b border-slate-800 bg-[#0b0f19] overflow-hidden">
              {project.image && (
                <div className="absolute inset-0 z-0 opacity-25 pointer-events-none">
                  <img
                    src={project.image}
                    alt=""
                    className="w-full h-full object-cover object-center filter blur-[2px] scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0f1422] via-[#0f1422]/90 to-[#0f1422]/70" />
                </div>
              )}

              <div className="relative z-10 p-6 sm:p-8 flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/15 text-[#3b82f6] border border-blue-500/30 backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="text-xs text-slate-500">•</span>
                    <span className="text-xs text-slate-300 font-mono">
                      System Architecture
                    </span>
                  </div>
                  <h2
                    id="modal-title"
                    className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                  >
                    {project.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {project.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-700/60 backdrop-blur-sm transition-colors shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-800 bg-[#0b0f19]/30 px-6 pt-2">
              {[
                { id: "architecture", label: "System Architecture", icon: Workflow },
                { id: "database", label: "Database Schema", icon: Database },
                { id: "challenges", label: "Engineering Challenges", icon: Zap },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 transition-all duration-200 ${
                      isActive
                        ? "border-[#3b82f6] text-[#3b82f6]"
                        : "border-transparent text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Modal Body Content (Scrollable) */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 text-slate-300 text-sm leading-relaxed">
              {/* Tab 1: Architecture Overview */}
              {activeTab === "architecture" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl border border-slate-800 bg-[#0b0f19]/80 space-y-2">
                    <div className="flex items-center gap-2 text-white font-semibold text-xs uppercase tracking-wider">
                      <Workflow className="w-4 h-4 text-[#3b82f6]" />
                      <span>Data Pipeline & Service Topology</span>
                    </div>
                    <p className="text-xs text-slate-400">
                      {project.architecture.overview}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {project.architecture.components.map((comp, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-lg border border-slate-800/80 bg-[#0b0f19]/40 space-y-1"
                      >
                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                          {comp.name}
                        </span>
                        <p className="text-xs text-slate-400 leading-normal">
                          {comp.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Database Schema */}
              {activeTab === "database" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl border border-slate-800 bg-[#0b0f19]/80 space-y-2">
                    <div className="flex items-center gap-2 text-white font-semibold text-xs uppercase tracking-wider">
                      <Database className="w-4 h-4 text-emerald-400" />
                      <span>Relational & Storage Design</span>
                    </div>
                    <p className="text-xs text-slate-400">
                      {project.database.overview}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {project.database.tables.map((table, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-lg border border-slate-800/80 bg-[#0b0f19]/40 space-y-2 font-mono text-xs"
                      >
                        <div className="flex items-center justify-between text-white font-bold pb-1.5 border-b border-slate-800">
                          <span className="text-emerald-400">table {table.name}</span>
                          <span className="text-[11px] text-slate-500 font-normal">
                            {table.type}
                          </span>
                        </div>
                        <ul className="text-slate-400 space-y-1 pt-1">
                          {table.columns.map((col, cIdx) => (
                            <li key={cIdx} className="flex justify-between">
                              <span className="text-slate-300">• {col.name}</span>
                              <span className="text-slate-500">{col.desc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Engineering Challenges */}
              {activeTab === "challenges" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl border border-slate-800 bg-[#0b0f19]/80 space-y-2">
                    <div className="flex items-center gap-2 text-white font-semibold text-xs uppercase tracking-wider">
                      <Zap className="w-4 h-4 text-amber-400" />
                      <span>Technical Bottlenecks & Solutions</span>
                    </div>
                    <p className="text-xs text-slate-400">
                      Core performance hurdles encountered during load testing
                      and the architectural solutions devised.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {project.challenges.map((ch, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-lg border border-slate-800/80 bg-[#0b0f19]/40 space-y-2"
                      >
                        <h4 className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                          <span>Problem:</span>
                          <span className="text-white">{ch.title}</span>
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          <strong className="text-slate-200">Solution:</strong>{" "}
                          {ch.solution}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer with Actions */}
            <div className="p-6 border-t border-slate-800 bg-[#0b0f19]/80 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800 text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={project.sourceUrl || "https://github.com/udayraj-rgb"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>

                <a
                  href={project.liveUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3b82f6] hover:bg-blue-600 text-xs font-semibold text-white transition-colors shadow-md shadow-blue-500/20"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
