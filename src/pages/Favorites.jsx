
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Search,
  SlidersHorizontal,
  ArrowRight,
  ArrowLeft,
  Star,
  MapPin,
  Trash2,
  LayoutGrid,
  List,
  Sparkles,
  Stethoscope,
  HeartOff,
  X,
  ShieldCheck,
  ChevronDown
} from "lucide-react";

import { useApp } from "../context/AppContext";
import ClinicCard from "../components/ClinicCard";

export default function Favorites() {
  const {
    clinics = [],
    favorites = [],
    isFavorite,
    toggleFavorite,
    notify,
    language = "en"
  } = useApp();

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [viewMode, setViewMode] = useState("grid");
  const [showSort, setShowSort] = useState(false);
  const [confirmClinic, setConfirmClinic] = useState(null);

  const translations = {
    en: {
      eyebrow: "YOUR PERSONAL COLLECTION",
      title: "Your favorites",
      subtitle: "All your favorite dental clinics in one convenient place.",
      saved: "Saved clinics",
      search: "Search your favorites...",
      sort: "Sort by",
      recent: "Recently added",
      rating: "Highest rating",
      name: "Name: A–Z",
      price: "Lowest price",
      results: "clinics found",
      emptyTitle: "Your collection is waiting",
      emptyText: "You haven't saved any dental clinics yet. Explore our directory and add the clinics you love.",
      explore: "Explore clinics",
      remove: "Remove from favorites",
      removed: "Removed from favorites",
      cancel: "Cancel",
      confirm: "Remove clinic?",
      confirmText: "This clinic will be removed from your favorites.",
      yesRemove: "Yes, remove",
      noResults: "No clinics found",
      noResultsText: "Try another search phrase.",
      verified: "Verified",
      ratingLabel: "Rating",
      viewClinic: "View clinic",
      all: "All favorites",
      clearSearch: "Clear search",
      clinics: "Clinics",
      savedLabel: "SAVED FOR LATER",
      tip: "Your favorites are saved automatically on this device.",
      popular: "POPULAR CHOICE"
    },
    ru: {
      eyebrow: "ВАША ЛИЧНАЯ КОЛЛЕКЦИЯ",
      title: "Избранное",
      subtitle: "Все понравившиеся стоматологии в одном удобном месте.",
      saved: "Сохранённые клиники",
      search: "Поиск в избранном...",
      sort: "Сортировка",
      recent: "Недавно добавленные",
      rating: "Высокий рейтинг",
      name: "По названию: А–Я",
      price: "Сначала недорогие",
      results: "клиник найдено",
      emptyTitle: "Ваша коллекция ждёт",
      emptyText: "Вы ещё не добавили стоматологии в избранное. Изучите каталог и сохраните понравившиеся клиники.",
      explore: "Посмотреть клиники",
      remove: "Удалить из избранного",
      removed: "Удалено из избранного",
      cancel: "Отмена",
      confirm: "Удалить клинику?",
      confirmText: "Эта стоматология будет удалена из избранного.",
      yesRemove: "Да, удалить",
      noResults: "Клиники не найдены",
      noResultsText: "Попробуйте изменить поисковый запрос.",
      verified: "Проверена",
      ratingLabel: "Рейтинг",
      viewClinic: "Посмотреть клинику",
      all: "Всё избранное",
      clearSearch: "Очистить поиск",
      clinics: "Клиники",
      savedLabel: "СОХРАНЕНО НА ПОТОМ",
      tip: "Ваше избранное автоматически сохраняется на этом устройстве.",
      popular: "ПОПУЛЯРНЫЙ ВЫБОР"
    },
    uz: {
      eyebrow: "SIZNING SHAXSIY TO'PLAMINGIZ",
      title: "Sevimlilar",
      subtitle: "Siz yoqtirgan barcha stomatologiyalar bir joyda.",
      saved: "Saqlangan klinikalar",
      search: "Sevimlilardan qidirish...",
      sort: "Saralash",
      recent: "Yaqinda qo'shilgan",
      rating: "Yuqori reyting",
      name: "Nomi: A–Z",
      price: "Avval arzonlari",
      results: "ta klinika topildi",
      emptyTitle: "To'plamingiz sizni kutmoqda",
      emptyText: "Hozircha sevimlilarga klinika qo'shmadingiz. Katalogni ko'rib chiqing va yoqtirgan klinikalaringizni saqlang.",
      explore: "Klinikalarni ko'rish",
      remove: "Sevimlilardan o'chirish",
      removed: "Sevimlilardan olib tashlandi",
      cancel: "Bekor qilish",
      confirm: "Klinikani o'chirasizmi?",
      confirmText: "Ushbu klinika sevimlilar ro'yxatidan olib tashlanadi.",
      yesRemove: "Ha, o'chirish",
      noResults: "Klinikalar topilmadi",
      noResultsText: "Boshqa so'z bilan qidirib ko'ring.",
      verified: "Tekshirilgan",
      ratingLabel: "Reyting",
      viewClinic: "Klinikani ko'rish",
      all: "Barcha sevimlilar",
      clearSearch: "Qidiruvni tozalash",
      clinics: "Klinikalar",
      savedLabel: "KEYINROQ UCHUN SAQLANGAN",
      tip: "Sevimlilaringiz ushbu qurilmada avtomatik saqlanadi.",
      popular: "MASHHUR TANLOV"
    }
  };

  const t = translations[language] || translations.en;

  const favoriteClinics = useMemo(() => {
    return clinics.filter((clinic) => {
      if (typeof isFavorite === "function") {
        return isFavorite(clinic.id);
      }

      return favorites.some((item) => {
        const favoriteId =
          typeof item === "object" ? item.id : item;

        return String(favoriteId) === String(clinic.id);
      });
    });
  }, [clinics, favorites, isFavorite]);

  const filteredClinics = useMemo(() => {
    const query = search.trim().toLowerCase();

    let result = favoriteClinics.filter((clinic) => {
      if (!query) return true;

      const searchable = [
        clinic.name,
        clinic.address,
        clinic.district,
        clinic.category,
        clinic.description,
        ...(clinic.services || []).map((service) =>
          typeof service === "string"
            ? service
            : service?.name || service?.title || ""
        )
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchable.includes(query);
    });

    result = [...result];

    if (sortBy === "rating") {
      result.sort(
        (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
      );
    }

    if (sortBy === "name") {
      result.sort((a, b) =>
        String(a.name || "").localeCompare(
          String(b.name || ""),
          language === "ru" ? "ru" : language === "uz" ? "uz" : "en"
        )
      );
    }

    if (sortBy === "price") {
      result.sort((a, b) => {
        const priceA = Number(a.priceFrom || a.prices?.[0]?.price || Infinity);
        const priceB = Number(b.priceFrom || b.prices?.[0]?.price || Infinity);

        return priceA - priceB;
      });
    }

    return result;
  }, [favoriteClinics, search, sortBy, language]);

  const handleRemove = (clinic) => {
    setConfirmClinic(clinic);
  };

  const confirmRemove = () => {
    if (!confirmClinic) return;

    toggleFavorite?.(confirmClinic.id);
    notify?.(t.removed, "success");
    setConfirmClinic(null);
  };

  const sortOptions = [
    { value: "recent", label: t.recent },
    { value: "rating", label: t.rating },
    { value: "name", label: t.name },
    { value: "price", label: t.price }
  ];

  return (
    <main className="dentora-favorites">

      <style>{`
        .dentora-favorites {
          min-height: 100vh;
          padding-bottom: 100px;
          overflow: hidden;
          background: var(--bg);
          color: var(--text);
        }

        .favorites-container {
          width: min(1200px, calc(100% - 42px));
          margin: auto;
        }

        .favorites-hero {
          position: relative;
          padding: 75px 0 55px;
          overflow: hidden;
          border-bottom: 1px solid var(--border);
          background:
            radial-gradient(ellipse at 85% 20%, var(--accent-soft), transparent 45%),
            var(--bg);
        }

        .favorites-hero::before {
          position: absolute;
          top: -120px;
          right: 8%;
          width: 340px;
          height: 340px;
          border: 1px solid var(--border);
          border-radius: 50%;
          content: "";
          pointer-events: none;
        }

        .favorites-hero::after {
          position: absolute;
          top: -70px;
          right: 13%;
          width: 240px;
          height: 240px;
          border: 1px solid var(--border);
          border-radius: 50%;
          content: "";
          pointer-events: none;
        }

        .favorites-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--accent);
          font-size: 10px;
          font-weight: 950;
          letter-spacing: 2px;
        }

        .favorites-title {
          position: relative;
          z-index: 1;
          margin: 19px 0 12px;
          font-size: clamp(39px, 6vw, 65px);
          font-weight: 950;
          letter-spacing: -3px;
          line-height: 1.05;
        }

        .favorites-title span {
          color: var(--accent);
        }

        .favorites-subtitle {
          max-width: 510px;
          margin: 0;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.9;
        }

        .favorites-hero-bottom {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 28px;
        }

        .favorites-count-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--card);
          color: var(--accent);
        }

        .favorites-count-text strong {
          display: block;
          font-size: 16px;
          font-weight: 950;
        }

        .favorites-count-text span {
          display: block;
          margin-top: 3px;
          color: var(--muted);
          font-size: 9px;
        }

        .favorites-content {
          padding-top: 38px;
        }

        .favorites-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 25px;
        }

        .favorites-search {
          position: relative;
          width: min(390px, 100%);
        }

        .favorites-search > svg {
          position: absolute;
          top: 50%;
          left: 15px;
          transform: translateY(-50%);
          color: var(--muted);
        }

        .favorites-search input {
          width: 100%;
          height: 46px;
          box-sizing: border-box;
          padding: 0 43px;
          border: 1px solid var(--border);
          border-radius: 11px;
          outline: none;
          background: var(--card);
          color: var(--text);
          font-family: inherit;
          font-size: 11px;
          transition: .2s;
        }

        .favorites-search input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-soft);
        }

        .favorites-search input::placeholder {
          color: var(--muted);
        }

        .favorites-clear-search {
          position: absolute;
          top: 50%;
          right: 12px;
          display: grid;
          place-items: center;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: var(--muted);
          cursor: pointer;
        }

        .favorites-toolbar-actions {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .favorites-sort-wrap {
          position: relative;
        }

        .favorites-sort-button {
          height: 44px;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 0 13px;
          border: 1px solid var(--border);
          border-radius: 10px;
          background: var(--card);
          color: var(--text);
          font-family: inherit;
          font-size: 10px;
          font-weight: 800;
          cursor: pointer;
        }

        .favorites-sort-menu {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          z-index: 20;
          width: 190px;
          padding: 6px;
          border: 1px solid var(--border);
          border-radius: 11px;
          background: var(--card);
          box-shadow: 0 15px 40px rgba(0,0,0,.2);
        }

        .favorites-sort-option {
          width: 100%;
          padding: 11px;
          border: none;
          border-radius: 7px;
          background: transparent;
          color: var(--text);
          text-align: left;
          font-family: inherit;
          font-size: 10px;
          cursor: pointer;
        }

        .favorites-sort-option:hover,
        .favorites-sort-option.active {
          background: var(--accent-soft);
          color: var(--accent);
        }

        .favorites-view-switch {
          display: flex;
          gap: 4px;
          padding: 4px;
          border: 1px solid var(--border);
          border-radius: 10px;
          background: var(--card);
        }

        .favorites-view-button {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border: none;
          border-radius: 7px;
          background: transparent;
          color: var(--muted);
          cursor: pointer;
        }

        .favorites-view-button.active {
          background: var(--accent);
          color: #07170f;
        }

        .favorites-results-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 18px;
          color: var(--muted);
          font-size: 10px;
        }

        .favorites-results-line strong {
          color: var(--text);
          font-weight: 900;
        }

        .favorites-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .favorites-grid.list {
          grid-template-columns: 1fr;
          gap: 13px;
        }

        .favorites-grid.list > * {
          max-width: 100%;
        }

        .favorites-empty {
          min-height: 390px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 35px 20px;
          border: 1px dashed var(--border);
          border-radius: 20px;
          background: var(--card);
          text-align: center;
        }

        .favorites-empty-icon {
          width: 85px;
          height: 85px;
          display: grid;
          place-items: center;
          margin-bottom: 23px;
          border: 1px solid var(--border);
          border-radius: 27px;
          background: var(--accent-soft);
          color: var(--accent);
        }

        .favorites-empty h2 {
          margin: 0 0 11px;
          font-size: 23px;
          font-weight: 950;
          letter-spacing: -.7px;
        }

        .favorites-empty p {
          max-width: 430px;
          margin: 0;
          color: var(--muted);
          font-size: 11px;
          line-height: 1.9;
        }

        .favorites-explore-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 23px;
          padding: 14px 20px;
          border-radius: 10px;
          background: var(--accent);
          color: #07170f;
          font-size: 10px;
          font-weight: 950;
          text-decoration: none;
          transition: .2s;
        }

        .favorites-explore-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px var(--glow);
        }

        .favorites-tip {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 28px;
          padding: 14px 17px;
          border: 1px solid var(--border);
          border-radius: 11px;
          background: var(--card);
          color: var(--muted);
          font-size: 10px;
        }

        .favorites-tip svg {
          color: var(--accent);
          flex: 0 0 auto;
        }

        .favorites-no-results {
          padding: 65px 20px;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--card);
          text-align: center;
        }

        .favorites-no-results svg {
          margin-bottom: 14px;
          color: var(--muted);
        }

        .favorites-no-results h3 {
          margin: 0 0 8px;
          font-size: 17px;
        }

        .favorites-no-results p {
          margin: 0;
          color: var(--muted);
          font-size: 11px;
        }

        .favorites-no-results button {
          margin-top: 17px;
          padding: 10px 15px;
          border: 1px solid var(--accent);
          border-radius: 8px;
          background: transparent;
          color: var(--accent);
          font-family: inherit;
          font-size: 10px;
          font-weight: 900;
          cursor: pointer;
        }

        .favorites-confirm-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1300;
          display: grid;
          place-items: center;
          padding: 20px;
          background: rgba(0,0,0,.7);
          backdrop-filter: blur(8px);
        }

        .favorites-confirm {
          width: min(390px, 100%);
          padding: 27px;
          border: 1px solid var(--border);
          border-radius: 18px;
          background: var(--card);
          color: var(--text);
          text-align: center;
          box-shadow: 0 25px 80px rgba(0,0,0,.3);
        }

        .favorites-confirm-icon {
          width: 58px;
          height: 58px;
          display: grid;
          place-items: center;
          margin: 0 auto 16px;
          border-radius: 18px;
          background: rgba(220,90,110,.12);
          color: #e4778d;
        }

        .favorites-confirm h3 {
          margin: 0 0 9px;
          font-size: 19px;
          font-weight: 950;
        }

        .favorites-confirm p {
          margin: 0;
          color: var(--muted);
          font-size: 11px;
          line-height: 1.8;
        }

        .favorites-confirm-actions {
          display: flex;
          gap: 10px;
          margin-top: 22px;
        }

        .favorites-confirm-actions button {
          min-height: 42px;
          flex: 1;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--surface);
          color: var(--text);
          font-family: inherit;
          font-size: 10px;
          font-weight: 900;
          cursor: pointer;
        }

        .favorites-confirm-actions button.danger {
          border-color: #d9677b;
          background: #d9677b;
          color: white;
        }

        @media(max-width: 950px) {
          .favorites-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media(max-width: 620px) {
          .favorites-container {
            width: calc(100% - 28px);
          }

          .favorites-hero {
            padding: 55px 0 40px;
          }

          .favorites-title {
            font-size: 43px;
            letter-spacing: -2px;
          }

          .favorites-toolbar {
            align-items: stretch;
            flex-direction: column;
          }

          .favorites-search {
            width: 100%;
          }

          .favorites-toolbar-actions {
            justify-content: space-between;
          }

          .favorites-sort-button {
            flex: 1;
          }

          .favorites-sort-wrap {
            flex: 1;
          }

          .favorites-grid {
            grid-template-columns: 1fr;
          }

          .favorites-results-line {
            align-items: flex-start;
          }

          .favorites-confirm {
            padding: 22px;
          }
        }
      `}</style>

      {/* HERO */}

      <section className="favorites-hero">
        <div className="favorites-container">

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .5 }}
          >
            <div className="favorites-eyebrow">
              <Sparkles size={14} />
              {t.eyebrow}
            </div>

            <h1 className="favorites-title">
              {t.title.split(" ")[0]}{" "}
              <span>{t.title.split(" ").slice(1).join(" ")}</span>
            </h1>

            <p className="favorites-subtitle">
              {t.subtitle}
            </p>

            <div className="favorites-hero-bottom">
              <div className="favorites-count-icon">
                <Heart size={20} />
              </div>

              <div className="favorites-count-text">
                <strong>{favoriteClinics.length}</strong>
                <span>{t.saved}</span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* CONTENT */}

      <section className="favorites-content">
        <div className="favorites-container">

          {favoriteClinics.length > 0 ? (
            <>
              <div className="favorites-toolbar">

                <div className="favorites-search">
                  <Search size={17} />

                  <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder={t.search}
                  />

                  {search && (
                    <button
                      className="favorites-clear-search"
                      onClick={() => setSearch("")}
                      aria-label={t.clearSearch}
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>

                <div className="favorites-toolbar-actions">

                  <div className="favorites-sort-wrap">
                    <button
                      className="favorites-sort-button"
                      onClick={() => setShowSort((value) => !value)}
                    >
                      <SlidersHorizontal size={15} />
                      {t.sort}
                      <ChevronDown size={14} />
                    </button>

                    <AnimatePresence>
                      {showSort && (
                        <motion.div
                          className="favorites-sort-menu"
                          initial={{ opacity: 0, y: 7 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 7 }}
                        >
                          {sortOptions.map((option) => (
                            <button
                              key={option.value}
                              className={`favorites-sort-option ${sortBy === option.value ? "active" : ""}`}
                              onClick={() => {
                                setSortBy(option.value);
                                setShowSort(false);
                              }}
                            >
                              {option.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="favorites-view-switch">
                    <button
                      className={`favorites-view-button ${viewMode === "grid" ? "active" : ""}`}
                      onClick={() => setViewMode("grid")}
                      aria-label="Grid view"
                    >
                      <LayoutGrid size={16} />
                    </button>

                    <button
                      className={`favorites-view-button ${viewMode === "list" ? "active" : ""}`}
                      onClick={() => setViewMode("list")}
                      aria-label="List view"
                    >
                      <List size={17} />
                    </button>
                  </div>

                </div>

              </div>

              <div className="favorites-results-line">
                <span>
                  <strong>{filteredClinics.length}</strong> {t.results}
                </span>

                <span>{t.all}</span>
              </div>

              {filteredClinics.length > 0 ? (
                <motion.div
                  layout
                  className={`favorites-grid ${viewMode === "list" ? "list" : ""}`}
                >
                  <AnimatePresence mode="popLayout">
                    {filteredClinics.map((clinic, index) => (
                      <motion.div
                        key={clinic.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: .95 }}
                        transition={{
                          duration: .25,
                          delay: Math.min(index * .04, .2)
                        }}
                        style={{ position: "relative", minWidth: 0 }}
                      >
                        <ClinicCard clinic={clinic} />

                        <button
                          onClick={() => handleRemove(clinic)}
                          title={t.remove}
                          aria-label={t.remove}
                          style={{
                            position: "absolute",
                            top: 12,
                            right: 12,
                            zIndex: 5,
                            width: 35,
                            height: 35,
                            display: "grid",
                            placeItems: "center",
                            border: "1px solid rgba(255,255,255,.2)",
                            borderRadius: 10,
                            background: "rgba(10,20,16,.82)",
                            color: "#f08a9d",
                            cursor: "pointer",
                            backdropFilter: "blur(8px)"
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <div className="favorites-no-results">
                  <Search size={30} />
                  <h3>{t.noResults}</h3>
                  <p>{t.noResultsText}</p>

                  <button onClick={() => setSearch("")}>
                    {t.clearSearch}
                  </button>
                </div>
              )}

              <div className="favorites-tip">
                <Heart size={16} />
                {t.tip}
              </div>
            </>
          ) : (
            <motion.div
              className="favorites-empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .45 }}
            >
              <div className="favorites-empty-icon">
                <HeartOff size={36} />
              </div>

              <div className="favorites-eyebrow" style={{ marginBottom: 13 }}>
                <Sparkles size={13} />
                {t.savedLabel}
              </div>

              <h2>{t.emptyTitle}</h2>

              <p>{t.emptyText}</p>

              <Link
                to="/clinics"
                className="favorites-explore-button"
              >
                <Stethoscope size={16} />
                {t.explore}
                <ArrowRight size={15} />
              </Link>
            </motion.div>
          )}

        </div>
      </section>

      {/* REMOVE CONFIRMATION */}

      <AnimatePresence>
        {confirmClinic && (
          <motion.div
            className="favorites-confirm-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setConfirmClinic(null);
              }
            }}
          >
            <motion.div
              className="favorites-confirm"
              initial={{ opacity: 0, y: 20, scale: .96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: .96 }}
            >
              <div className="favorites-confirm-icon">
                <Trash2 size={25} />
              </div>

              <h3>{t.confirm}</h3>

              <p>
                <strong>{confirmClinic.name}</strong>
                <br />
                {t.confirmText}
              </p>

              <div className="favorites-confirm-actions">
                <button onClick={() => setConfirmClinic(null)}>
                  {t.cancel}
                </button>

                <button
                  className="danger"
                  onClick={confirmRemove}
                >
                  {t.yesRemove}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
