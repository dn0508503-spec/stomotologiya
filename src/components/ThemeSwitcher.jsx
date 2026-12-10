
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Moon,
  Leaf,
  Check,
  Sun,
  Sparkles
} from "lucide-react";

import { useApp } from "../context/AppContext";

export default function ThemeSwitcher({
  compact = false,
  showLabel = true
}) {
  const { theme, setTheme, t } = useApp();

  const isGreen = theme === "green";

  const switchTheme = () => {
    setTheme(isGreen ? "dark" : "green");
  };

  return (
    <>
      <style>{`
        .dentora-theme-switcher {
          display: inline-flex;
          align-items: center;
          gap: 11px;
        }

        .theme-switch-label {
          color: var(--muted);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .8px;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .theme-switch {
          position: relative;
          width: 112px;
          height: 43px;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: var(--surface);
          cursor: pointer;
          overflow: hidden;
          transition: .3s;
        }

        .theme-switch:hover {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-soft);
        }

        .theme-switch-thumb {
          position: absolute;
          top: 4px;
          bottom: 4px;
          left: 4px;
          width: 50px;
          border-radius: 10px;
          background: var(--accent);
          box-shadow: 0 4px 14px var(--glow);
          z-index: 0;
        }

        .theme-switch-thumb.green {
          transform: translateX(50px);
        }

        .theme-switch-option {
          width: 50px;
          height: 33px;
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          border: none;
          background: transparent;
          color: var(--muted);
          font-family: inherit;
          font-size: 9px;
          font-weight: 850;
          cursor: pointer;
          transition: color .25s;
        }

        .theme-switch-option.active {
          color: #07130d;
        }

        .theme-switch-option svg {
          flex-shrink: 0;
        }

        .theme-switch.compact {
          width: 45px;
          height: 43px;
          justify-content: center;
          border-radius: 13px;
        }

        .theme-switch.compact .theme-switch-thumb {
          display: none;
        }

        .theme-switch.compact .theme-switch-option {
          display: none;
        }

        .theme-switch-compact-icon {
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media(max-width: 500px) {
          .theme-switch-label {
            display: none;
          }
        }
      `}</style>

      <div className="dentora-theme-switcher">

        {showLabel && !compact && (
          <span className="theme-switch-label">
            {t("appearance")}
          </span>
        )}

        <motion.button
          type="button"
          className={`theme-switch ${
            compact ? "compact" : ""
          }`}
          onClick={switchTheme}
          whileTap={{ scale: .95 }}
          aria-label={
            isGreen ? "Switch to dark theme" : "Switch to green theme"
          }
          title={
            isGreen ? "Dark theme" : "Green theme"
          }
        >

          {compact ? (
            <span className="theme-switch-compact-icon">
              <AnimatePresence mode="wait">
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -50, scale: .5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 50, scale: .5 }}
                  transition={{ duration: .2 }}
                >
                  {isGreen ? (
                    <Leaf size={19} />
                  ) : (
                    <Moon size={19} />
                  )}
                </motion.span>
              </AnimatePresence>
            </span>
          ) : (
            <>
              <motion.span
                className={`theme-switch-thumb ${
                  isGreen ? "green" : ""
                }`}
                animate={{
                  x: isGreen ? 50 : 0
                }}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 30
                }}
              />

              <span
                className={`theme-switch-option ${
                  !isGreen ? "active" : ""
                }`}
              >
                <Moon size={13} />
                DARK
              </span>

              <span
                className={`theme-switch-option ${
                  isGreen ? "active" : ""
                }`}
              >
                <Leaf size={13} />
                GREEN
              </span>
            </>
          )}

        </motion.button>

      </div>
    </>
  );
}
