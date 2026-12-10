
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Heart,
  Star,
  MapPin,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  GitCompareArrows,
  Check,
  Sparkles,
  Navigation,
  Stethoscope,
  MessageCircle
} from "lucide-react";

import { useApp } from "../context/AppContext";

export default function ClinicCard({ clinic, index = 0, view = "grid" }) {
  const {
    t,
    toggleFavorite,
    isFavorite,
    compareList,
    toggleCompare,
    notify
  } = useApp();

  if (!clinic) return null;

  const favorite = isFavorite(clinic.id);

  const isCompared = compareList.some(
    (item) => item.id === clinic.id
  );

  const rating = Number(clinic.rating || 0);

  const reviewsCount =
    clinic.reviewsCount ??
    clinic.reviewsList?.length ??
    0;

  const image =
    clinic.image ||
    clinic.images?.[0] ||
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85";

  const services = Array.isArray(clinic.services)
    ? clinic.services
    : [];

  const firstPrice = clinic.priceFrom
    ? clinic.priceFrom
    : clinic.prices?.[0]?.price;

  const handleFavorite = (event) => {
    event.preventDefault();
    event.stopPropagation();

    toggleFavorite(clinic.id);

    notify(
      favorite ? t("removedFromFavorites") : t("addedToFavorites"),
      "success"
    );
  };

  const handleCompare = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!isCompared && compareList.length >= 3) {
      notify(t("compareLimit"), "warning");
      return;
    }

    toggleCompare(clinic.id);

    notify(
      isCompared ? t("removedFromCompare") : t("addedToCompare"),
      "success"
    );
  };

  const handleImageError = (event) => {
    event.currentTarget.src =
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85";
  };

  const formattedPrice = firstPrice
    ? `${Number(firstPrice).toLocaleString("en-US")} UZS`
    : t("priceOnRequest");

  const isList = view === "list";

  return (
    <>
      <style>{`
        .clinic-card {
          position: relative;
          overflow: hidden;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 23px;
          transition:
            transform .35s ease,
            border-color .35s ease,
            box-shadow .35s ease;
          min-width: 0;
          height: 100%;
        }

        .clinic-card:hover {
          transform: translateY(-7px);
          border-color: var(--accent);
          box-shadow: 0 20px 55px rgba(0,0,0,.13);
        }

        .clinic-card.list {
          display: grid;
          grid-template-columns: 310px minmax(0, 1fr);
          min-height: 270px;
        }

        .clinic-card-image-wrap {
          position: relative;
          height: 225px;
          overflow: hidden;
          background: var(--surface);
        }

        .clinic-card.list .clinic-card-image-wrap {
          height: 100%;
          min-height: 270px;
        }

        .clinic-card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform .65s cubic-bezier(.2,.7,.2,1);
        }

        .clinic-card:hover .clinic-card-image {
          transform: scale(1.07);
        }

        .clinic-card-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0,0,0,.22) 0%,
            transparent 42%,
            rgba(0,0,0,.25) 100%
          );
          pointer-events: none;
        }

        .clinic-card-top-badges {
          position: absolute;
          top: 14px;
          left: 14px;
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          z-index: 2;
        }

        .clinic-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 10px;
          border-radius: 8px;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: .55px;
          text-transform: uppercase;
          backdrop-filter: blur(12px);
        }

        .clinic-badge.verified {
          background: rgba(11, 36, 25, .85);
          color: #9ff0bd;
        }

        .clinic-badge.popular {
          background: rgba(255,255,255,.92);
          color: #8b6822;
        }

        .clinic-card-actions {
          position: absolute;
          top: 13px;
          right: 13px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          z-index: 3;
        }

        .clinic-icon-btn {
          width: 37px;
          height: 37px;
          border-radius: 11px;
          border: 1px solid rgba(255,255,255,.3);
          background: rgba(255,255,255,.91);
          color: #26352d;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: .25s;
          backdrop-filter: blur(10px);
        }

        .clinic-icon-btn:hover {
          transform: scale(1.09);
          background: white;
        }

        .clinic-icon-btn.favorite-active {
          color: #e64e70;
          background: white;
        }

        .clinic-icon-btn.compare-active {
          color: #087b53;
          background: white;
        }

        .clinic-card-rating {
          position: absolute;
          bottom: 13px;
          left: 14px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,.94);
          color: #26352d;
          padding: 8px 11px;
          border-radius: 9px;
          font-size: 11px;
          font-weight: 850;
          backdrop-filter: blur(12px);
        }

        .clinic-card-rating svg {
          color: #e8a52d;
          fill: #e8a52d;
        }

        .clinic-card-rating span {
          color: #738078;
          font-weight: 600;
        }

        .clinic-card-content {
          padding: 21px;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .clinic-card-category {
          color: var(--accent);
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          margin-bottom: 9px;
        }

        .clinic-card-title-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
        }

        .clinic-card-title {
          color: var(--text);
          font-size: 19px;
          line-height: 1.3;
          letter-spacing: -.55px;
          font-weight: 850;
          margin: 0;
          overflow-wrap: anywhere;
        }

        .clinic-card-title a {
          color: inherit;
          text-decoration: none;
          transition: color .2s;
        }

        .clinic-card-title a:hover {
          color: var(--accent);
        }

        .clinic-card-description {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.75;
          margin: 10px 0 15px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .clinic-card-meta {
          display: flex;
          flex-direction: column;
          gap: 9px;
          margin-bottom: 17px;
        }

        .clinic-meta-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--muted);
          font-size: 10px;
          min-width: 0;
        }

        .clinic-meta-item svg {
          flex-shrink: 0;
          color: var(--accent);
        }

        .clinic-meta-item span {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .clinic-card-services {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 17px;
        }

        .clinic-service-tag {
          padding: 6px 9px;
          border-radius: 7px;
          background: var(--accent-soft);
          color: var(--accent);
          font-size: 9px;
          font-weight: 750;
        }

        .clinic-service-more {
          color: var(--muted);
          font-size: 9px;
          padding: 6px 2px;
        }

        .clinic-card-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: auto;
          padding-top: 15px;
          border-top: 1px solid var(--border);
        }

        .clinic-price-label {
          color: var(--muted);
          font-size: 9px;
          margin-bottom: 5px;
        }

        .clinic-price {
          color: var(--text);
          font-size: 15px;
          font-weight: 900;
          letter-spacing: -.4px;
        }

        .clinic-price small {
          color: var(--muted);
          font-size: 9px;
          font-weight: 600;
        }

        .clinic-details-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: var(--accent);
          color: #07130d;
          padding: 12px 15px;
          border-radius: 11px;
          text-decoration: none;
          font-size: 10px;
          font-weight: 850;
          white-space: nowrap;
          transition: .25s;
        }

        .clinic-details-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 22px var(--glow);
        }

        .clinic-card.list .clinic-card-content {
          padding: 25px 28px;
        }

        .clinic-card.list .clinic-card-description {
          -webkit-line-clamp: 3;
          max-width: 700px;
        }

        @media(max-width: 850px) {
          .clinic-card.list {
            grid-template-columns: 240px minmax(0, 1fr);
          }
        }

        @media(max-width: 600px) {
          .clinic-card.list {
            display: flex;
            flex-direction: column;
          }

          .clinic-card.list .clinic-card-image-wrap {
            height: 210px;
            min-height: 210px;
          }

          .clinic-card.list .clinic-card-content {
            padding: 19px;
          }

          .clinic-card-title {
            font-size: 17px;
          }

          .clinic-details-btn {
            padding: 11px 12px;
          }
        }
      `}</style>

      <motion.article
        className={`clinic-card ${isList ? "list" : ""}`}
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{
          duration: 0.45,
          delay: Math.min(index * 0.045, 0.3)
        }}
        layout
      >

        {/* IMAGE */}

        <div className="clinic-card-image-wrap">

          <img
            src={image}
            alt={clinic.name || "Dental clinic"}
            className="clinic-card-image"
            loading="lazy"
            onError={handleImageError}
          />

          <div className="clinic-card-image-overlay" />

          {/* BADGES */}

          <div className="clinic-card-top-badges">

            {clinic.verified && (
              <span className="clinic-badge verified">
                <ShieldCheck size={12} />
                VERIFIED
              </span>
            )}

            {clinic.popular && (
              <span className="clinic-badge popular">
                <Sparkles size={11} />
                POPULAR
              </span>
            )}

          </div>

          {/* ACTION BUTTONS */}

          <div className="clinic-card-actions">

            <motion.button
              type="button"
              className={`clinic-icon-btn ${
                favorite ? "favorite-active" : ""
              }`}
              onClick={handleFavorite}
              whileTap={{ scale: 0.85 }}
              aria-label={
                favorite
                  ? "Remove from favorites"
                  : "Add to favorites"
              }
              title={t("favorites")}
            >
              <Heart
                size={18}
                fill={favorite ? "currentColor" : "none"}
              />
            </motion.button>

            <motion.button
              type="button"
              className={`clinic-icon-btn ${
                isCompared ? "compare-active" : ""
              }`}
              onClick={handleCompare}
              whileTap={{ scale: 0.85 }}
              aria-label="Compare clinic"
              title={t("compare")}
            >
              {isCompared ? (
                <Check size={17} />
              ) : (
                <GitCompareArrows size={17} />
              )}
            </motion.button>

          </div>

          {/* RATING */}

          <div className="clinic-card-rating">
            <Star size={13} />
            {rating.toFixed(1)}
            <span>({reviewsCount})</span>
          </div>

        </div>

        {/* CONTENT */}

        <div className="clinic-card-content">

          <div className="clinic-card-category">
            {clinic.category || "DENTAL CLINIC"}
          </div>

          <div className="clinic-card-title-row">

            <h3 className="clinic-card-title">
              <Link to={`/clinics/${clinic.id}`}>
                {clinic.name || "Dental Clinic"}
              </Link>
            </h3>

          </div>

          <p className="clinic-card-description">
            {clinic.description ||
              t("clinicDescription")}
          </p>

          {/* META INFORMATION */}

          <div className="clinic-card-meta">

            <div className="clinic-meta-item">
              <MapPin size={14} />
              <span>
                {clinic.address || "Tashkent, Uzbekistan"}
              </span>
            </div>

            {clinic.distance && (
              <div className="clinic-meta-item">
                <Navigation size={13} />
                <span>{clinic.distance} km away</span>
              </div>
            )}

            <div className="clinic-meta-item">
              <Clock size={14} />
              <span>
                {clinic.openNow
                  ? t("openNow")
                  : clinic.workingHours || t("checkHours")}
              </span>
            </div>

          </div>

          {/* SERVICES */}

          {services.length > 0 && (
            <div className="clinic-card-services">

              {services.slice(0, 3).map((service, serviceIndex) => (
                <span
                  className="clinic-service-tag"
                  key={`${clinic.id}-service-${serviceIndex}`}
                >
                  {typeof service === "string"
                    ? service
                    : service.name}
                </span>
              ))}

              {services.length > 3 && (
                <span className="clinic-service-more">
                  +{services.length - 3} more
                </span>
              )}

            </div>
          )}

          {/* PRICE + DETAILS */}

          <div className="clinic-card-bottom">

            <div>
              <div className="clinic-price-label">
                {t("priceFrom")}
              </div>

              <div className="clinic-price">
                {formattedPrice}
              </div>
            </div>

            <Link
              to={`/clinics/${clinic.id}`}
              className="clinic-details-btn"
            >
              {t("viewDetails")}
              <ArrowUpRight size={15} />
            </Link>

          </div>

        </div>

      </motion.article>
    </>
  );
}
