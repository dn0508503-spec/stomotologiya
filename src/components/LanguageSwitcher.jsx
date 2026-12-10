
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe2,
  ChevronDown,
  Check,
  Languages
} from "lucide-react";

import { useApp } from "../context/AppContext";

const languageOptions = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "🇬🇧"
  },
  {
    code: "ru",
    name: "Russian",
    nativeName: "Русский",
    flag: "🇷🇺"
  },
  {
    code: "uz",
    name: "Uzbek",
    nativeName: "O‘zbekcha",
    flag: "🇺🇿"
  }
];

export default function LanguageSwitcher({
  compact = false,
  showLabel = false,
  direction = "bottom"
}) {
  const { language, setLanguage, t } = useApp();

  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const selectedLanguage =
    languageOptions.find((item) => item.code === language) ||
    languageOptions[0];

  const handleSelect = (code) => {
    setLanguage(code);
    setOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <>
      <style>{`
        .dentora-language {
          position: relative;
          display: inline-flex;
          align-items: center;
          z-index: 50;
        }

        .language-trigger {
          min-height: 42px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 0 12px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--surface);
          color: var(--text);
          font-family: inherit;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          transition: .25s;
        }

        .language-trigger:hover,
        .language-trigger.open {
          border-color: var(--accent);
          background: var(--accent-soft);
        }

        .language-trigger-flag {
          font-size: 17px;
          line-height: 1;
        }

        .language-trigger-name {
          letter-spacing: .4px;
        }

        .language-dropdown {
          position: absolute;
          top: calc(100% + 9px);
          right: 0;
          width: 205px;
          padding: 9px;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--card);
          box-shadow: 0 18px 50px rgba(0,0,0,.17);
          overflow: hidden;
          z-index: 100;
        }

        .language-dropdown.up {
          top: auto;
          bottom: calc(100% + 9px);
        }

        .language-dropdown-heading {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 10px 10px 12px;
          color: var(--muted);
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .language-option {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 11px;
          border: none;
          border-radius: 10px;
          background: transparent;
          color: var(--text);
          font-family: inherit;
          text-align: left;
          cursor: pointer;
          transition: .2s;
        }

        .language-option:hover {
          background: var(--surface);
        }

        .language-option.selected {
          background: var(--accent-soft);
        }

        .language-option-flag {
          font-size: 20px;
          line-height: 1;
        }

        .language-option-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .language-option-name {
          font-size: 11px;
          font-weight: 850;
        }

        .language-option-native {
          color: var(--muted);
          font-size: 9px;
        }

        .language-option-check {
          color: var(--accent);
        }

        .language-compact {
          width: 43px;
          height: 42px;
          padding: 0;
          border-radius: 12px;
        }

        @media(max-width: 450px) {
          .language-trigger:not(.language-compact) {
            padding: 0 9px;
          }
        }
      `}</style>

      <div
        className="dentora-language"
        ref={wrapperRef}
      >

        <motion.button
          type="button"
          className={`language-trigger ${
            open ? "open" : ""
          } ${compact ? "language-compact" : ""}`}
          onClick={() => setOpen((previous) => !previous)}
          whileTap={{ scale: .96 }}
          aria-expanded={open}
          aria-label={t("language")}
          title={t("language")}
        >

          {compact ? (
            <Globe2 size={18} />
          ) : (
            <>
              <span className="language-trigger-flag">
                {selectedLanguage.flag}
              </span>

              <span className="language-trigger-name">
                {selectedLanguage.code.toUpperCase()}
              </span>

              <ChevronDown
                size={13}
                style={{
                  transform: open ? "rotate(180deg)" : "rotate(0)",
                  transition: ".25s"
                }}
              />
            </>
          )}

        </motion.button>

        <AnimatePresence>
          {open && (
            <motion.div
              className={`language-dropdown ${
                direction === "top" ? "up" : ""
              }`}
              initial={{
                opacity: 0,
                y: direction === "top" ? 8 : -8,
                scale: .96
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1
              }}
              exit={{
                opacity: 0,
                y: direction === "top" ? 8 : -8,
                scale: .96
              }}
              transition={{ duration: .18 }}
            >

              <div className="language-dropdown-heading">
                <Languages size={13} />
                {t("selectLanguage")}
              </div>

              {languageOptions.map((item) => {
                const selected = language === item.code;

                return (
                  <button
                    type="button"
                    key={item.code}
                    className={`language-option ${
                      selected ? "selected" : ""
                    }`}
                    onClick={() => handleSelect(item.code)}
                  >

                    <span className="language-option-flag">
                      {item.flag}
                    </span>

                    <span className="language-option-info">

                      <span className="language-option-name">
                        {item.nativeName}
                      </span>

                      <span className="language-option-native">
                        {item.name}
                      </span>

                    </span>

                    {selected && (
                      <Check
                        size={16}
                        className="language-option-check"
                      />
                    )}

                  </button>
                );
              })}

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </>
  );
}
