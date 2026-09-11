"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

/**
 * @param {Object} props
 * @param {React.ReactNode} [props.children]
 * @param {string} [props.badgeText]
 * @param {string} [props.href]
 * @param {() => void} [props.onClick]
 * @param {string} [props.className]
 */
export default function ShineButton({
  children = "Buttons That Shine",
  badgeText = "NEW",
  href,
  onClick,
  className = "",
}) {
  const buttonRef = useRef(null);
  const shineRef = useRef(null);

  useGSAP(
    () => {
      if (!shineRef.current || !buttonRef.current) return;

      // Continuous diagonal specular sheen sweep
      gsap.fromTo(
        shineRef.current,
        { x: "-180%", opacity: 0 },
        {
          x: "220%",
          opacity: 0.85,
          duration: 2.2,
          repeat: -1,
          repeatDelay: 1.4,
          ease: "power2.inOut",
        }
      );
    },
    { scope: buttonRef }
  );

  // Magnetic mouse follow micro-interaction
  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(buttonRef.current, {
      x: x * 0.22,
      y: y * 0.22,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (!buttonRef.current) return;
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.4)",
    });
  };

  const content = (
    <div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative group inline-flex items-center justify-center px-8 py-3.5 rounded-full overflow-hidden shadow-xl shadow-cyan-500/20 hover:shadow-cyan-400/40 transition-shadow duration-300 select-none cursor-pointer ${className}`}
      style={{
        background: "linear-gradient(95deg, #00f2fe 0%, #4facfe 50%, #00c6ff 100%)",
        willChange: "transform",
      }}
    >
      {/* Specular Diagonal Sheen Sweep Line */}
      <div
        ref={shineRef}
        className="absolute inset-y-0 w-24 -skew-x-25 bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none z-10"
        style={{ willChange: "transform, opacity" }}
        aria-hidden="true"
      />

      {/* Internal highlight layer */}
      <div className="absolute inset-[1.5px] rounded-full bg-gradient-to-b from-white/25 to-transparent pointer-events-none z-10" />

      {/* Button Content */}
      <div className="relative z-20 flex items-center gap-3 font-semibold text-slate-900 tracking-tight text-sm sm:text-base">
        {badgeText && (
          <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-emerald-400/30 text-emerald-950 border border-emerald-300/40 uppercase tracking-wider backdrop-blur-sm">
            {badgeText}
          </span>
        )}
        <span className="drop-shadow-sm">{children}</span>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-block">
      {content}
    </button>
  );
}
