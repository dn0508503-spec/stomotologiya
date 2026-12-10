
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Stethoscope,
  ArrowRight,
  ArrowUpRight,
 
 
  Send,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Heart,
  Sparkles,
  CheckCircle2,
  Clock
} from "lucide-react";

import { useApp } from "../context/AppContext";

export default function Footer() {
  const { t, language, notify } = useApp();

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: t("quickLinks"),
      links: [
        { label: t("home"), path: "/" },
        { label: t("clinics"), path: "/clinics" },
        { label: t("favorites"), path: "/favorites" },
        { label: t("admin"), path: "/admin" }
      ]
    },
    {
      title: t("services"),
      links: [
        { label: "Dental Implants", path: "/clinics" },
        { label: "Teeth Whitening", path: "/clinics" },
        { label: "Orthodontics", path: "/clinics" },
        { label: "Professional Cleaning", path: "/clinics" }
      ]
    }
  ];

  const handleSubscribe = (event) => {
    event.preventDefault();

    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      notify(t("invalidEmail"), "error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      notify(t("invalidEmail"), "error");
      return;
    }

    const subscribers = JSON.parse(
      localStorage.getItem("dentora_subscribers") || "[]"
    );

    if (subscribers.includes(trimmedEmail)) {
      notify(t("alreadySubscribed"), "warning");
      return;
    }

    localStorage.setItem(
      "dentora_subscribers",
      JSON.stringify([...subscribers, trimmedEmail])
    );

    setSubscribed(true);
    setEmail("");
    notify(t("newsletterSuccess"), "success");
  };

  const socialLinks = [
   
    
    {
      icon: Send,
      label: "Telegram",
      url: "https://t.me/"
    }
  ];

  return (
    <>
      <style>{`
        .dentora-footer {
          position: relative;
          overflow: hidden;
          margin-top: 110px;
          background: var(--footer-bg, #070d0a);
          color: var(--text);
          border-top: 1px solid var(--border);
        }

        .footer-glow {
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          filter: blur(120px);
          opacity: .12;
          pointer-events: none;
        }

        .footer-glow.one {
          background: var(--accent);
          top: -300px;
          left: -150px;
        }

        .footer-glow.two {
          background: #168d68;
          bottom: -350px;
          right: -100px;
        }

        .footer-container {
          max-width: 1440px;
          margin: auto;
          padding: 0 5%;
          position: relative;
          z-index: 2;
        }

        .footer-cta {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          padding: 55px 55px;
          margin-top: 70px;
          border: 1px solid var(--border);
          border-radius: 28px;
          overflow: hidden;
          background:
            linear-gradient(
              120deg,
              var(--accent-soft),
              var(--surface)
            );
        }

        .footer-cta::before {
          content: "";
          position: absolute;
          width: 300px;
          height: 300px;
          border: 1px solid var(--accent);
          border-radius: 50%;
          opacity: .12;
          right: 15%;
          top: -190px;
        }

        .footer-cta-content {
          max-width: 620px;
          position: relative;
          z-index: 1;
        }

        .footer-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 2px;
          color: var(--accent);
          text-transform: uppercase;
          margin-bottom: 15px;
        }

        .footer-cta h2 {
          margin: 0;
          font-size: clamp(27px, 4vw, 43px);
          line-height: 1.15;
          letter-spacing: -1.7px;
          font-weight: 850;
          color: var(--text);
        }

        .footer-cta p {
          margin: 15px 0 0;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.8;
          max-width: 510px;
        }

        .footer-cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: var(--accent);
          color: #07130d;
          border-radius: 14px;
          padding: 17px 23px;
          text-decoration: none;
          white-space: nowrap;
          font-size: 13px;
          font-weight: 850;
          transition: .3s;
          position: relative;
          z-index: 1;
        }

        .footer-cta-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 35px var(--glow);
        }

        .footer-main {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.25fr;
          gap: 65px;
          padding: 75px 0 65px;
        }

        .footer-brand {
          max-width: 310px;
        }

        .footer-logo {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          text-decoration: none;
          color: var(--text);
        }

        .footer-logo-icon {
          width: 43px;
          height: 43px;
          background: var(--accent);
          color: #07130d;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 25px var(--glow);
        }

        .footer-logo-name {
          font-size: 23px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .footer-brand-description {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.9;
          margin: 23px 0;
        }

        .footer-trust {
          display: flex;
          align-items: center;
          gap: 9px;
          color: var(--accent);
          font-size: 11px;
          font-weight: 750;
        }

        .footer-column h3 {
          margin: 0 0 25px;
          color: var(--text);
          font-size: 13px;
          font-weight: 850;
          letter-spacing: .3px;
        }

        .footer-link-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .footer-link {
          width: fit-content;
          text-decoration: none;
          color: var(--muted);
          font-size: 12px;
          transition: .25s;
        }

        .footer-link:hover {
          color: var(--accent);
          transform: translateX(4px);
        }

        .footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 19px;
        }

        .footer-contact {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.6;
        }

        .footer-contact-icon {
          color: var(--accent);
          flex-shrink: 0;
        }

        .footer-newsletter {
          padding: 25px;
          border: 1px solid var(--border);
          border-radius: 20px;
          background: var(--surface);
        }

        .footer-newsletter h3 {
          margin: 0 0 10px;
          font-size: 15px;
        }

        .footer-newsletter p {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.7;
          margin: 0 0 18px;
        }

        .newsletter-form {
          display: flex;
          padding: 5px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg);
        }

        .newsletter-form input {
          min-width: 0;
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text);
          padding: 10px;
          font-size: 11px;
        }

        .newsletter-form button {
          width: 39px;
          height: 39px;
          border: none;
          border-radius: 9px;
          background: var(--accent);
          color: #07130d;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: .25s;
          flex-shrink: 0;
        }

        .newsletter-form button:hover {
          transform: scale(1.06);
        }

        .newsletter-success {
          display: flex;
          align-items: center;
          gap: 9px;
          color: var(--accent);
          font-size: 12px;
          font-weight: 700;
        }

        .footer-socials {
          display: flex;
          gap: 10px;
          margin-top: 24px;
        }

        .footer-social {
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border);
          border-radius: 12px;
          color: var(--muted);
          transition: .25s;
        }

        .footer-social:hover {
          background: var(--accent);
          color: #07130d;
          border-color: var(--accent);
          transform: translateY(-4px);
        }

        .footer-bottom {
          border-top: 1px solid var(--border);
          padding: 25px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .footer-copyright {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.7;
        }

        .footer-bottom-links {
          display: flex;
          align-items: center;
          gap: 25px;
        }

        .footer-bottom-links a {
          text-decoration: none;
          color: var(--muted);
          font-size: 11px;
          transition: .2s;
        }

        .footer-bottom-links a:hover {
          color: var(--accent);
        }

        .footer-made {
          color: var(--muted);
          font-size: 10px;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .footer-made svg {
          color: var(--accent);
        }

        @media(max-width: 1100px) {
          .footer-main {
            grid-template-columns: 1.2fr 1fr 1fr;
            gap: 40px;
          }

          .footer-newsletter-column {
            grid-column: 1 / -1;
          }
        }

        @media(max-width: 700px) {
          .footer-container {
            padding: 0 5%;
          }

          .footer-cta {
            padding: 35px 25px;
            flex-direction: column;
            align-items: flex-start;
            margin-top: 50px;
          }

          .footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 40px 25px;
            padding: 55px 0;
          }

          .footer-brand {
            grid-column: 1 / -1;
          }

          .footer-newsletter-column {
            grid-column: 1 / -1;
          }

          .footer-bottom {
            align-items: flex-start;
            flex-direction: column;
          }

          .footer-bottom-links {
            flex-wrap: wrap;
            gap: 15px;
          }
        }

        @media(max-width: 400px) {
          .footer-main {
            grid-template-columns: 1fr;
          }

          .footer-brand,
          .footer-newsletter-column {
            grid-column: auto;
          }
        }
      `}</style>

      <footer className="dentora-footer">

        <div className="footer-glow one" />
        <div className="footer-glow two" />

        <div className="footer-container">

          {/* CTA SECTION */}

          <motion.section
            className="footer-cta"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}
          >
            <div className="footer-cta-content">

              <div className="footer-eyebrow">
                <Sparkles size={14} />
                DENTORA EXPERIENCE
              </div>

              <h2>{t("offerTitle")}</h2>

              <p>{t("offerText")}</p>

            </div>

            <Link
              to="/clinics"
              className="footer-cta-btn"
            >
              {t("explore")}
              <ArrowRight size={17} />
            </Link>
          </motion.section>

          {/* MAIN FOOTER */}

          <div className="footer-main">

            <motion.div
              className="footer-brand"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >

              <Link to="/" className="footer-logo">
                <div className="footer-logo-icon">
                  <Stethoscope size={23} />
                </div>

                <span className="footer-logo-name">
                  DENTORA
                </span>
              </Link>

              <p className="footer-brand-description">
                {t("footerText")}
              </p>

              <div className="footer-trust">
                <ShieldCheck size={17} />
                <span>YOUR SMILE. OUR PRIORITY.</span>
              </div>

              <div className="footer-socials">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <motion.a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="footer-social"
                      aria-label={social.label}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: .9 }}
                    >
                      <Icon size={17} />
                    </motion.a>
                  );
                })}
              </div>

            </motion.div>

            {/* LINKS */}

            {footerLinks.map((column, index) => (
              <motion.div
                className="footer-column"
                key={column.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * .1 }}
              >

                <h3>{column.title}</h3>

                <div className="footer-link-list">
                  {column.links.map((link) => (
                    <Link
                      key={link.label}
                      to={link.path}
                      className="footer-link"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

              </motion.div>
            ))}

            {/* CONTACT */}

            <motion.div
              className="footer-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >

              <h3>{t("contact")}</h3>

              <div className="footer-contact-list">

                <div className="footer-contact">
                  <MapPin size={17} className="footer-contact-icon" />
                  <span>
                    Tashkent, Uzbekistan
                  </span>
                </div>

                <div className="footer-contact">
                  <Phone size={17} className="footer-contact-icon" />
                  <span>
                    +998 90 000 00 00
                  </span>
                </div>

                <div className="footer-contact">
                  <Mail size={17} className="footer-contact-icon" />
                  <span>
                    hello@dentora.uz
                  </span>
                </div>

                <div className="footer-contact">
                  <Clock size={17} className="footer-contact-icon" />
                  <span>
                    Mon – Sat: 09:00 – 20:00
                  </span>
                </div>

              </div>

            </motion.div>

            {/* NEWSLETTER */}

            <motion.div
              className="footer-newsletter-column"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >

              <div className="footer-newsletter">

                <h3>{t("newsletter")}</h3>

                <p>{t("newsletterText")}</p>

                {subscribed ? (
                  <div className="newsletter-success">
                    <CheckCircle2 size={18} />
                    {t("newsletterSuccess")}
                  </div>
                ) : (
                  <form
                    className="newsletter-form"
                    onSubmit={handleSubscribe}
                  >
                    <input
                      type="email"
                      placeholder={t("email")}
                      value={email}
                      onChange={(event) =>
                        setEmail(event.target.value)
                      }
                      required
                    />

                    <button
                      type="submit"
                      aria-label={t("subscribe")}
                    >
                      <ArrowRight size={18} />
                    </button>
                  </form>
                )}

              </div>

            </motion.div>

          </div>

          {/* BOTTOM */}

          <div className="footer-bottom">

            <div className="footer-copyright">
              © {currentYear} DENTORA. {t("allRights")}
              <br />
              {t("disclaimer")}
            </div>

            <div className="footer-bottom-links">
              <Link to="/">{t("home")}</Link>
              <Link to="/clinics">{t("clinics")}</Link>
              <Link to="/favorites">{t("favorites")}</Link>
            </div>

            <div className="footer-made">
              Made with
              <Heart size={12} fill="currentColor" />
              by DENTORA
            </div>

          </div>

        </div>
      </footer>
    </>
  );
}
