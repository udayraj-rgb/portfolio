"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Binary,
  Boxes,
  Cloud,
  Code2,
  Cpu,
  Database,
  Flame,
  Layers,
  LayoutGrid,
  Network,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";

// Structured array of technical skills from Udayraj Patil's resume
const skillsData = [
  // Backend
  {
    name: "Spring Boot & Microservices",
    category: "Backend",
    level: "Expert",
    description: "Enterprise REST APIs, dependency injection, and microservices architecture.",
    icon: Server,
  },
  {
    name: "REST APIs & JPA/Hibernate",
    category: "Backend",
    level: "Expert",
    description: "30+ tested REST endpoints with validation, CRUD exception handling, and Maven.",
    icon: Network,
  },
  {
    name: "Apache Kafka",
    category: "Backend",
    level: "Advanced",
    description: "Distributed event streaming, producer/consumer topics, and zero-loss pipelines.",
    icon: Zap,
  },
  {
    name: "Node.js",
    category: "Backend",
    level: "Advanced",
    description: "Real-time services, webhooks, and WhatsApp demand-response notification alerts.",
    icon: Cpu,
  },
  {
    name: "FastAPI",
    category: "Backend",
    level: "Advanced",
    description: "Asynchronous high-performance REST APIs, Pydantic validation, and ML model serving.",
    icon: Zap,
  },
  // Languages
  {
    name: "Java",
    category: "Languages",
    level: "Expert",
    description: "Core & Advanced Java, OOP design patterns, multithreading, concurrency, streams, and JVM fundamentals.",
    icon: Code2,
  },
  {
    name: "C++",
    category: "Languages",
    level: "Advanced",
    description: "Algorithmic problem solving, STL, memory optimization, and OOP principles.",
    icon: Binary,
  },
  {
    name: "Python",
    category: "Languages",
    level: "Advanced",
    description: "AI-powered healthcare assistant (Arogya Sahayak), NLP, and data modeling.",
    icon: Sparkles,
  },
  {
    name: "JavaScript",
    category: "Languages",
    level: "Advanced",
    description: "Modern ES6+, async runtimes, event handling, and full-stack integration.",
    icon: Code2,
  },

  // Cloud & DevOps
  {
    name: "AWS (EC2, S3, IAM)",
    category: "Cloud & DevOps",
    level: "Advanced",
    description: "Cloud compute provisioning, secure IAM role configurations, and storage buckets.",
    icon: Cloud,
  },
  {
    name: "Docker & Kubernetes",
    category: "Cloud & DevOps",
    level: "Advanced",
    description: "Containerization across 20 campuses for TEJAS GRID and container orchestration.",
    icon: Boxes,
  },
  {
    name: "CI/CD & GitHub Actions",
    category: "Cloud & DevOps",
    level: "Advanced",
    description: "Automated test suites, continuous deployment workflows, and Jenkins pipelines.",
    icon: Workflow,
  },
  {
    name: "Terraform & Ansible",
    category: "Cloud & DevOps",
    level: "Proficient",
    description: "Infrastructure as Code (IaC) and automated configuration management.",
    icon: Terminal,
  },

  // Databases
  {
    name: "MongoDB (Certified DBA)",
    category: "Databases",
    level: "Expert",
    description: "MongoDB Database Administrator Associate: document schemas, indexing & queries.",
    icon: Database,
  },
  {
    name: "PostgreSQL",
    category: "Databases",
    level: "Advanced",
    description: "Relational modeling, multi-tenant RBAC schemas for TEJAS GRID VPP, and indexing.",
    icon: Database,
  },
  {
    name: "MySQL",
    category: "Databases",
    level: "Advanced",
    description: "Relational database normalization, complex SQL joins, and transaction safety.",
    icon: Database,
  },
  {
    name: "Redis",
    category: "Databases",
    level: "Advanced",
    description: "In-memory caching, token management, rate limiting, and low-latency storage.",
    icon: Flame,
  },

  // Frontend
  {
    name: "React JS",
    category: "Frontend",
    level: "Advanced",
    description: "Interactive responsive interfaces, state management, and modern component architecture.",
    icon: Boxes,
  },
  {
    name: "TypeScript",
    category: "Frontend",
    level: "Advanced",
    description: "Type-safe interfaces, generics, modern tooling, and GIS mapping component architecture.",
    icon: Code2,
  },
  {
    name: "HTML5 & CSS3",
    category: "Frontend",
    level: "Advanced",
    description: "Semantic web design, modern responsive layouts, and accessible UI engineering.",
    icon: Palette,
  },

  // CS Core & Tools

  {
    name: "OOPs & Software Engg",
    category: "CS Core & Tools",
    level: "Expert",
    description: "Clean architecture, SOLID principles, design patterns, and robust software design.",
    icon: LayoutGrid,
  },
  {
    name: "Computer Networks & OS",
    category: "CS Core & Tools",
    level: "Advanced",
    description: "TCP/IP, protocols, process synchronization, memory virtualization, and Google certified.",
    icon: Network,
  },
  {
    name: "Git, Linux & Postman",
    category: "CS Core & Tools",
    level: "Expert",
    description: "Version control, Linux shell scripting, Postman API suites, Maven builds, and IntelliJ.",
    icon: Terminal,
  },
];

const categories = [
  "All",
  "Backend",
  "Languages",
  "Cloud & DevOps",
  "Databases",
  "Frontend",
  "CS Core & Tools",
];

// Proficiency level badge color mappings
const levelBadgeStyles = {
  Expert: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  Advanced: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  Proficient: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Category Tab Button Controllers */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-xl border border-slate-800 bg-[#0f1422]/60 backdrop-blur-sm max-w-2xl mx-auto">
        {categories.map((category) => {
          const count =
            category === "All"
              ? skillsData.length
              : skillsData.filter((s) => s.category === category).length;
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`relative px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                isActive
                  ? "text-white shadow-lg shadow-blue-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              {/* Active Tab Background Pill Animation */}
              {isActive && (
                <motion.div
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 rounded-lg bg-[#3b82f6] -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span>{category}</span>
              <span
                className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                  isActive
                    ? "bg-blue-700/60 text-white"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Filterable Skills Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => {
            const Icon = skill.icon;
            const badgeClass =
              levelBadgeStyles[skill.level] || levelBadgeStyles.Proficient;

            return (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.85, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: -15 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="skill-card group p-5 rounded-xl border border-slate-800 bg-[#0f1422]/80 hover:bg-[#111827] hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between"
                style={{ willChange: "transform, opacity" }}
              >
                <div>
                  {/* Card Header: Icon & Proficiency Level */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[#3b82f6] group-hover:scale-110 group-hover:border-blue-400/40 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[11px] font-semibold tracking-wide px-2.5 py-0.5 rounded-full border ${badgeClass}`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  {/* Skill Name & Domain Category */}
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white group-hover:text-blue-200 transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer: Category Tag */}
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="font-mono text-slate-400">
                    {skill.category}
                  </span>
                  <span className="opacity-0 group-hover:opacity-100 text-[#3b82f6] transition-opacity duration-200 font-medium">
                    Verified Skill →
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
