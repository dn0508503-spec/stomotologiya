
import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { AppProvider, useApp } from "./context/AppContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Clinics from "./pages/Clinics";
import ClinicDetails from "./pages/ClinicDetails";
import Favorites from "./pages/Favorites";
import Admin from "./pages/Admin";

import "./App.css";

// ============================================
// GLOBAL THEME VARIABLES
// ============================================

const themeStyles = {
  // DARK BLUE THEME
  dark: {
    "--bg": "#071525",
    "--surface": "#0D2035",
    "--card": "#122A43",
    "--nav-bg": "rgba(7, 21, 37, 0.92)",

    "--text": "#F0F7FF",
    "--muted": "#9CB4CC",

    "--accent": "#45A9E8",
    "--accent-soft": "rgba(69, 169, 232, 0.14)",

    "--border": "rgba(143, 190, 226, 0.15)",
    "--glow": "rgba(69, 169, 232, 0.22)",

    "--danger": "#FF7185",
    "--shadow": "0 20px 60px rgba(0, 0, 0, 0.28)"
  },

  // LIGHT BLUE THEME
  green: {
    "--bg": "#EFF8FF",
    "--surface": "#F7FBFF",
    "--card": "#FFFFFF",
    "--nav-bg": "rgba(239, 248, 255, 0.94)",

    "--text": "#123452",
    "--muted": "#66839D",

    "--accent": "#238BD0",
    "--accent-soft": "rgba(35, 139, 208, 0.11)",

    "--border": "rgba(48, 120, 177, 0.15)",
    "--glow": "rgba(69, 169, 232, 0.17)",

    "--danger": "#D95770",
    "--shadow": "0 20px 60px rgba(36, 93, 135, 0.09)"
  }
};

// ============================================
// SCROLL TO TOP ON PAGE CHANGE
// ============================================

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, [pathname]);

  return null;
}

// ============================================
// PAGE TRANSITION
// ============================================

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{
          duration: 0.25,
          ease: "easeOut"
        }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/clinics" element={<Clinics />} />
          <Route path="/clinics/:id" element={<ClinicDetails />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/admin" element={<Admin />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

// ============================================
// MAIN WEBSITE LAYOUT
// ============================================

function WebsiteLayout() {
  const { theme = "dark" } = useApp();

  const currentTheme = themeStyles[theme] || themeStyles.dark;

  // Keep the theme name used by existing ThemeSwitcher.
  // "green" now represents the light blue theme.
  const themeClass = theme === "green" ? "light-blue" : "dark-blue";

  useEffect(() => {
    document.documentElement.style.background = currentTheme["--bg"];
    document.documentElement.style.colorScheme =
      theme === "green" ? "light" : "dark";
  }, [theme, currentTheme]);

  return (
    <div
      className={`dentora-app dentora-theme-${theme} dentora-${themeClass}`}
      style={currentTheme}
    >
      <style>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
          background: var(--bg);
        }

        body {
          margin: 0;
          background: var(--bg);
          color: var(--text);
          font-family: Inter, -apple-system, BlinkMacSystemFont,
            "Segoe UI", sans-serif;
          transition:
            background .3s ease,
            color .3s ease;
        }

        button,
        input,
        textarea,
        select {
          font: inherit;
        }

        button {
          -webkit-tap-highlight-color: transparent;
        }

        a {
          color: inherit;
        }

        ::selection {
          background: var(--accent);
          color: #071525;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: var(--bg);
        }

        ::-webkit-scrollbar-thumb {
          border-radius: 20px;
          background: var(--accent);
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #238BD0;
        }

        .dentora-app {
          min-height: 100vh;
          overflow-x: hidden;
          background: var(--bg);
          color: var(--text);
          transition:
            background .3s ease,
            color .3s ease;
        }

        .dentora-main {
          min-height: 65vh;
        }

        .dentora-page-loader {
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg);
        }

        .dentora-loader-circle {
          width: 42px;
          height: 42px;
          border: 3px solid var(--border);
          border-top-color: var(--accent);
          border-radius: 50%;
          animation: dentora-spin .8s linear infinite;
        }

        /* Global blue theme accents */

        .dentora-app button:focus-visible,
        .dentora-app a:focus-visible,
        .dentora-app input:focus-visible,
        .dentora-app select:focus-visible,
        .dentora-app textarea:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        .dentora-app button,
        .dentora-app a,
        .dentora-app input,
        .dentora-app select,
        .dentora-app textarea {
          transition:
            background-color .25s ease,
            border-color .25s ease,
            color .25s ease,
            box-shadow .25s ease;
        }

        @keyframes dentora-spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            scroll-behavior: auto !important;
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <ScrollToTop />

      <Navbar />

      <div className="dentora-main">
        <AnimatedRoutes />
      </div>

      <Footer />
    </div>
  );
}

// ============================================
// APP ROOT
// ============================================

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <WebsiteLayout />
      </BrowserRouter>
    </AppProvider>
  );
}
