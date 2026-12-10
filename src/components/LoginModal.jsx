
import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  LockKeyhole,
  UserRound,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  Stethoscope,
  AlertCircle,
  Sparkles
} from "lucide-react";

import { useApp } from "../context/AppContext";

export default function LoginModal({ isOpen, onClose, onSuccess }) {
  const { login, t, notify } = useApp();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    setUsername("");
    setPassword("");
    setError("");
    setShowPassword(false);
    setLoading(false);

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleEscape);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  const handleLogin = async (event) => {
    event.preventDefault();

    setError("");

    if (!username.trim() || !password) {
      setError(t("fillAllFields"));
      return;
    }

    setLoading(true);

    try {
      const success = await Promise.resolve(
        login(username.trim(), password)
      );

      if (success) {
        notify(t("loginSuccess"), "success");
        onSuccess?.();
        onClose?.();
      } else {
        setError(t("invalidCredentials"));
        setPassword("");
      }
    } catch {
      setError(t("loginError"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .dentora-login-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(0, 0, 0, .72);
          backdrop-filter: blur(12px);
        }

        .dentora-login-modal {
          width: 100%;
          max-width: 445px;
          position: relative;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 27px;
          background: var(--card);
          color: var(--text);
          box-shadow: 0 35px 100px rgba(0,0,0,.4);
        }

        .login-decoration {
          height: 155px;
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 80% 20%,
              rgba(65, 220, 145, .24),
              transparent 40%
            ),
            linear-gradient(
              135deg,
              #071d13,
              #0d4832
            );
        }

        .login-decoration::before,
        .login-decoration::after {
          content: "";
          position: absolute;
          border: 1px solid rgba(159, 240, 189, .15);
          border-radius: 50%;
        }

        .login-decoration::before {
          width: 230px;
          height: 230px;
          right: -60px;
          top: -120px;
        }

        .login-decoration::after {
          width: 150px;
          height: 150px;
          right: 25px;
          bottom: -105px;
        }

        .login-close {
          position: absolute;
          top: 15px;
          right: 15px;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 11px;
          background: rgba(255,255,255,.1);
          color: white;
          cursor: pointer;
          transition: .2s;
          z-index: 2;
        }

        .login-close:hover {
          background: rgba(255,255,255,.2);
          transform: rotate(90deg);
        }

        .login-brand {
          position: absolute;
          left: 30px;
          bottom: 23px;
          display: flex;
          align-items: center;
          gap: 12px;
          color: white;
          z-index: 1;
        }

        .login-brand-icon {
          width: 47px;
          height: 47px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: #a0edbb;
          color: #082116;
        }

        .login-brand-name {
          font-size: 21px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .login-brand-caption {
          color: rgba(255,255,255,.65);
          font-size: 9px;
          letter-spacing: 1.3px;
          margin-top: 4px;
        }

        .login-content {
          padding: 32px;
        }

        .login-eyebrow {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--accent);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .login-title {
          color: var(--text);
          font-size: 28px;
          letter-spacing: -1px;
          font-weight: 900;
          margin: 0;
        }

        .login-description {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.8;
          margin: 10px 0 25px;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 17px;
        }

        .login-field-label {
          display: block;
          color: var(--text);
          font-size: 10px;
          font-weight: 800;
          margin-bottom: 9px;
        }

        .login-input-wrap {
          height: 50px;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 0 14px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--surface);
          transition: .25s;
        }

        .login-input-wrap:focus-within {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-soft);
        }

        .login-input-icon {
          color: var(--muted);
          flex-shrink: 0;
        }

        .login-input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: var(--text);
          font-family: inherit;
          font-size: 12px;
        }

        .login-input::placeholder {
          color: var(--muted);
          opacity: .75;
        }

        .login-password-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: var(--muted);
          cursor: pointer;
          padding: 5px;
        }

        .login-password-toggle:hover {
          color: var(--accent);
        }

        .login-error {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          padding: 12px;
          border: 1px solid rgba(220, 70, 70, .25);
          border-radius: 10px;
          background: rgba(220, 70, 70, .08);
          color: #ed7777;
          font-size: 10px;
          line-height: 1.6;
        }

        .login-error svg {
          flex-shrink: 0;
        }

        .login-submit {
          height: 51px;
          width: 100%;
          margin-top: 4px;
          border: none;
          border-radius: 13px;
          background: var(--accent);
          color: #07130d;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-family: inherit;
          font-size: 11px;
          font-weight: 900;
          cursor: pointer;
          transition: .25s;
        }

        .login-submit:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px var(--glow);
        }

        .login-submit:disabled {
          opacity: .65;
          cursor: not-allowed;
        }

        .login-security {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          color: var(--muted);
          font-size: 9px;
          margin-top: 20px;
        }

        .login-security svg {
          color: var(--accent);
        }

        @media(max-width: 480px) {
          .dentora-login-modal {
            border-radius: 21px;
          }

          .login-content {
            padding: 25px 21px;
          }

          .login-decoration {
            height: 130px;
          }

          .login-title {
            font-size: 25px;
          }
        }
      `}</style>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="dentora-login-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                onClose?.();
              }
            }}
          >

            <motion.div
              className="dentora-login-modal"
              initial={{ opacity: 0, y: 35, scale: .94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: .96 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 25
              }}
              onMouseDown={(event) => event.stopPropagation()}
            >

              {/* DECORATIVE HEADER */}

              <div className="login-decoration">

                <button
                  type="button"
                  className="login-close"
                  onClick={onClose}
                  aria-label="Close"
                >
                  <X size={18} />
                </button>

                <div className="login-brand">

                  <div className="login-brand-icon">
                    <Stethoscope size={25} />
                  </div>

                  <div>
                    <div className="login-brand-name">
                      DENTORA
                    </div>

                    <div className="login-brand-caption">
                      ADMINISTRATION PORTAL
                    </div>
                  </div>

                </div>

              </div>

              {/* FORM */}

              <div className="login-content">

                <div className="login-eyebrow">
                  <Sparkles size={13} />
                  {t("adminAccess")}
                </div>

                <h2 className="login-title">
                  {t("welcomeBack")}
                </h2>

                <p className="login-description">
                  {t("loginDescription")}
                </p>

                <form
                  className="login-form"
                  onSubmit={handleLogin}
                >

                  {/* USERNAME */}

                  <div>
                    <label className="login-field-label">
                      {t("username")}
                    </label>

                    <div className="login-input-wrap">

                      <UserRound
                        size={17}
                        className="login-input-icon"
                      />

                      <input
                        className="login-input"
                        type="text"
                        placeholder={t("enterUsername")}
                        value={username}
                        onChange={(event) => {
                          setUsername(event.target.value);
                          setError("");
                        }}
                        autoComplete="username"
                        autoFocus
                        required
                      />

                    </div>
                  </div>

                  {/* PASSWORD */}

                  <div>
                    <label className="login-field-label">
                      {t("password")}
                    </label>

                    <div className="login-input-wrap">

                      <LockKeyhole
                        size={17}
                        className="login-input-icon"
                      />

                      <input
                        className="login-input"
                        type={showPassword ? "text" : "password"}
                        placeholder={t("enterPassword")}
                        value={password}
                        onChange={(event) => {
                          setPassword(event.target.value);
                          setError("");
                        }}
                        autoComplete="current-password"
                        required
                      />

                      <button
                        type="button"
                        className="login-password-toggle"
                        onClick={() =>
                          setShowPassword((previous) => !previous)
                        }
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>

                    </div>
                  </div>

                  {/* ERROR */}

                  <AnimatePresence>
                    {error && (
                      <motion.div
                        className="login-error"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <AlertCircle size={15} />
                        {error}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* SUBMIT */}

                  <button
                    type="submit"
                    className="login-submit"
                    disabled={loading}
                  >
                    {loading ? (
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      >
                        <Sparkles size={18} />
                      </motion.span>
                    ) : (
                      <>
                        {t("signIn")}
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                </form>

                <div className="login-security">
                  <ShieldCheck size={14} />
                  {t("secureAdminAccess")}
                </div>

              </div>

            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
