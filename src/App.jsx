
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
  dark: {
    "--bg": "#090e0c",
    "--surface": "#101814",
    "--card": "#131e18",
    "--nav-bg": "rgba(9, 14, 12, 0.88)",
    "--text": "#f0f5f1",
    "--muted": "#91a198",
    "--accent": "#50d69a",
    "--accent-soft": "rgba(80, 214, 154, 0.12)",
    "--border": "rgba(164, 196, 176, 0.13)",
    "--glow": "rgba(80, 214, 154, 0.2)",
    "--danger": "#ef7184",
    "--shadow": "0 20px 60px rgba(0,0,0,.22)"
  },

  green: {
    "--bg": "#eaf5ed",
    "--surface": "#f4faf5",
    "--card": "#ffffff",
    "--nav-bg": "rgba(234, 245, 237, 0.9)",
    "--text": "#153b2a",
    "--muted": "#688675",
    "--accent": "#168c55",
    "--accent-soft": "rgba(22, 140, 85, 0.11)",
    "--border": "rgba(26, 100, 61, 0.15)",
    "--glow": "rgba(22, 140, 85, 0.16)",
    "--danger": "#d9576c",
    "--shadow": "0 20px 60px rgba(25,70,43,.09)"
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
        transition={{ duration: 0.25, ease: "easeOut" }}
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

  return (
    <div
      className={`dentora-app dentora-theme-${theme}`}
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
          color: #07170f;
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