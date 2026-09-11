"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    // Disable on touch devices
    if (
      typeof window === "undefined" ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const cursor = cursorRef.current;
    if (!cursor) return;

    // High performance 120 FPS quickTo setters
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.12, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.12, ease: "power3" });

    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      xTo(clientX);
      yTo(clientY);

      // Calculate movement delta to bank the arrow cursor in motion direction
      const dx = clientX - lastX;
      const dy = clientY - lastY;
      const speed = Math.sqrt(dx * dx + dy * dy);

      if (speed > 2) {
        // Calculate angle of motion
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        // Tilt slightly towards movement direction
        gsap.to(cursor, {
          rotation: angle - 45,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        // Return to standard angle
        gsap.to(cursor, {
          rotation: 0,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      lastX = clientX;
      lastY = clientY;

      if (cursor.style.opacity !== "1") {
        cursor.style.opacity = "1";
      }
    };

    const handleMouseDown = () => {
      gsap.to(cursor, { scale: 0.85, duration: 0.15 });
    };

    const handleMouseUp = () => {
      gsap.to(cursor, { scale: 1, duration: 0.2, ease: "back.out(2)" });
    };

    const handleMouseLeave = () => {
      cursor.style.opacity = "0";
    };

    // Scale up on interactive elements
    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.closest("button") ||
        target.closest("a") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest('[role="button"]') ||
        target.closest(".project-card")
      ) {
        gsap.to(cursor, { scale: 1.25, duration: 0.2 });
      } else {
        gsap.to(cursor, { scale: 1, duration: 0.2 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed top-0 left-0 -ml-1 -mt-1 z-[9999] opacity-0 transition-opacity duration-200 select-none hidden md:block"
      style={{ willChange: "transform, opacity" }}
      aria-hidden="true"
    >
      {/* Cyan Precision Arrow Pointer matching Image 3 */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_2px_10px_rgba(34,211,238,0.55)]"
      >
        <path
          d="M6 3L26 15L16.5 17.5L12 27L6 3Z"
          fill="#a5f3fc"
          stroke="#0891b2"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
