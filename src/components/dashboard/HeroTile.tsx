"use client";

import { motion } from "framer-motion";
import { Flame, Zap, Calendar } from "lucide-react";
import { STUDENT_NAME, STREAK_DAYS } from "@/lib/constants";
import GlowCard from "@/components/ui/GlowCard";

export default function HeroTile() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const weekDays = ["M", "T", "W", "T", "F", "S", "S"];
  const todayIdx = (new Date().getDay() + 6) % 7; // Mon=0

  return (
    <GlowCard
      className="col-span-2 p-6 min-h-[200px] flex flex-col justify-between"
      glowColor="rgba(129,140,248,0.3)"
      style={{
        background:
          "linear-gradient(135deg, rgba(129,140,248,0.08) 0%, rgba(167,139,250,0.05) 50%, var(--bg-card) 100%)",
      }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm text-[var(--text-muted)] font-medium mb-1"
          >
            {greeting} 👋
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-2xl md:text-3xl font-bold tracking-tight"
            style={{
              background:
                "linear-gradient(135deg, var(--text-primary) 0%, var(--accent-primary) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Welcome back, {STUDENT_NAME}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-[var(--text-secondary)] mt-1"
          >
            You&apos;re on a roll! Keep up the momentum.
          </motion.p>
        </div>

        {/* Streak badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, type: "spring", stiffness: 400, damping: 20 }}
          className="shrink-0 flex flex-col items-center gap-1 px-4 py-3 rounded-2xl streak-flame"
          style={{
            background: "linear-gradient(135deg, rgba(251,191,36,0.15), rgba(245,158,11,0.08))",
            border: "1px solid rgba(251,191,36,0.25)",
          }}
          aria-label={`${STREAK_DAYS} day streak`}
        >
          <Flame size={20} style={{ color: "var(--accent-amber)" }} />
          <span
            className="text-xl font-bold tabular-nums leading-none"
            style={{ color: "var(--accent-amber)" }}
          >
            {STREAK_DAYS}
          </span>
          <span className="text-[10px] text-[var(--text-muted)] font-medium uppercase tracking-wider">
            Day Streak
          </span>
        </motion.div>
      </div>

      {/* Bottom: Weekly streak indicator */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-center gap-3 mt-4"
      >
        <Calendar size={14} style={{ color: "var(--text-muted)" }} />
        <div className="flex gap-1.5" aria-label="This week's activity">
          {weekDays.map((day, i) => {
            const isCompleted = i < todayIdx;
            const isToday = i === todayIdx;
            return (
              <motion.div
                key={`${day}-${i}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  delay: 0.4 + i * 0.06,
                  type: "spring",
                  stiffness: 500,
                  damping: 25,
                }}
                className="flex flex-col items-center gap-1"
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold"
                  style={{
                    background: isToday
                      ? "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))"
                      : isCompleted
                      ? "rgba(129,140,248,0.2)"
                      : "rgba(255,255,255,0.04)",
                    color: isToday
                      ? "white"
                      : isCompleted
                      ? "var(--accent-primary)"
                      : "var(--text-muted)",
                    border: isToday ? "none" : "1px solid var(--border-subtle)",
                    boxShadow: isToday ? "0 0 12px rgba(129,140,248,0.4)" : "none",
                  }}
                >
                  {day}
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="flex items-center gap-1.5 ml-2">
          <Zap size={12} style={{ color: "var(--accent-green)" }} />
          <span className="text-xs text-[var(--text-muted)]">
            {STREAK_DAYS} days active
          </span>
        </div>
      </motion.div>
    </GlowCard>
  );
}
