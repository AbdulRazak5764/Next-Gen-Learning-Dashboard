"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useInView } from "framer-motion";

interface ProgressBarProps {
  value: number; // 0-100
  color?: string;
  height?: number;
  showLabel?: boolean;
}

export default function ProgressBar({
  value,
  color = "var(--accent-primary)",
  height = 6,
  showLabel = true,
}: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });

  // Spring-based motion value for smooth 0→value animation
  const rawProgress = useMotionValue(0);
  const springProgress = useSpring(rawProgress, {
    stiffness: 60,
    damping: 15,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (isInView) {
      rawProgress.set(value);
    }
  }, [isInView, value, rawProgress]);

  return (
    <div ref={ref} className="flex flex-col gap-1.5 w-full">
      {showLabel && (
        <div className="flex justify-between items-center">
          <span className="text-xs text-[var(--text-muted)] font-medium tracking-wide uppercase">
            Progress
          </span>
          <span
            className="text-xs font-semibold tabular-nums"
            style={{ color }}
          >
            {value}%
          </span>
        </div>
      )}
      {/* Track */}
      <div
        className="relative w-full overflow-hidden rounded-full"
        style={{ height, background: "rgba(255,255,255,0.06)" }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {/* Filled bar — uses scaleX (transform only, no layout shift) */}
        <motion.div
          className="absolute inset-y-0 left-0 w-full rounded-full origin-left"
          style={{
            scaleX: springProgress.get() / 100,
            background: `linear-gradient(90deg, ${color}, ${color}cc)`,
            boxShadow: `0 0 8px ${color}66`,
          }}
          animate={{ scaleX: isInView ? value / 100 : 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
        />
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-y-0 w-12 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
          }}
          animate={isInView ? { x: ["-48px", "110%"] } : { x: "-48px" }}
          transition={{ duration: 1.5, ease: "easeInOut", delay: 0.8, repeat: Infinity, repeatDelay: 3 }}
        />
      </div>
    </div>
  );
}
