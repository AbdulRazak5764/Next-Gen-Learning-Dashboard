"use client";

import { motion } from "framer-motion";
import type { Course } from "@/lib/supabase/types";
import CourseCard from "@/components/dashboard/CourseCard";
import HeroTile from "@/components/dashboard/HeroTile";
import ActivityTile from "@/components/dashboard/ActivityTile";
import { ACCENT_COLORS } from "@/lib/constants";
import { AlertTriangle } from "lucide-react";
import GlowCard from "@/components/ui/GlowCard";

interface BentoGridProps {
  courses: Course[];
  error?: string | null;
}

/** Stagger container variant */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

/** Individual tile variant — translate-Y + opacity only (no layout shift) */
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 20,
    },
  },
};

export default function BentoGrid({ courses, error }: BentoGridProps) {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bento-grid p-4 md:p-6"
      aria-label="Dashboard overview"
    >
      {/* Hero tile — spans 2 columns */}
      <motion.div
        variants={itemVariants}
        className="col-span-3 md:col-span-2 lg:col-span-2"
      >
        <HeroTile />
      </motion.div>

      {/* Stats mini-tile — top right */}
      <motion.div variants={itemVariants} className="hidden lg:block">
        <GlowCard
          className="p-5 h-full flex flex-col gap-3 min-h-[200px]"
          glowColor="rgba(34,211,238,0.3)"
          style={{
            background:
              "radial-gradient(ellipse at top right, rgba(34,211,238,0.08) 0%, transparent 60%), var(--bg-card)",
          }}
        >
          <h2 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
            Overview
          </h2>
          <div className="flex flex-col gap-4 flex-1 justify-center">
            {[
              { label: "Courses Active", value: courses.length, color: "var(--accent-cyan)" },
              { label: "Avg. Progress", value: `${courses.length ? Math.round(courses.reduce((s, c) => s + c.progress, 0) / courses.length) : 0}%`, color: "var(--accent-green)" },
              { label: "This Week", value: "14 hrs", color: "var(--accent-primary)" },
            ].map(({ label, value, color }) => (
              <div key={label} className="flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[var(--text-muted)]">{label}</span>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 400 }}
                    className="text-lg font-bold tabular-nums"
                    style={{ color }}
                  >
                    {value}
                  </motion.span>
                </div>
              </div>
            ))}
          </div>
        </GlowCard>
      </motion.div>

      {/* Course cards — dynamic from Supabase */}
      {error ? (
        <motion.div
          variants={itemVariants}
          className="col-span-3"
        >
          <GlowCard
            className="p-6 flex items-center gap-4"
            glowColor="rgba(248,113,113,0.3)"
            style={{ background: "rgba(248,113,113,0.06)" }}
          >
            <AlertTriangle size={20} style={{ color: "var(--accent-rose)" }} />
            <div>
              <h3 className="text-sm font-semibold text-[var(--accent-rose)]">
                Failed to load courses
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">{error}</p>
            </div>
          </GlowCard>
        </motion.div>
      ) : (
        courses.map((course, index) => (
          <motion.div key={course.id} variants={itemVariants}>
            <CourseCard
              course={course}
              index={index}
              accentColor={ACCENT_COLORS[index % ACCENT_COLORS.length]}
            />
          </motion.div>
        ))
      )}

      {/* Activity heatmap — spans 2 columns */}
      <motion.div
        variants={itemVariants}
        className="col-span-3 md:col-span-2"
      >
        <ActivityTile />
      </motion.div>
    </motion.section>
  );
}
