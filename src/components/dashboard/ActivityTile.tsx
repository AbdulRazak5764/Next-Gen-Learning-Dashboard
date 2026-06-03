"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { ACTIVITY_DATA } from "@/lib/constants";
import GlowCard from "@/components/ui/GlowCard";

const WEEKS = 26; // Show last 26 weeks
const DAYS_PER_WEEK = 7;

function getColor(value: number): string {
  if (value === 0) return "rgba(255,255,255,0.04)";
  if (value <= 2) return "rgba(129,140,248,0.25)";
  if (value <= 4) return "rgba(129,140,248,0.45)";
  if (value <= 6) return "rgba(129,140,248,0.65)";
  if (value <= 8) return "rgba(167,139,250,0.80)";
  return "var(--accent-primary)";
}

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

export default function ActivityTile() {
  const slicedData = useMemo(
    () => ACTIVITY_DATA.slice(-(WEEKS * DAYS_PER_WEEK)),
    []
  );

  const totalContributions = useMemo(
    () => slicedData.reduce((sum, v) => sum + v, 0),
    [slicedData]
  );

  const weeks = useMemo(() => {
    const result: number[][] = [];
    for (let w = 0; w < WEEKS; w++) {
      result.push(slicedData.slice(w * 7, w * 7 + 7));
    }
    return result;
  }, [slicedData]);

  // Generate month label positions
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - WEEKS * 7);
  const monthLabels: { label: string; weekIdx: number }[] = [];
  let lastMonth = -1;
  for (let w = 0; w < WEEKS; w++) {
    const d = new Date(startDate);
    d.setDate(d.getDate() + w * 7);
    if (d.getMonth() !== lastMonth) {
      monthLabels.push({ label: MONTH_LABELS[d.getMonth()], weekIdx: w });
      lastMonth = d.getMonth();
    }
  }

  return (
    <GlowCard
      className="col-span-2 p-5 flex flex-col gap-4"
      glowColor="rgba(129,140,248,0.2)"
      style={{
        background:
          "radial-gradient(ellipse at bottom right, rgba(129,140,248,0.06) 0%, transparent 60%), var(--bg-card)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(129,140,248,0.15)", border: "1px solid rgba(129,140,248,0.25)" }}
          >
            <Activity size={14} style={{ color: "var(--accent-primary)" }} />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Learning Activity
            </h2>
            <p className="text-xs text-[var(--text-muted)]">Last 26 weeks</p>
          </div>
        </div>
        <div
          className="text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{ background: "rgba(129,140,248,0.12)", color: "var(--accent-primary)" }}
        >
          {totalContributions} sessions
        </div>
      </div>

      {/* Heatmap */}
      <div className="relative overflow-x-auto pb-1">
        {/* Month labels */}
        <div className="flex mb-1 ml-6">
          {monthLabels.map(({ label, weekIdx }) => (
            <div
              key={`${label}-${weekIdx}`}
              className="absolute text-[9px] text-[var(--text-muted)]"
              style={{ left: `calc(${weekIdx * 12}px + 24px)` }}
            >
              {label}
            </div>
          ))}
        </div>
        <div className="flex gap-1 mt-4">
          {/* Day labels */}
          <div className="flex flex-col gap-0.5 mr-1 mt-0">
            {DAY_LABELS.map((label, i) => (
              <div
                key={i}
                className="text-[9px] leading-none flex items-center"
                style={{
                  height: "10px",
                  marginBottom: "2px",
                  color: "var(--text-muted)",
                  width: "20px",
                  textAlign: "right",
                }}
              >
                {label}
              </div>
            ))}
          </div>
          {/* Cells */}
          <div className="flex gap-[3px]">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[3px]">
                {week.map((value, dIdx) => (
                  <motion.div
                    key={dIdx}
                    className="heatmap-cell"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      delay: 0.02 * wIdx + 0.005 * dIdx,
                      type: "spring",
                      stiffness: 400,
                      damping: 25,
                    }}
                    style={{ background: getColor(value) }}
                    title={`${value} session${value !== 1 ? "s" : ""}`}
                    role="img"
                    aria-label={`${value} sessions`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-auto">
        <span className="text-[10px] text-[var(--text-muted)]">Less</span>
        {[0, 2, 4, 6, 9].map((v) => (
          <div
            key={v}
            className="w-2.5 h-2.5 rounded-[3px]"
            style={{ background: getColor(v) }}
          />
        ))}
        <span className="text-[10px] text-[var(--text-muted)]">More</span>
      </div>
    </GlowCard>
  );
}
