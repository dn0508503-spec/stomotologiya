
import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  ShieldCheck,
  Stethoscope,
  ArrowUpRight,
  Sparkles
} from "lucide-react";

import { useApp } from "../context/AppContext";

export default function Navbar() {
  const {
    theme,
    toggleTheme,
    language,
    changeLanguage,
    favorites,
    t,
    isAdmin
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const location = useLocation();

  const languages = [
    { code: "en", label: "English", short: "EN" },
    { code: "ru", label: "Русский", short: "RU" },
    { code: "uz", label: "O'zbek", short: "UZ" }
  ];

  const navigation = [
    { path: "/", label: t("home") },
    { path: "/clinics", label: t("clinics") },
    { path: "/favorites", label: t("favorites"), icon: Heart },
    { path: "/admin", label: t("admin"), icon: ShieldCheck }
  ];

  const closeMobile = () => setMobileOpen(false);

  const selectLanguage = (code) => {
    changeLanguage(code);
    setLanguageOpen(false);
  };

  return (
    <>
      <style>{`
        .dentora-navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
          background: var(--nav-bg, rgba(9, 14, 12, .88));
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          border-bottom: 1px solid var(--border);
          transition: background .35s ease, border .35s ease;
        }

        .navbar-inner {
          max-width: 1440px;
          min-height: 82px;
          margin: auto;
          padding: 0 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
        }

        .dentora-logo {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          text-decoration: none;
          color: var(--text);
          flex-shrink: 0;
        }

        .logo-symbol {
          width: 43px;
          height: 43px;
          border-radius: 15px;
          background: var(--accent);
          color: #06130d;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 25px var(--glow);
          position: relative;
          overflow: hidden;
        }

        .logo-symbol::after {
          content: "";
          position: absolute;
          width: 70px;
          height: 12px;
          background: rgba(255,255,255,.35);
          transform: rotate(-45deg);
          top: 5px;
          left: -25px;
        }

        .logo-name {
          font-size: 23px;
          font-weight: 900;
          letter-spacing: 2.5px;
          line-height: 1;
        }

        .logo-caption {
          margin-top: 5px;
          display: block;
          font-size: 8px;
          letter-spacing: 1.55px;
          color: var(--muted);
          font-weight: 700;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 7px;
          flex: 1;
          justify-content: center;
        }

        .navbar-link {
          position: relative;
          display: flex;
          align-items: center;
          gap: 7px;
          text-decoration: none;
          padding: 11px 15px;
          border-radius: 12px;
          color: var(--muted);
          font-size: 13px;
          font-weight: 650;
          transition: .25s ease;
          white-space: nowrap;
        }

        .navbar-link:hover {
          color: var(--text);
          background: var(--surface);
        }

        .navbar-link.active {
          color: var(--accent);
          background: var(--accent-soft);
        }

        .nav-favorite-count {
          min-width: 17px;
          height: 17px;
          padding: 0 4px;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          background: var(--accent);
          color: #07120d;
          font-size: 10px;
          border-radius: 20px;
          font-weight: 900;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .nav-icon-btn {
          width: 41px;
          height: 41px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border);
          border-radius: 13px;
          color: var(--text);
          background: var(--surface);
          cursor: pointer;
          transition: .25s ease;
        }

        .nav-icon-btn:hover {
          border-color: var(--accent);
          color: var(--accent);
          transform: translateY(-2px);
        }

        .language-wrapper {
          position: relative;
        }

        .language-button {
          height: 41px;
          padding: 0 12px;
          display: flex;
          align-items: center;
          gap: 7px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 13px;
          color: var(--text);
          cursor: pointer;
          font-size: 12px;
          font-weight: 800;
        }

        .language-dropdown {
          position: absolute;
          top: 52px;
          right: 0;
          min-width: 155px;
          padding: 7px;
          border-radius: 16px;
          background: var(--card);
          border: 1px solid var(--border);
          box-shadow: 0 15px 45px rgba(0,0,0,.25);
          z-index: 20;
        }

        .language-option {
          width: 100%;
          border: none;
          background: transparent;
          color: var(--text);
          padding: 11px;
          border-radius: 10px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          font-size: 12px;
          transition: .2s;
        }

        .language-option:hover,
        .language-option.selected {
          background: var(--accent-soft);
          color: var(--accent);
        }

        .admin-nav-btn {
          height: 43px;
          padding: 0 17px;
          display: flex;
          align-items: center;
          gap: 8px;
          border-radius: 13px;
          background: var(--accent);
          color: #07130d;
          text-decoration: none;
          font-size: 12px;
          font-weight: 850;
          transition: .25s ease;
          white-space: nowrap;
        }

        .admin-nav-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px var(--glow);
        }

        .mobile-toggle {
          display: none;
        }

        .mobile-navigation {
          display: none;
        }

        @media(max-width: 1050px) {
          .navbar-inner {
            gap: 15px;
          }

          .navbar-links {
            gap: 0;
          }

          .navbar-link {
            padding: 10px;
            font-size: 12px;
          }

          .logo-caption {
            display: none;
          }

          .admin-nav-btn {
            padding: 0 12px;
          }
        }

        @media(max-width: 780px) {
          .navbar-inner {
            min-height: 72px;
            padding: 0 5%;
          }

          .navbar-links,
          .desktop-actions {
            display: none;
          }

          .mobile-toggle {
            display: flex;
          }

          .mobile-navigation {
            display: block;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            padding: 12px 5% 22px;
            background: var(--card);
            border-bottom: 1px solid var(--border);
            box-shadow: 0 20px 35px rgba(0,0,0,.2);
          }

          .mobile-nav-link {
            display: flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
            color: var(--text);
            padding: 15px;
            border-radius: 12px;
            font-size: 14px;
            font-weight: 650;
            transition: .2s;
          }

          .mobile-nav-link.active {
            color: var(--accent);
            background: var(--accent-soft);
          }

          .mobile-bottom-actions {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: 15px;
            padding-top: 15px;
            border-top: 1px solid var(--border);
          }

          .mobile-bottom-actions .language-wrapper {
            flex: 1;
          }

          .mobile-bottom-actions .language-button {
            width: 100%;
            justify-content: space-between;
          }

          .mobile-admin {
            flex: 1;
            justify-content: center;
          }
        }
      `}</style>

      <header className="dentora-navbar">
        <div className="navbar-inner">

          <Link
            to="/"
            className="dentora-logo"
            onClick={closeMobile}
          >
            <motion.div
              className="logo-symbol"
              whileHover={{ rotate: 12, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Stethoscope size={23} strokeWidth={2.5} />
            </motion.div>

            <div>
              <div className="logo-name">DENTORA</div>
              <span className="logo-caption">
                DISCOVER BETTER DENTAL CARE
              </span>
            </div>
          </Link>

          <nav className="navbar-links">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? "active" : ""}`
                }
              >
                {item.label}

                {item.path === "/favorites" &&
                  favorites.length > 0 && (
                    <span className="nav-favorite-count">
                      {favorites.length}
                    </span>
                  )}
              </NavLink>
            ))}
          </nav>

          <div className="navbar-actions desktop-actions">

            <motion.button
              className="nav-icon-btn"
              onClick={toggleTheme}
              whileTap={{ scale: 0.88, rotate: 25 }}
              aria-label="Toggle theme"
              title={theme === "dark" ? "Green theme" : "Dark theme"}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -90, scale: .5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: .5 }}
                >
                  {theme === "dark"
                    ? <Sun size={18} />
                    : <Moon size={18} />
                  }
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <div className="language-wrapper">
              <button
                className="language-button"
                onClick={() => setLanguageOpen(!languageOpen)}
              >
                {language.toUpperCase()}
                <ChevronDown size={14} />
              </button>

              <AnimatePresence>
                {languageOpen && (
                  <motion.div
                    className="language-dropdown"
                    initial={{ opacity: 0, y: 8, scale: .95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: .95 }}
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        className={`language-option ${
                          language === lang.code ? "selected" : ""
                        }`}
                        onClick={() => selectLanguage(lang.code)}
                      >
                        {lang.label}
                        {language === lang.code && (
                          <Sparkles size={13} />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/admin" className="admin-nav-btn">
              <ShieldCheck size={16} />
              {t("admin")}
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <button
            className="nav-icon-btn mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: .25 }}
            >
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMobile}
                  className={({ isActive }) =>
                    `mobile-nav-link ${isActive ? "active" : ""}`
                  }
                >
                  {item.path === "/favorites"
                    ? <Heart size={18} />
                    : item.path === "/admin"
                      ? <ShieldCheck size={18} />
                      : <Stethoscope size={18} />
                  }

                  {item.label}

                  {item.path === "/favorites" &&
                    favorites.length > 0 && (
                      <span className="nav-favorite-count">
                        {favorites.length}
                      </span>
                    )}
                </NavLink>
              ))}

              <div className="mobile-bottom-actions">
                <button
                  className="nav-icon-btn"
                  onClick={toggleTheme}
                >
                  {theme === "dark"
                    ? <Sun size={18} />
                    : <Moon size={18} />
                  }
                </button>

                <div className="language-wrapper">
                  <button
                    className="language-button"
                    onClick={() => setLanguageOpen(!languageOpen)}
                  >
                    {language.toUpperCase()}
                    <ChevronDown size={14} />
                  </button>

                  <AnimatePresence>
                    {languageOpen && (
                      <motion.div className="language-dropdown">
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
                            className="language-option"
                            onClick={() => selectLanguage(lang.code)}
                          >
                            {lang.label}
                            {language === lang.code && "✓"}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
