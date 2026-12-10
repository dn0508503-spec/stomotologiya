
import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  X,
  Bell,
  Sparkles
} from "lucide-react";

import { useApp } from "../context/AppContext";

const notificationStyles = {
  success: {
    icon: CheckCircle2,
    color: "#35c98b",
    title: "Success"
  },
  error: {
    icon: XCircle,
    color: "#f16b75",
    title: "Error"
  },
  warning: {
    icon: AlertTriangle,
    color: "#e9ad4d",
    title: "Warning"
  },
  info: {
    icon: Info,
    color: "#65a9ed",
    title: "Information"
  }
};

function NotificationItem({ notification, onRemove, index }) {
  const type = notification.type || "info";
  const config = notificationStyles[type] || notificationStyles.info;
  const Icon = config.icon;

  const duration = notification.duration ?? 4500;

  useEffect(() => {
    if (duration <= 0) return;

    const timer = setTimeout(() => {
      onRemove(notification.id);
    }, duration);

    return () => clearTimeout(timer);
  }, [notification.id, duration, onRemove]);

  return (
    <motion.div
      layout
      initial={{
        opacity: 0,
        x: 60,
        scale: 0.94
      }}
      animate={{
        opacity: 1,
        x: 0,
        scale: 1
      }}
      exit={{
        opacity: 0,
        x: 45,
        scale: 0.92,
        height: 0,
        marginBottom: 0
      }}
      transition={{
        type: "spring",
        stiffness: 360,
        damping: 28,
        delay: index * 0.04
      }}
      className="dentora-notification"
      style={{
        "--notification-color": config.color
      }}
    >
      <div className="notification-accent" />

      <div className="notification-icon">
        <Icon size={21} strokeWidth={2.2} />
      </div>

      <div className="notification-content">
        <div className="notification-heading">
          {notification.title || config.title}
        </div>

        <div className="notification-message">
          {notification.message}
        </div>

        {notification.description && (
          <div className="notification-description">
            {notification.description}
          </div>
        )}
      </div>

      <button
        className="notification-close"
        type="button"
        onClick={() => onRemove(notification.id)}
        aria-label="Close notification"
      >
        <X size={16} />
      </button>

      {duration > 0 && (
        <motion.div
          className="notification-progress"
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{
            duration: duration / 1000,
            ease: "linear"
          }}
        />
      )}
    </motion.div>
  );
}

export default function Notification() {
  const {
    notifications = [],
    removeNotification
  } = useApp();

  const visibleNotifications = notifications.slice(-5);

  return (
    <>
      <style>{`
        .dentora-notification-container {
          position: fixed;
          z-index: 10000;
          top: 88px;
          right: 25px;
          width: min(380px, calc(100vw - 30px));
          display: flex;
          flex-direction: column;
          gap: 11px;
          pointer-events: none;
        }

        .dentora-notification {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 13px;
          padding: 17px 15px;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--card);
          color: var(--text);
          box-shadow: 0 15px 45px rgba(0,0,0,.19);
          pointer-events: auto;
          backdrop-filter: blur(20px);
        }

        .notification-accent {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: var(--notification-color);
        }

        .notification-icon {
          width: 37px;
          height: 37px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 11px;
          background: color-mix(
            in srgb,
            var(--notification-color) 13%,
            transparent
          );
          color: var(--notification-color);
        }

        .notification-content {
          min-width: 0;
          flex: 1;
          padding-top: 1px;
        }

        .notification-heading {
          font-size: 12px;
          font-weight: 900;
          margin-bottom: 5px;
          color: var(--text);
        }

        .notification-message {
          font-size: 11px;
          line-height: 1.6;
          color: var(--text);
          overflow-wrap: anywhere;
        }

        .notification-description {
          font-size: 10px;
          line-height: 1.6;
          color: var(--muted);
          margin-top: 5px;
        }

        .notification-close {
          width: 27px;
          height: 27px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 8px;
          background: transparent;
          color: var(--muted);
          cursor: pointer;
          transition: .2s;
        }

        .notification-close:hover {
          background: var(--surface);
          color: var(--text);
          transform: rotate(90deg);
        }

        .notification-progress {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--notification-color);
          transform-origin: left;
          opacity: .8;
        }

        @media(max-width: 600px) {
          .dentora-notification-container {
            top: 75px;
            right: 15px;
            width: calc(100vw - 30px);
          }

          .dentora-notification {
            padding: 14px 12px;
          }
        }

        @media(prefers-reduced-motion: reduce) {
          .dentora-notification,
          .notification-close {
            transition: none;
          }
        }
      `}</style>

      <div
        className="dentora-notification-container"
        aria-live="polite"
        aria-relevant="additions removals"
      >
        <AnimatePresence mode="popLayout">
          {visibleNotifications.map((notification, index) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              index={index}
              onRemove={removeNotification}
            />
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
