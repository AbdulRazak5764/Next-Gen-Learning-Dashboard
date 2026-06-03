"use client";

import { motion } from "framer-motion";
import type { Course } from "@/lib/supabase/types";
import GlowCard from "@/components/ui/GlowCard";
import ProgressBar from "@/components/ui/ProgressBar";
import DynamicIcon from "@/components/ui/DynamicIcon";
import { ChevronRight, Clock } from "lucide-react";

interface CourseCardProps {
  course: Course;
  index: number;
  accentColor: string;
}

const meshGradients = [
  "radial-gradient(ellipse at top left, rgba(129,140,248,0.12) 0%, transparent 60%), radial-gradient(ellipse at bottom right, rgba(167,139,250,0.08) 0%, transparent 60%)",
  "radial-gradient(ellipse at top right, rgba(34,211,238,0.1) 0%, transparent 60%), radial-gradient(ellipse at bottom left, rgba(129,140,248,0.08) 0%, transparent 60%)",
  "radial-gradient(ellipse at top left, rgba(52,211,153,0.1) 0%, transparent 60%), radial-gradient(ellipse at bottom right, rgba(34,211,238,0.08) 0%, transparent 60%)",
  "radial-gradient(ellipse at bottom left, rgba(248,113,113,0.08) 0%, transparent 60%), radial-gradient(ellipse at top right, rgba(251,191,36,0.08) 0%, transparent 60%)",
];

export default function CourseCard({ course, index, accentColor }: CourseCardProps) {
  const mesh = meshGradients[index % meshGradients.length];

  return (
    <GlowCard
      className="p-5 flex flex-col gap-4 min-h-[160px]"
      glowColor={`${accentColor}44`}
      style={{ background: mesh }}
    >
      {/* Icon + title row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{
              background: `${accentColor}18`,
              border: `1px solid ${accentColor}30`,
              boxShadow: `0 0 16px ${accentColor}20`,
            }}
            aria-hidden="true"
          >
            <DynamicIcon name={course.icon_name} size={18} style={{ color: accentColor }} />
          </div>
          <div className="overflow-hidden">
            <h2
              className="text-sm font-semibold text-[var(--text-primary)] leading-tight line-clamp-2"
              title={course.title}
            >
              {course.title}
            </h2>
          </div>
        </div>
        <motion.button
          whileHover={{ x: 2 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="shrink-0 p-1 rounded-lg cursor-pointer"
          style={{ color: "var(--text-muted)" }}
          aria-label={`Continue ${course.title}`}
        >
          <ChevronRight size={16} />
        </motion.button>
      </div>

      {/* Progress */}
      <div className="mt-auto">
        <ProgressBar value={course.progress} color={accentColor} />
      </div>

      {/* Footer meta */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Clock size={11} style={{ color: "var(--text-muted)" }} />
          <span className="text-[11px] text-[var(--text-muted)]">
            {course.progress < 30
              ? "Just started"
              : course.progress < 70
              ? "In progress"
              : "Almost done"}
          </span>
        </div>
        <span
          className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
          style={{
            background: `${accentColor}15`,
            color: accentColor,
          }}
        >
          {course.progress}%
        </span>
      </div>
    </GlowCard>
  );
}
