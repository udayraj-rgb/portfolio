"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

/**
 * @typedef {Object} ScrollSectionProps
 * @property {React.ReactNode} [children]
 * @property {string} [className]
 * @property {'up' | 'down' | 'left' | 'right'} [direction]
 * @property {number} [delay]
 * @property {number} [duration]
 * @property {number} [stagger]
 * @property {number} [distance]
 * @property {string} [threshold]
 * @property {string | null} [selector]
 * @property {boolean} [once]
 * @property {any} [as]
 * @property {React.CSSProperties} [style]
 * @property {string} [id]
 */

/**
 * @param {ScrollSectionProps & React.HTMLAttributes<HTMLElement>} props
 */
export default function ScrollSection({
  children,
  className = "",
  direction = "up",
  delay = 0,
  duration = 0.8,
  stagger = 0,
  distance = 40,
  threshold = "top 80%",
  selector = undefined,
  once = false,
  as: Component = "section",
  style = {},
  ...props
}) {
  const containerRef = useScrollReveal({
    direction,
    delay,
    duration,
    stagger,
    distance,
    threshold,
    selector,
    once,
  });

  return (
    <Component
      ref={containerRef}
      className={className}
      style={{ willChange: "transform, opacity", ...style }}
      {...props}
    >
      {children}
    </Component>
  );
}
