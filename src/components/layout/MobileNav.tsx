"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BOTTOM_NAV_ITEMS } from "@/lib/constants";

export default function MobileNav() {
  const [activeId, setActiveId] = useState("dashboard");

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50"
      style={{
        background: "rgba(13,17,23,0.95)",
        backdropFilter: "blur(16px)",
        borderTop: "1px solid var(--border-subtle)",
      }}
      aria-label="Mobile navigation"
    >
      <ul className="flex items-center justify-around px-2 py-2" role="list">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <li key={item.id}>
              <button
                id={`mobile-nav-${item.id}`}
                onClick={() => setActiveId(item.id)}
                className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl relative cursor-pointer"
                aria-current={isActive ? "page" : undefined}
                aria-label={item.label}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-highlight"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: "rgba(129,140,248,0.12)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <motion.div
                  animate={{
                    color: isActive ? "var(--accent-primary)" : "var(--text-muted)",
                    scale: isActive ? 1.1 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                  <Icon size={20} />
                </motion.div>
                <motion.span
                  animate={{
                    color: isActive ? "var(--accent-primary)" : "var(--text-muted)",
                  }}
                  className="text-[10px] font-medium relative"
                >
                  {item.label}
                </motion.span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
