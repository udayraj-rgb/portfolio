"use client";

import { useRef, useState } from "react";
import ProjectModal from "./ProjectModal";
import {
  ArrowUpRight,
  Database,
  ExternalLink,
  FolderGit2,
  Layers,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

function GithubIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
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

const projectsData = [
  {
    id: "tejas-grid",
    title: "TEJAS GRID: Virtual Power Plant & Energy Management",
    summary:
      "Enterprise-grade Virtual Power Plant (VPP) coordinating renewable energy generation, battery storage, and demand-response across 20 university campuses.",
    category: "CleanTech & Distributed Systems",
    techStack: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker", "Node.js", "Open-Meteo API"],
    liveUrl: "https://github.com/udayraj-rgb/SVH-HYBRID-RENEWABLE-ENERGY-",
    sourceUrl: "https://github.com/udayraj-rgb/SVH-HYBRID-RENEWABLE-ENERGY-",
    image: "/tejas-grid.jpg",
    mockupGradient: "from-cyan-600/20 via-blue-600/10 to-transparent",
    architecture: {
      overview:
        "Engineered on an enterprise multi-tenant microservices architecture using Spring Boot, React, and PostgreSQL. Integrates real-time solar irradiance forecasting via Open-Meteo APIs to calculate campus generation quotas and battery charge curves. Employs JWT-based authentication and multi-tenant RBAC for secure campus admin access, while Node.js notification daemons trigger real-time WhatsApp demand-response alerts for grid balancing.",
      components: [
        {
          name: "Spring Boot VPP Core",
          detail: "Coordinates campus microgrids, battery dispatch algorithms, and energy metrics.",
        },
        {
          name: "Open-Meteo Forecaster",
          detail: "Ingests solar irradiance, cloud cover, and ambient temperature for predictive generation models.",
        },
        {
          name: "JWT & Multi-Tenant RBAC",
          detail: "Enforces campus-level isolation, operator permissions, and audit logging.",
        },
        {
          name: "Node.js Alert Service",
          detail: "Real-time WebSocket and WhatsApp API gateway for critical grid load shedding alerts.",
        },
      ],
    },
    database: {
      overview:
        "Normalized PostgreSQL relational schema tracking campus telemetry, solar generation capacity, battery state of charge (SoC), and dispatch schedules.",
      tables: [
        {
          name: "campus_meters",
          type: "PostgreSQL",
          columns: [
            { name: "campus_id UUID PRIMARY KEY", desc: "Unique campus microgrid node ID" },
            { name: "grid_frequency FLOAT", desc: "Real-time AC frequency in Hertz" },
            { name: "solar_output_kw FLOAT", desc: "Active solar generation output" },
            { name: "battery_soc_pct FLOAT", desc: "Battery state of charge percentage" },
          ],
        },
        {
          name: "demand_response_events",
          type: "PostgreSQL",
          columns: [
            { name: "event_id UUID PRIMARY KEY", desc: "Load reduction event reference" },
            { name: "target_reduction_kw FLOAT", desc: "Target campus power reduction" },
            { name: "alert_status VARCHAR", desc: "PENDING | DISPATCHED | ACKNOWLEDGED" },
            { name: "dispatched_at TIMESTAMP", desc: "WhatsApp notification timestamp" },
          ],
        },
      ],
    },
    challenges: [
      {
        title: "Multi-Campus Solar Forecasting Integration",
        solution:
          "Integrated Open-Meteo REST APIs to ingest solar irradiance and forecast generation quotas, pre-charging localized battery reserves ahead of peak tariff hours.",
      },
      {
        title: "Multi-Tenant Campus Isolation & Security",
        solution:
          "Architected Spring Security filter chains with JWT claims and PostgreSQL row-level security, ensuring complete data boundary isolation across 20 distinct campuses.",
      },
    ],
  },
  {
    id: "gramverse-ai",
    title: "GramVerse AI: AI-Powered Rural Governance Platform",
    summary:
      "AI-driven platform for rural governance and village planning, integrating Gemini API, RAG with LangChain, interactive Leaflet GIS dashboards, and geospatial PostgreSQL/PostGIS.",
    category: "GenAI & GovTech",
    techStack: ["Gemini API", "LangChain", "RAG", "FastAPI", "React", "TypeScript", "Leaflet", "PostgreSQL/PostGIS"],
    liveUrl: "https://github.com/udayraj-rgb",
    sourceUrl: "https://github.com/udayraj-rgb",
    image: "/gramverse-ai.jpg",
    mockupGradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
    architecture: {
      overview:
        "Engineered an AI-first rural governance ecosystem combining LangChain-based Retrieval-Augmented Generation (RAG) with Google Gemini API and high-speed geospatial infrastructure. Features interactive GIS dashboards rendered with Leaflet and TypeScript for real-time village amenity mapping, land allocation planning, and civic scheme eligibility verification. FastAPI asynchronous microservices manage geospatial vector embeddings and PostGIS spatial queries.",
      components: [
        {
          name: "Gemini & LangChain RAG Core",
          detail: "Retrieval-Augmented Generation pipeline indexing government schemes, regional policies, and citizen queries.",
        },
        {
          name: "FastAPI Geospatial Backend",
          detail: "Async REST APIs handling spatial queries, geo-tagging, and high-concurrency civic analytics.",
        },
        {
          name: "PostGIS Spatial Database",
          detail: "PostgreSQL with PostGIS extension managing spatial polygons, village boundaries, and infrastructure telemetry.",
        },
        {
          name: "Leaflet GIS Dashboard",
          detail: "Interactive TypeScript mapping interface with heatmaps, resource layers, and village project tracking.",
        },
      ],
    },
    database: {
      overview:
        "PostgreSQL database with PostGIS spatial indexing for village boundaries, land parcels, and vector embeddings of welfare policies.",
      tables: [
        {
          name: "village_amenities",
          type: "PostGIS Collection",
          columns: [
            { name: "amenity_id UUID PRIMARY KEY", desc: "Unique infrastructure node identifier" },
            { name: "geom GEOMETRY(Point, 4326)", desc: "Geographic coordinates of rural resource" },
            { name: "category VARCHAR", desc: "Healthcare | Water | Schools | Electricity" },
            { name: "operational_status VARCHAR", desc: "FUNCTIONAL | REPAIR_NEEDED" },
          ],
        },
        {
          name: "rag_scheme_embeddings",
          type: "PostgreSQL / pgvector",
          columns: [
            { name: "scheme_id UUID PRIMARY KEY", desc: "Government welfare scheme reference" },
            { name: "embedding VECTOR(768)", desc: "Semantic vector for RAG policy retrieval" },
            { name: "eligibility_criteria TEXT", desc: "Standardized rural eligibility guidelines" },
          ],
        },
      ],
    },
    challenges: [
      {
        title: "Contextual RAG Retrieval for Regional Policies",
        solution:
          "Optimized chunking strategies and hybrid dense vector retrieval to accurately answer rural scheme queries in regional contexts with zero hallucination.",
      },
      {
        title: "High-Performance Geospatial Rendering",
        solution:
          "Implemented GeoJSON vector tiling and spatial indexing in PostGIS, ensuring sub-second rendering across thousands of rural land plots.",
      },
    ],
  },
  {
    id: "hydrotwin-phm",
    title: "HydroTwin-PHM: Digital Twin & Predictive Health Management",
    summary:
      "Digital Twin simulation for an IoT-based water purifier using ESP32, FreeRTOS, and real-time Chart.js telemetry dashboards to predict filter health and detect membrane fouling.",
    category: "IoT & Predictive Analytics",
    techStack: ["ESP32", "FreeRTOS", "IoT", "Machine Learning", "Chart.js", "Predictive Analytics", "C++"],
    liveUrl: "https://github.com/udayraj-rgb",
    sourceUrl: "https://github.com/udayraj-rgb",
    image: "/hydrotwin-phm.jpg",
    mockupGradient: "from-cyan-600/20 via-blue-600/10 to-transparent",
    architecture: {
      overview:
        "Full-stack cyber-physical Digital Twin for IoT water purifiers leveraging ESP32 microcontrollers and FreeRTOS preemptive multitasking. Ingests flow rates, pressure sensors, and total dissolved solids (TDS) metrics to continuously calculate hydraulic resistance and membrane degradation. Machine learning models compute Remaining Useful Life (RUL) and schedule predictive maintenance before filter clogging or membrane fouling occurs.",
      components: [
        {
          name: "ESP32 & FreeRTOS Firmware",
          detail: "Real-time task scheduling for sensor telemetry, pressure transducers, and safety cut-offs.",
        },
        {
          name: "Predictive PHM Engine",
          detail: "Algorithmic regression models calculating Remaining Useful Life (RUL) and membrane fouling thresholds.",
        },
        {
          name: "Chart.js Telemetry Dashboard",
          detail: "High-frequency live time-series visualizer showing hydraulic resistance curves and water quality metrics.",
        },
        {
          name: "Adaptive Anti-Scaling Controller",
          detail: "Autonomous feedback loop adjusting pulse flushing and anti-scaling cycles based on water hardness.",
        },
      ],
    },
    database: {
      overview:
        "Time-series sensor telemetry store indexing hydraulic resistance, differential pressure, and remaining useful life projections.",
      tables: [
        {
          name: "purifier_telemetry",
          type: "Time-Series Store",
          columns: [
            { name: "device_id VARCHAR", desc: "Unique IoT purifier hardware identifier" },
            { name: "flow_rate_lpm FLOAT", desc: "Live filtered water flow in liters per minute" },
            { name: "hydraulic_resistance FLOAT", desc: "Membrane pressure drop ratio" },
            { name: "timestamp TIMESTAMP", desc: "High-frequency telemetry logging time" },
          ],
        },
        {
          name: "maintenance_forecasts",
          type: "PostgreSQL",
          columns: [
            { name: "forecast_id UUID PRIMARY KEY", desc: "Predictive maintenance incident reference" },
            { name: "current_rul_hours FLOAT", desc: "Remaining Useful Life projection in hours" },
            { name: "fouling_risk_level VARCHAR", desc: "LOW | MODERATE | CRITICAL" },
          ],
        },
      ],
    },
    challenges: [
      {
        title: "Real-Time Sensor Telemetry under Constrained Hardware",
        solution:
          "Engineered non-blocking circular buffers and FreeRTOS task prioritization on ESP32 to prevent memory exhaustion and guarantee 100ms sensor sampling.",
      },
      {
        title: "Accurate Remaining Useful Life (RUL) Estimation",
        solution:
          "Developed an adaptive decay model accounting for nonlinear flux decline, achieving predictive filter replacement warnings 14 days in advance.",
      },
    ],
  },
  {
    id: "arogya-sahayak",
    title: "Arogya Sahayak (HealthBot): AI Healthcare Assistant",
    summary:
      "Intelligent medical assistant achieving 85–90% prediction accuracy on symptom datasets with sub-3 second response latencies and multilingual speech capabilities.",
    category: "AI / ML Healthcare",
    techStack: ["Python", "Machine Learning", "FastAPI", "NLP", "Speech-to-Text", "TTS"],
    liveUrl: "https://github.com/udayraj-rgb/Arogya-Sahayak",
    sourceUrl: "https://github.com/udayraj-rgb/Arogya-Sahayak",
    image: "/arogya-sahayak.jpg",
    mockupGradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
    architecture: {
      overview:
        "Multi-stage diagnostic pipeline powered by Python ML models trained on clinical symptom-disease datasets. Features a speech-to-text audio ingestion layer that transcribes regional language queries, executes NLP feature extraction, and performs symptom scoring in under 3 seconds. Offers automated doctor specialty recommendations, emergency triage protocols, and mental wellness modules.",
      components: [
        {
          name: "Diagnostic Inference Engine",
          detail: "Ensemble classifier delivering 85-90% accuracy on validated symptom datasets.",
        },
        {
          name: "Low-Latency REST Gateway",
          detail: "FastAPI asynchronous workers optimized for sub-3 second end-to-end response times.",
        },
        {
          name: "Multilingual Speech Pipeline",
          detail: "Neural STT/TTS models enabling voice-first consultations across regional dialects.",
        },
        {
          name: "Triage & Emergency Router",
          detail: "Heuristic priority queue triggering immediate assistance protocols for acute symptoms.",
        },
      ],
    },
    database: {
      overview:
        "High-speed document store for symptom taxonomy, disease ontology embeddings, and anonymous consultation logs.",
      tables: [
        {
          name: "symptom_profiles",
          type: "MongoDB Collection",
          columns: [
            { name: "session_id UUID", desc: "Anonymous patient diagnostic session ID" },
            { name: "symptoms Array<String>", desc: "Extracted clinical symptoms" },
            { name: "confidence_score FLOAT", desc: "Prediction probability (85-90%)" },
            { name: "recommended_specialty String", desc: "e.g. Cardiology, Pulmonology" },
          ],
        },
        {
          name: "emergency_facilities",
          type: "PostgreSQL",
          columns: [
            { name: "facility_id UUID PRIMARY KEY", desc: "Hospital/clinic identifier" },
            { name: "geo_location POINT", desc: "Coordinates for nearest emergency routing" },
            { name: "helpline_contact VARCHAR", desc: "Direct medical hotline" },
          ],
        },
      ],
    },
    challenges: [
      {
        title: "Sub-3 Second Diagnostic Latency",
        solution:
          "Optimized model inference graphs and implemented FastAPI connection pooling, reducing end-to-end classification latency from 5.4s to under 2.8s.",
      },
      {
        title: "Multilingual Speech-to-Text Accuracy",
        solution:
          "Implemented acoustic noise reduction filters and domain-specific medical phonetic dictionaries to reliably process regional accents and dialects.",
      },
    ],
  },
  {
    id: "citizen-complaints",
    title: "Citizen Complaint Management System",
    summary:
      "Enterprise civic issue resolution platform featuring 30+ tested REST APIs, lifecycle tracking, validation, exception handling, and Maven builds.",
    category: "Enterprise Backend",
    techStack: ["Java", "Spring Boot", "MongoDB", "REST APIs", "Postman", "Maven"],
    liveUrl: "https://github.com/udayraj-rgb",
    sourceUrl: "https://github.com/udayraj-rgb",
    image: "/citizen-portal.jpg",
    mockupGradient: "from-indigo-600/20 via-blue-600/10 to-transparent",
    architecture: {
      overview:
        "Enterprise-grade civic resolution platform built on Spring Boot and MongoDB. Features 30+ meticulously designed and Postman-tested REST APIs spanning complaint registration, geo-tagging, municipal department routing, status escalation, and citizen feedback. Implements strict bean validation (JSR-380), custom global exception handlers, and idempotent status mutation.",
      components: [
        {
          name: "Spring Boot REST API Suite",
          detail: "30+ endpoints handling registration, status tracking, SLAs, and admin moderation.",
        },
        {
          name: "MongoDB Persistence Layer",
          detail: "Flexible document schemas accommodating varying municipal grievance metadata.",
        },
        {
          name: "Global Exception Handler",
          detail: "Custom ControllerAdvice mapping HTTP status codes with structured JSON error responses.",
        },
        {
          name: "Automated Build & Postman Suite",
          detail: "Maven dependency lifecycle with automated collection runner validation.",
        },
      ],
    },
    database: {
      overview:
        "MongoDB document collections indexing complaints by citizen ID, municipal ward, and resolution timeline.",
      tables: [
        {
          name: "complaints",
          type: "MongoDB Collection",
          columns: [
            { name: "_id ObjectId PRIMARY KEY", desc: "Unique complaint tracking identifier" },
            { name: "citizen_id String", desc: "Registered citizen identifier" },
            { name: "category String", desc: "Roads | Sanitation | Electricity | Water" },
            { name: "status String", desc: "SUBMITTED | IN_PROGRESS | RESOLVED" },
            { name: "created_at Date", desc: "Submission timestamp for SLA tracking" },
          ],
        },
        {
          name: "department_slas",
          type: "MongoDB Collection",
          columns: [
            { name: "dept_id String", desc: "Municipal department code" },
            { name: "target_sla_hours Int", desc: "Resolution deadline commitment" },
            { name: "escalation_email String", desc: "Supervisory escalation contact" },
          ],
        },
      ],
    },
    challenges: [
      {
        title: "Reliable CRUD Operations & Exception Handling",
        solution:
          "Engineered custom `@ControllerAdvice` global handlers and JSR-380 validation constraints across all 30+ REST APIs to ensure zero unhandled 500 server crashes.",
      },
      {
        title: "Automated Regression Testing Across 30+ Endpoints",
        solution:
          "Constructed comprehensive Postman collections with parameterized environments and integrated Maven build phases to guarantee schema compliance before release.",
      },
    ],
  },
];

function ProjectCard({ project, onOpenModal }) {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Calculate cursor relative position for 3D tilt tracking
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const maxTilt = 10; // Maximum tilt angle in degrees
    const rotateX = ((centerY - y) / centerY) * maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setRotate({ x: rotateX, y: rotateY });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.15,
    });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <div style={{ perspective: "1000px" }} className="w-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transition: isHovered
            ? "transform 0.08s ease-out"
            : "transform 0.5s ease-out",
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
        className="project-card relative rounded-2xl border border-slate-800 bg-[#0f1422]/90 hover:bg-[#111827] hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10 transition-colors duration-300 flex flex-col justify-between overflow-hidden group"
      >
        {/* Dynamic Light Glare Overlay */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, ${glare.opacity}), transparent 60%)`,
          }}
          aria-hidden="true"
        />

        <div>
          {/* Project Image & Visual Mockup */}
          <div className="h-52 sm:h-56 w-full relative overflow-hidden bg-[#0b0f19] border-b border-slate-800 flex flex-col justify-between p-4 sm:p-5">
            {/* Background Project Image */}
            {project.image && (
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            )}

            {/* Gradient Overlays for Readability and Depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f1422] via-[#0f1422]/50 to-black/40 pointer-events-none" />
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.mockupGradient} mix-blend-overlay pointer-events-none`}
            />

            {/* Ambient Graphic Dot Matrix */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

            {/* Top Bar: Category Pill & Action Buttons */}
            <div className="flex items-center justify-between relative z-10">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0b0f19]/80 border border-white/15 text-white backdrop-blur-md shadow-lg shadow-black/50">
                {project.category}
              </span>

              <div className="flex items-center gap-2">
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-[#0b0f19]/80 border border-white/15 text-slate-300 hover:text-white hover:border-slate-400 backdrop-blur-md transition-colors shadow-lg shadow-black/50"
                  aria-label="GitHub Repository"
                  onClick={(e) => e.stopPropagation()}
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-[#0b0f19]/80 border border-white/15 text-slate-300 hover:text-[#3b82f6] hover:border-blue-500/50 backdrop-blur-md transition-colors shadow-lg shadow-black/50"
                  aria-label="Live Demo Link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Architecture Preview Tag */}
            <div className="flex items-center gap-2 text-xs text-slate-200 font-mono relative z-10 px-2.5 py-1 rounded-md bg-[#0b0f19]/85 border border-white/15 backdrop-blur-md w-fit shadow-md shadow-black/50">
              <Workflow className="w-3.5 h-3.5 text-[#3b82f6]" />
              <span>Full-Stack Architecture</span>
            </div>
          </div>

          {/* Project Details Content */}
          <div className="p-6 space-y-4">
            <h3 className="text-xl font-bold text-white group-hover:text-blue-200 transition-colors">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {project.summary}
            </p>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-800/80 border border-slate-700/50 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button: View Architecture */}
        <div className="p-6 pt-0 mt-2">
          <button
            type="button"
            onClick={() => onOpenModal(project)}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-800/90 hover:bg-[#3b82f6] text-slate-200 hover:text-white font-semibold text-xs transition-all duration-200 border border-slate-700 hover:border-blue-500 shadow-md group-hover:shadow-blue-500/20"
          >
            <Workflow className="w-4 h-4" />
            <span>View Architecture</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsData.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpenModal={handleOpenModal}
          />
        ))}
      </div>

      {/* Technical Detail Architecture Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
