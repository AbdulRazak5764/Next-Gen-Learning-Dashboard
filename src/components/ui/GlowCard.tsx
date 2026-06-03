"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

interface GlowCardProps extends Omit<HTMLMotionProps<"article">, "children"> {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  disableHover?: boolean;
}

const GlowCard = forwardRef<HTMLElement, GlowCardProps>(
  ({ children, className = "", glowColor = "rgba(129,140,248,0.25)", disableHover = false, ...props }, ref) => {
    return (
      <motion.article
        ref={ref as React.Ref<HTMLElement>}
        className={`relative card-glass card-noise overflow-hidden ${className}`}
        whileHover={
          disableHover
            ? {}
            : {
                scale: 1.02,
                borderColor: glowColor,
              }
        }
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        style={{
          boxShadow: "0 0 0px transparent",
          borderColor: "var(--border-subtle)",
        }}
        {...props}
      >
        {/* Glow overlay on hover */}
        {!disableHover && (
          <motion.div
            className="absolute inset-0 pointer-events-none rounded-[inherit]"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            style={{
              background: `radial-gradient(ellipse at top left, ${glowColor}, transparent 60%)`,
            }}
          />
        )}
        {children}
      </motion.article>
    );
  }
);

GlowCard.displayName = "GlowCard";

export default GlowCard;
