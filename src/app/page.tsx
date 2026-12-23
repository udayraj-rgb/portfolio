import ThemeToggle from "@/components/ThemeToggle";
import InteractiveScrollFX from "@/components/InteractiveScrollFX";
import Hero from "@/components/Hero";
import StatsCounter from "@/components/StatsCounter";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import ContactForm from "@/components/ContactForm";
import ScrollSection from "@/components/ScrollSection";
import ScrollProgress from "@/components/ScrollProgress";
import CursorSpotlight from "@/components/CursorSpotlight";
import CustomCursor from "@/components/CustomCursor";
import {
  FolderGit2,
  Mail,
  Terminal,
  User,
  CheckCircle2,
  Sparkles,
  Award,
  GraduationCap,
  ShieldCheck,
  BookOpen,
  ExternalLink,
  Trophy,
  Medal,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-deep-slate text-slate-100 flex flex-col selection:bg-[#3b82f6]/30 selection:text-white relative">
      {/* 1. Precision Velocity-Oriented Cyan Arrow Cursor (Image 3) */}
      <CustomCursor />

      {/* 2. GSAP Scroll Progress Bar & Floating Back-To-Top */}
      <ScrollProgress />

      {/* 3. GSAP 120 FPS Ambient GPU Cursor Spotlight */}
      <CursorSpotlight />

      {/* 4. Interactive Atmospheric Parallax & Upward Scroll Dynamics */}
      <InteractiveScrollFX />

      {/* Standalone Dark / Light Mode Toggle in Corner */}
      <ThemeToggle />

      <main className="flex-grow pt-4 sm:pt-8">
        {/* Cinematic GSAP Hero Section with Dynamic Role Text Cycler */}
        <Hero />

        {/* GSAP Stats Counter Component (Rolls up on scroll) */}
        <StatsCounter />

        {/* About & Experience Section with ScrollTrigger Reveal & Animated SVG Pipeline */}
        <ScrollSection
          id="about"
          direction="up"
          duration={0.8}
          distance={40}
          threshold="top 80%"
          className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-subtle-border"
        >
          {/* About Me Section matching reference design */}
          <div className="mb-14">
            <div className="mb-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                About Me
              </h2>
              {/* Blue accent line below About matching reference */}
              <div className="w-16 h-1 bg-[#3b82f6] rounded-full mt-2" />
            </div>

            {/* About Me Content Card */}
            <div className="p-6 sm:p-8 rounded-2xl border border-subtle-border bg-[#0f1422]/85 shadow-xl space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                As a B.Tech Computer Science student at VIT Bhopal, I am driven by a deep curiosity for software engineering and application development. What began as a childhood fascination with the inner workings of technology has evolved into a dedicated pursuit of full-stack development, object-oriented programming, and high-precision game logic.
              </p>
              <p>
                I am continuously expanding my technical repertoire with modern tools, frameworks, and data analytics. I actively seek opportunities to build impactful digital solutions and thrive in environments that challenge me to apply clean code principles, collaborate effectively, and embrace continuous learning.
              </p>

              <div className="border-t border-slate-800 pt-4 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                <span className="font-semibold text-white">Currently exploring:</span>
                <span className="text-slate-400">Generative AI and Agentic AI</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-blue-500/10 text-[#3b82f6]">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Education & Industry Experience
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Academic foundation at VIT and specialized cybersecurity training
              </p>
            </div>
          </div>


          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 items-stretch">
            {/* Education Card */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl border border-subtle-border bg-[#0f1422]/80 space-y-5 flex flex-col justify-between shadow-xl">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-[#3b82f6] border border-blue-500/20">
                      2024 – Expected Sept. 2028
                    </span>
                    <h3 className="text-xl font-bold text-white pt-2">
                      Vellore Institute of Technology
                    </h3>
                    <p className="text-sm text-slate-300 font-medium">
                      Bachelor of Technology in Computer Science
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-2xl font-black text-cyan-400 font-mono">
                      9.56
                    </span>
                    <span className="text-xs text-slate-500 block">/ 10.00 CGPA</span>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Academic Distinctions
                  </h4>
                  <ul className="text-xs sm:text-sm text-slate-300 space-y-2">
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-[#3b82f6] shrink-0 mt-0.5" />
                      <span>Ranked among the top performers in the Computer Science branch during second year</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-[#3b82f6] shrink-0 mt-0.5" />
                      <span>Solved 300+ LeetCode problems in Data Structures and Algorithms</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-[#3b82f6] shrink-0 mt-0.5" />
                      <span>Strong mastery in OOPs, DBMS, Operating Systems, Computer Networks, and Advanced Java</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium pt-4 border-t border-slate-800">
                <CheckCircle2 className="w-4 h-4" />
                <span>Active Student & Seeking Software Engineer Internships</span>
              </div>
            </div>

            {/* Experience Card: Visa Learning Program */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl border border-subtle-border bg-[#0f1422]/80 space-y-5 flex flex-col justify-between shadow-xl">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Nov. 2025 – Dec. 2025
                    </span>
                    <h3 className="text-xl font-bold text-white pt-2">
                      Visa Learning Program
                    </h3>
                    <p className="text-sm text-slate-300 font-medium">
                      Cybersecurity Fundamentals & Payment Security
                    </p>
                  </div>
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Key Areas Covered
                  </h4>
                  <ul className="text-xs sm:text-sm text-slate-300 space-y-2">
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Completed a 7-week industry program on payment ecosystem architecture & gateway workflows</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Deep study of authentication, authorization, cryptographic encryption, and fraud detection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>Hands-on exposure to data protection, risk management, and enterprise compliance standards</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-2 text-xs text-blue-400 font-medium">
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>Industry Verified Payment Security</span>
                </div>
                <a
                  href="https://www.credly.com/badges/604d8d16-7a5f-4b2a-beeb-b5b0bfcc2e37/linked_in_profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition-all group hover:border-emerald-400 hover:scale-[1.02]"
                >
                  <span>Verify on Credly</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="mb-8 p-6 sm:p-8 rounded-2xl border border-subtle-border bg-[#0f1422]/60 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Achievements
                </h3>
                <p className="text-sm text-slate-400">
                  National-level hackathon honors, cybersecurity recognition &amp; academic excellence
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-xl border border-slate-800 bg-[#0b0f19] space-y-3 hover:border-amber-400/40 transition-colors flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      HACKATHON
                    </span>
                    <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                    2nd Place &amp; Top 10 Finalist – Wells Fargo codeITon 2026
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Emerged as a Top 10 finalist among 42,000+ applicants and secured 2nd place in the Disaster Recovery Challenge (UC2) at the national-level hackathon.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl border border-slate-800 bg-[#0b0f19] space-y-3 hover:border-blue-400/40 transition-colors flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      CYBERSECURITY
                    </span>
                    <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                    All India Top 30 – Visa Payment Security Track
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Ranked among the Top 30 participants across India in Visa&apos;s Payment Security Track, demonstrating expertise in cybersecurity and payment security fundamentals.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl border border-slate-800 bg-[#0b0f19] space-y-3 hover:border-cyan-400/40 transition-colors flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      ACADEMICS
                    </span>
                    <Medal className="w-4 h-4 text-cyan-400 shrink-0" />
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                    Academic Rank 1 – VIT Bhopal University
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Secured first rank in the second year of B.Tech in Computer Science and Engineering with a perfect 10/10 SGPA.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications Showcase Bar */}
          <div className="mb-8 p-6 sm:p-8 rounded-2xl border border-subtle-border bg-[#0f1422]/60 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Industry Certifications & Accreditations
                </h3>
                <p className="text-sm text-slate-400">
                  Verified credentials from Oracle, MongoDB, ServiceNow, Visa, NPTEL & Google
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-xl border border-slate-800 bg-[#0b0f19] space-y-2 hover:border-amber-400/40 transition-colors">
                <span className="text-xs font-mono text-amber-400 font-semibold block">ORACLE</span>
                <p className="text-sm sm:text-base font-bold text-white">Oracle Certified Foundations Associate</p>
                <p className="text-xs sm:text-sm text-slate-400">Java Foundations Certification</p>
              </div>

              <div className="p-5 rounded-xl border border-slate-800 bg-[#0b0f19] space-y-2 hover:border-emerald-400/40 transition-colors">
                <span className="text-xs font-mono text-emerald-400 font-semibold block">MONGODB</span>
                <p className="text-sm sm:text-base font-bold text-white">Database Administrator Associate</p>
                <p className="text-xs sm:text-sm text-slate-400">MongoDB DBA Associate</p>
              </div>

              <div className="p-5 rounded-xl border border-slate-800 bg-[#0b0f19] space-y-2 hover:border-cyan-400/40 transition-colors">
                <span className="text-xs font-mono text-cyan-400 font-semibold block">SERVICENOW</span>
                <p className="text-sm sm:text-base font-bold text-white">Certified System Administrator (CSA)</p>
                <p className="text-xs sm:text-sm text-slate-400">ServiceNow Enterprise Administration</p>
              </div>

              <div className="p-5 rounded-xl border border-slate-800 bg-[#0b0f19] space-y-2 hover:border-blue-500/40 transition-colors">
                <span className="text-xs font-mono text-blue-400 font-semibold block">VISA</span>
                <p className="text-sm sm:text-base font-bold text-white">Payments Cybersecurity Certification</p>
                <p className="text-xs sm:text-sm text-blue-400/90 font-medium">VISA Payments & Security</p>
              </div>

              <div className="p-5 rounded-xl border border-slate-800 bg-[#0b0f19] space-y-2 hover:border-teal-400/40 transition-colors">
                <span className="text-xs font-mono text-teal-400 font-semibold block">NPTEL • IIT KHARAGPUR</span>
                <p className="text-sm sm:text-base font-bold text-white">Internet of Things (IoT)</p>
                <p className="text-xs sm:text-sm text-teal-400/90 font-medium">Elite + Gold Medal (Top 5%)</p>
              </div>

              <div className="p-5 rounded-xl border border-slate-800 bg-[#0b0f19] space-y-2 hover:border-yellow-400/40 transition-colors">
                <span className="text-xs font-mono text-yellow-400 font-semibold block">NPTEL • IIT KHARAGPUR</span>
                <p className="text-sm sm:text-base font-bold text-white">Marketing Analytics</p>
                <p className="text-xs sm:text-sm text-yellow-400/90 font-medium">Elite + Gold Medal (Top 1%)</p>
              </div>

              <div className="p-5 rounded-xl border border-slate-800 bg-[#0b0f19] space-y-2 hover:border-slate-300/40 transition-colors">
                <span className="text-xs font-mono text-slate-300 font-semibold block">NPTEL • IIT KHARAGPUR</span>
                <p className="text-sm sm:text-base font-bold text-white">Cloud Computing</p>
                <p className="text-xs sm:text-sm text-slate-300/90 font-medium">Elite + Silver Medal</p>
              </div>

              <div className="p-5 rounded-xl border border-slate-800 bg-[#0b0f19] space-y-2 hover:border-blue-400/40 transition-colors">
                <span className="text-xs font-mono text-blue-400 font-semibold block">GOOGLE (COURSERA)</span>
                <p className="text-sm sm:text-base font-bold text-white">Bits and Bytes of Networking</p>
                <p className="text-xs sm:text-sm text-slate-400">Computer Networking Fundamentals</p>
              </div>
            </div>
          </div>

        </ScrollSection>

        {/* Skills Section with Filterable Matrix */}
        <ScrollSection
          id="skills"
          direction="up"
          duration={0.8}
          threshold="top 80%"
          className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-subtle-border"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-500/10 text-[#3b82f6]">
                  <Terminal className="w-5 h-5" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Skills & Tech Stack
                </h2>
              </div>
              <p className="text-sm text-slate-400">
                Explore technical proficiencies by architectural domain
              </p>
            </div>
          </div>

          {/* Interactive Skills Matrix Component */}
          <Skills />
        </ScrollSection>

        {/* Projects Section with 3D Tilt Cards & Architecture Modals */}
        <ScrollSection
          id="projects"
          direction="up"
          duration={0.8}
          threshold="top 80%"
          className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-subtle-border"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-500/10 text-[#3b82f6]">
                  <FolderGit2 className="w-5 h-5" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Featured Projects
                </h2>
              </div>
              <p className="text-sm text-slate-400">
                Hover to explore 3D perspectives or inspect full system architectures
              </p>
            </div>
          </div>

          {/* Interactive Projects Component */}
          <Projects />
        </ScrollSection>

        {/* Contact Section with Controlled Async Form */}
        <ScrollSection
          id="contact"
          direction="up"
          duration={0.8}
          threshold="top 85%"
          once={true}
          className="py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-subtle-border relative"
        >
          {/* Ambient luminous glow ensuring the contact area is vibrant and never dull */}
          <div
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-r from-blue-600/15 via-cyan-500/10 to-indigo-600/15 rounded-full blur-[140px] pointer-events-none -z-10"
            aria-hidden="true"
          />
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-500/10 text-[#3b82f6]">
                  <Mail className="w-5 h-5" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Contact & Collaborate
                </h2>
              </div>
              <p className="text-sm text-slate-400">
                Direct inquiries, enterprise consulting, and high-impact engineering contracts
              </p>
            </div>
          </div>

          {/* Interactive Contact Form Component */}
          <ContactForm />
        </ScrollSection>
      </main>

      {/* Footer */}
      <footer className="border-t border-subtle-border py-8 text-center text-xs text-slate-500">
        <p>© 2026 Udayraj Patil. Built with love and passion.</p>
      </footer>
    </div>
  );
}
