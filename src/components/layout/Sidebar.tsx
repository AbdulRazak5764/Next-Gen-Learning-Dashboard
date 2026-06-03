"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Trophy,
  Bell,
  Settings,
  ChevronLeft,
  GraduationCap,
} from "lucide-react";
import { NAV_ITEMS, STUDENT_NAME, STUDENT_ROLE, STUDENT_AVATAR_INITIALS } from "@/lib/constants";

export default function Sidebar() {
  const [activeId, setActiveId] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.nav
      animate={{ width: collapsed ? 68 : 240 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative hidden md:flex flex-col h-full shrink-0 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, var(--bg-surface) 0%, var(--bg-base) 100%)",
        borderRight: "1px solid var(--border-subtle)",
      }}
      aria-label="Primary navigation"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 shrink-0">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
            boxShadow: "0 0 16px rgba(129,140,248,0.4)",
          }}
        >
          <GraduationCap size={16} className="text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15 }}
              className="font-bold text-sm tracking-tight whitespace-nowrap text-[var(--text-primary)]"
            >
              LearnSpace
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <ul className="flex flex-col gap-1 px-2 flex-1 mt-2" role="list">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <li key={item.id} className="relative">
              {isActive && (
                <motion.div
                  layoutId="nav-highlight"
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(129,140,248,0.15), rgba(167,139,250,0.1))",
                    border: "1px solid rgba(129,140,248,0.2)",
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              )}
              <button
                id={`nav-${item.id}`}
                onClick={() => setActiveId(item.id)}
                className="relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors duration-150 group cursor-pointer"
                style={{
                  color: isActive ? "var(--accent-primary)" : "var(--text-secondary)",
                }}
                aria-current={isActive ? "page" : undefined}
                title={collapsed ? item.label : undefined}
              >
                <Icon
                  size={18}
                  className="shrink-0 transition-colors duration-150"
                  style={{ color: isActive ? "var(--accent-primary)" : "var(--text-muted)" }}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.12 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Bottom: Profile + Settings */}
      <div className="px-2 pb-4 flex flex-col gap-1 shrink-0">
        <button
          id="nav-settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full transition-colors duration-150 cursor-pointer"
          style={{ color: "var(--text-muted)" }}
          title={collapsed ? "Settings" : undefined}
        >
          <Settings size={18} className="shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.12 }}
                className="text-sm font-medium whitespace-nowrap"
              >
                Settings
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* User profile card */}
        <div className="mt-2 px-1">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 text-white"
              style={{
                background: "linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))",
              }}
              aria-label={`${STUDENT_NAME}'s avatar`}
            >
              {STUDENT_AVATAR_INITIALS}
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.12 }}
                  className="overflow-hidden"
                >
                  <p className="text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap">
                    {STUDENT_NAME} Johnson
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)] whitespace-nowrap">
                    {STUDENT_ROLE}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        id="sidebar-collapse-toggle"
        onClick={() => setCollapsed((c) => !c)}
        className="absolute top-5 -right-3 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer z-10 transition-colors duration-150"
        style={{
          background: "var(--bg-elevated)",
          border: "1px solid var(--border-subtle)",
          color: "var(--text-muted)",
        }}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronLeft size={12} />
        </motion.div>
      </button>
    </motion.nav>
  );
}
