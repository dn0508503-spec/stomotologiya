
import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  ChevronDown,
  MapPin,
  Star,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Stethoscope,
  ArrowUpDown,
  Check
} from "lucide-react";

import { useApp } from "../context/AppContext";
import ClinicCard from "../components/ClinicCard";
import SearchBar from "../components/SearchBar";

export default function Clinics() {
  const {
    clinics = [],
    language = "en"
  } = useApp();

  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("all");
  const [minRating, setMinRating] = useState("all");
  const [sortBy, setSortBy] = useState("recommended");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(9);

  const translations = {
    en: {
      eyebrow: "FIND YOUR PERFECT DENTIST",
      title: "Explore dental clinics",
      subtitle: "Discover trusted dental clinics, compare services and find the right care for your smile.",
      searchPlaceholder: "Search clinics, services or locations...",
      search: "Search",
      filters: "Filters",
      allDistricts: "All districts",
      district: "District",
      rating: "Minimum rating",
      anyRating: "Any rating",
      fourStars: "4.0+ stars",
      fourFiveStars: "4.5+ stars",
      fiveStars: "5.0 stars",
      verified: "Verified clinics only",
      sort: "Sort by",
      recommended: "Recommended",
      highestRating: "Highest rating",
      lowestPrice: "Lowest price",
      nameAZ: "Name: A–Z",
      results: "clinics found",
      allClinics: "All clinics",
      reset: "Reset filters",
      noResults: "No clinics found",
      noResultsText: "Try changing your search or removing some filters.",
      clear: "Clear all filters",
      showMore: "Show more clinics",
      showing: "Showing",
      of: "of",
      grid: "Grid view",
      list: "List view",
      verifiedLabel: "Verified",
      popular: "Popular",
      location: "Tashkent, Uzbekistan",
      browse: "BROWSE OUR DIRECTORY",
      filterResults: "Filter results",
      apply: "Apply filters",
      close: "Close",
      selected: "Selected filters",
      directory: "CLINIC DIRECTORY"
    },
    ru: {
      eyebrow: "НАЙДИТЕ СВОЕГО СТОМАТОЛОГА",
      title: "Каталог стоматологий",
      subtitle: "Изучайте проверенные стоматологии, сравнивайте услуги и выбирайте лучшую заботу о своей улыбке.",
      searchPlaceholder: "Поиск клиник, услуг или адресов...",
      search: "Поиск",
      filters: "Фильтры",
      allDistricts: "Все районы",
      district: "Район",
      rating: "Минимальный рейтинг",
      anyRating: "Любой рейтинг",
      fourStars: "От 4.0 звёзд",
      fourFiveStars: "От 4.5 звёзд",
      fiveStars: "5.0 звёзд",
      verified: "Только проверенные",
      sort: "Сортировка",
      recommended: "Рекомендуемые",
      highestRating: "Высокий рейтинг",
      lowestPrice: "Сначала недорогие",
      nameAZ: "По названию: А–Я",
      results: "клиник найдено",
      allClinics: "Все клиники",
      reset: "Сбросить фильтры",
      noResults: "Клиники не найдены",
      noResultsText: "Попробуйте изменить поисковый запрос или убрать фильтры.",
      clear: "Сбросить все фильтры",
      showMore: "Показать ещё клиники",
      showing: "Показано",
      of: "из",
      grid: "Сетка",
      list: "Список",
      verifiedLabel: "Проверена",
      popular: "Популярная",
      location: "Ташкент, Узбекистан",
      browse: "КАТАЛОГ СТОМАТОЛОГИЙ",
      filterResults: "Фильтры поиска",
      apply: "Применить фильтры",
      close: "Закрыть",
      selected: "Выбранные фильтры",
      directory: "КАТАЛОГ КЛИНИК"
    },
    uz: {
      eyebrow: "O'ZINGIZGA MOS STOMATOLOGNI TOPING",
      title: "Stomatologiyalar katalogi",
      subtitle: "Ishonchli stomatologiyalarni toping, xizmatlarni solishtiring va tabassumingiz uchun eng yaxshi klinikani tanlang.",
      searchPlaceholder: "Klinika, xizmat yoki manzilni qidiring...",
      search: "Qidirish",
      filters: "Filtrlar",
      allDistricts: "Barcha tumanlar",
      district: "Tuman",
      rating: "Minimal reyting",
      anyRating: "Har qanday reyting",
      fourStars: "4.0+ yulduz",
      fourFiveStars: "4.5+ yulduz",
      fiveStars: "5.0 yulduz",
      verified: "Faqat tekshirilgan klinikalar",
      sort: "Saralash",
      recommended: "Tavsiya etilgan",
      highestRating: "Yuqori reyting",
      lowestPrice: "Avval arzonlari",
      nameAZ: "Nomi: A–Z",
      results: "ta klinika topildi",
      allClinics: "Barcha klinikalar",
      reset: "Filtrlarni tozalash",
      noResults: "Klinikalar topilmadi",
      noResultsText: "Qidiruv so'zini o'zgartiring yoki filtrlarni olib tashlang.",
      clear: "Barcha filtrlarni tozalash",
      showMore: "Yana klinikalarni ko'rsatish",
      showing: "Ko'rsatilmoqda",
      of: "dan",
      grid: "Kataklar",
      list: "Ro'yxat",
      verifiedLabel: "Tekshirilgan",
      popular: "Mashhur",
      location: "Toshkent, O'zbekiston",
      browse: "STOMATOLOGIYALAR KATALOGI",
      filterResults: "Qidiruv filtrlari",
      apply: "Filtrlarni qo'llash",
      close: "Yopish",
      selected: "Tanlangan filtrlar",
      directory: "KLINIKALAR KATALOGI"
    }
  };

  const t = translations[language] || translations.en;

  const districts = useMemo(() => {
    const values = clinics
      .map((clinic) => clinic.district)
      .filter(Boolean);

    return [...new Set(values)].sort();
  }, [clinics]);

  const filteredClinics = useMemo(() => {
    let result = [...clinics];

    const query = search.trim().toLowerCase();

    if (query) {
      result = result.filter((clinic) => {
        const services = (clinic.services || [])
          .map((service) =>
            typeof service === "string"
              ? service
              : service?.name || service?.title || ""
          )
          .join(" ");

        const searchable = [
          clinic.name,
          clinic.address,
          clinic.district,
          clinic.category,
          clinic.description,
          services
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchable.includes(query);
      });
    }

    if (district !== "all") {
      result = result.filter(
        (clinic) => clinic.district === district
      );
    }

    if (minRating !== "all") {
      result = result.filter(
        (clinic) => Number(clinic.rating || 0) >= Number(minRating)
      );
    }

    if (verifiedOnly) {
      result = result.filter((clinic) => clinic.verified === true);
    }

    if (sortBy === "rating") {
      result.sort(
        (a, b) => Number(b.rating || 0) - Number(a.rating || 0)
      );
    }

    if (sortBy === "price") {
      result.sort((a, b) => {
        const priceA = Number(
          a.priceFrom ?? a.prices?.[0]?.price ?? Infinity
        );

        const priceB = Number(
          b.priceFrom ?? b.prices?.[0]?.price ?? Infinity
        );

        return priceA - priceB;
      });
    }

    if (sortBy === "name") {
      result.sort((a, b) =>
        String(a.name || "").localeCompare(String(b.name || ""))
      );
    }

    if (sortBy === "recommended") {
      result.sort((a, b) => {
        const scoreA =
          Number(a.rating || 0) +
          (a.verified ? 0.5 : 0) +
          (a.popular ? 0.2 : 0);

        const scoreB =
          Number(b.rating || 0) +
          (b.verified ? 0.5 : 0) +
          (b.popular ? 0.2 : 0);

        return scoreB - scoreA;
      });
    }

    return result;
  }, [
    clinics,
    search,
    district,
    minRating,
    verifiedOnly,
    sortBy
  ]);

  const displayedClinics = filteredClinics.slice(0, visibleCount);

  const activeFiltersCount =
    (district !== "all" ? 1 : 0) +
    (minRating !== "all" ? 1 : 0) +
    (verifiedOnly ? 1 : 0);

  const resetFilters = () => {
    setSearch("");
    setDistrict("all");
    setMinRating("all");
    setVerifiedOnly(false);
    setSortBy("recommended");
    setVisibleCount(9);
  };

  const handleSearch = (value) => {
    setSearch(value);
    setVisibleCount(9);
  };

  const sortOptions = [
    { value: "recommended", label: t.recommended },
    { value: "rating", label: t.highestRating },
    { value: "price", label: t.lowestPrice },
    { value: "name", label: t.nameAZ }
  ];

  return (
    <main className="dentora-clinics-page">

      <style>{`
        .dentora-clinics-page {
          min-height: 100vh;
          padding-bottom: 100px;
          background: var(--bg);
          color: var(--text);
          overflow: hidden;
        }

        .clinics-container {
          width: min(1200px, calc(100% - 42px));
          margin: auto;
        }

        .clinics-hero {
          position: relative;
          padding: 76px 0 62px;
          overflow: hidden;
          border-bottom: 1px solid var(--border);
          background:
            radial-gradient(ellipse at 80% 20%, var(--accent-soft), transparent 45%),
            var(--bg);
        }

        .clinics-hero-decoration {
          position: absolute;
          top: -150px;
          right: 7%;
          width: 430px;
          height: 430px;
          border: 1px solid var(--border);
          border-radius: 50%;
          pointer-events: none;
        }

        .clinics-hero-decoration::before,
        .clinics-hero-decoration::after {
          position: absolute;
          inset: 45px;
          border: 1px solid var(--border);
          border-radius: 50%;
          content: "";
        }

        .clinics-hero-decoration::after {
          inset: 100px;
        }

        .clinics-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: var(--accent);
          font-size: 10px;
          font-weight: 950;
          letter-spacing: 2px;
        }

        .clinics-hero h1 {
          position: relative;
          z-index: 1;
          max-width: 750px;
          margin: 19px 0 14px;
          font-size: clamp(38px, 6vw, 66px);
          font-weight: 950;
          line-height: 1.05;
          letter-spacing: -3px;
        }

        .clinics-hero h1 span {
          color: var(--accent);
        }

        .clinics-hero p {
          max-width: 550px;
          margin: 0;
          color: var(--muted);
          font-size: 13px;
          line-height: 1.9;
        }

        .clinics-location-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 25px;
          padding: 10px 13px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--card);
          color: var(--muted);
          font-size: 10px;
        }

        .clinics-location-label svg {
          color: var(--accent);
        }

        .clinics-search-area {
          position: relative;
          z-index: 5;
          margin-top: -24px;
        }

        .clinics-search-card {
          padding: 19px;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--card);
          box-shadow: var(--shadow);
        }

        .clinics-search-label {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          color: var(--muted);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1px;
        }

        .clinics-search-card .search-bar,
        .clinics-search-card > div {
          max-width: 100%;
        }

        .clinics-main {
          padding-top: 43px;
        }

        .clinics-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 23px;
        }

        .clinics-results h2 {
          margin: 0;
          font-size: 21px;
          font-weight: 950;
          letter-spacing: -.7px;
        }

        .clinics-results p {
          margin: 6px 0 0;
          color: var(--muted);
          font-size: 10px;
        }

        .clinics-results strong {
          color: var(--accent);
        }

        .clinics-toolbar-actions {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .clinics-sort-select {
          height: 42px;
          max-width: 190px;
          padding: 0 12px;
          border: 1px solid var(--border);
          border-radius: 9px;
          outline: none;
          background: var(--card);
          color: var(--text);
          font-family: inherit;
          font-size: 10px;
          cursor: pointer;
        }

        .clinics-filter-button {
          position: relative;
          height: 42px;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 0 14px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--card);
          color: var(--text);
          font-family: inherit;
          font-size: 10px;
          font-weight: 850;
          cursor: pointer;
          transition: .2s;
        }

        .clinics-filter-button:hover {
          border-color: var(--accent);
          color: var(--accent);
        }

        .clinics-filter-count {
          min-width: 18px;
          height: 18px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: var(--accent);
          color: #07170f;
          font-size: 9px;
          font-weight: 950;
        }

        .clinics-view-switch {
          display: flex;
          gap: 4px;
          padding: 4px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--card);
        }

        .clinics-view-switch button {
          width: 32px;
          height: 32px;
          display: grid;
          place-items: center;
          border: none;
          border-radius: 6px;
          background: transparent;
          color: var(--muted);
          cursor: pointer;
        }

        .clinics-view-switch button.active {
          background: var(--accent);
          color: #07170f;
        }

        .clinics-layout {
          display: grid;
          grid-template-columns: 245px minmax(0, 1fr);
          align-items: start;
          gap: 24px;
        }

        .clinics-sidebar {
          position: sticky;
          top: 100px;
          padding: 20px;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--card);
        }

        .clinics-sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 17px;
          border-bottom: 1px solid var(--border);
        }

        .clinics-sidebar-header h3 {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0;
          font-size: 13px;
          font-weight: 950;
        }

        .clinics-sidebar-header h3 svg {
          color: var(--accent);
        }

        .clinics-reset-button {
          padding: 0;
          border: none;
          background: transparent;
          color: var(--accent);
          font-size: 9px;
          font-weight: 900;
          cursor: pointer;
        }

        .clinics-filter-group {
          padding: 19px 0;
          border-bottom: 1px solid var(--border);
        }

        .clinics-filter-group:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .clinics-filter-group h4 {
          margin: 0 0 13px;
          font-size: 10px;
          font-weight: 950;
        }

        .clinics-filter-select {
          width: 100%;
          height: 40px;
          padding: 0 10px;
          border: 1px solid var(--border);
          border-radius: 8px;
          outline: none;
          background: var(--surface);
          color: var(--text);
          font-family: inherit;
          font-size: 10px;
        }

        .clinics-rating-option {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 11px;
          color: var(--muted);
          font-size: 10px;
          cursor: pointer;
        }

        .clinics-rating-option input {
          accent-color: var(--accent);
        }

        .clinics-rating-option svg {
          color: #e5b65d;
        }

        .clinics-verified-option {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: var(--text);
          font-size: 10px;
          line-height: 1.5;
          cursor: pointer;
        }

        .clinics-verified-option input {
          width: 15px;
          height: 15px;
          margin: 0;
          accent-color: var(--accent);
        }

        .clinics-verified-option svg {
          color: var(--accent);
        }

        .clinics-active-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-bottom: 18px;
        }

        .clinics-filter-chip {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 7px 10px;
          border: 1px solid var(--border);
          border-radius: 20px;
          background: var(--accent-soft);
          color: var(--accent);
          font-size: 9px;
          font-weight: 850;
        }

        .clinics-filter-chip button {
          display: grid;
          place-items: center;
          padding: 0;
          border: none;
          background: transparent;
          color: inherit;
          cursor: pointer;
        }

        .clinics-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .clinics-grid.list {
          grid-template-columns: 1fr;
        }

        .clinics-empty {
          min-height: 330px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 30px;
          border: 1px dashed var(--border);
          border-radius: 15px;
          background: var(--card);
          text-align: center;
        }

        .clinics-empty-icon {
          width: 65px;
          height: 65px;
          display: grid;
          place-items: center;
          margin-bottom: 18px;
          border-radius: 20px;
          background: var(--accent-soft);
          color: var(--accent);
        }

        .clinics-empty h3 {
          margin: 0 0 9px;
          font-size: 19px;
          font-weight: 950;
        }

        .clinics-empty p {
          max-width: 350px;
          margin: 0;
          color: var(--muted);
          font-size: 11px;
          line-height: 1.8;
        }

        .clinics-empty button {
          margin-top: 19px;
          padding: 11px 16px;
          border: 1px solid var(--accent);
          border-radius: 8px;
          background: var(--accent);
          color: #07170f;
          font-size: 10px;
          font-weight: 950;
          cursor: pointer;
        }

        .clinics-show-more {
          display: flex;
          justify-content: center;
          margin-top: 32px;
        }

        .clinics-show-more button {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 14px 22px;
          border: 1px solid var(--border);
          border-radius: 10px;
          background: var(--card);
          color: var(--text);
          font-size: 10px;
          font-weight: 950;
          cursor: pointer;
          transition: .2s;
        }

        .clinics-show-more button:hover {
          border-color: var(--accent);
          color: var(--accent);
          transform: translateY(-2px);
        }

        .clinics-progress {
          width: min(250px, 100%);
          height: 4px;
          margin: 15px auto 0;
          overflow: hidden;
          border-radius: 10px;
          background: var(--border);
        }

        .clinics-progress span {
          display: block;
          height: 100%;
          border-radius: inherit;
          background: var(--accent);
          transition: width .3s;
        }

        .clinics-mobile-filter-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1200;
          display: flex;
          justify-content: flex-end;
          background: rgba(0,0,0,.65);
          backdrop-filter: blur(5px);
        }

        .clinics-mobile-filter {
          width: min(360px, 90%);
          height: 100%;
          overflow-y: auto;
          padding: 23px;
          background: var(--bg);
          color: var(--text);
        }

        .clinics-mobile-filter .clinics-sidebar {
          position: static;
          margin-top: 20px;
        }

        .clinics-mobile-filter-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .clinics-mobile-filter-header h3 {
          margin: 0;
          font-size: 18px;
          font-weight: 950;
        }

        .clinics-mobile-filter-header button {
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--card);
          color: var(--text);
          cursor: pointer;
        }

        .clinics-apply-button {
          width: 100%;
          height: 45px;
          margin-top: 18px;
          border: none;
          border-radius: 9px;
          background: var(--accent);
          color: #07170f;
          font-size: 10px;
          font-weight: 950;
          cursor: pointer;
        }

        @media(max-width: 950px) {
          .clinics-layout {
            grid-template-columns: 210px minmax(0, 1fr);
            gap: 15px;
          }

          .clinics-grid {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width: 700px) {
          .clinics-container {
            width: calc(100% - 28px);
          }

          .clinics-hero {
            padding: 55px 0 50px;
          }

          .clinics-hero h1 {
            font-size: 43px;
            letter-spacing: -2px;
          }

          .clinics-layout {
            display: block;
          }

          .clinics-sidebar.desktop {
            display: none;
          }

          .clinics-toolbar {
            align-items: flex-start;
            flex-direction: column;
          }

          .clinics-toolbar-actions {
            width: 100%;
          }

          .clinics-sort-select {
            flex: 1;
            max-width: none;
          }

          .clinics-results h2 {
            font-size: 19px;
          }

          .clinics-search-card {
            padding: 14px;
          }
        }

        @media(min-width: 701px) {
          .clinics-mobile-filter-backdrop {
            display: none;
          }
        }
      `}</style>

      {/* HERO */}

      <section className="clinics-hero">
        <div className="clinics-hero-decoration" />

        <div className="clinics-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .5 }}
          >
            <div className="clinics-eyebrow">
              <Sparkles size={14} />
              {t.eyebrow}
            </div>

            <h1>
              {language === "ru" ? (
                <>Каталог <span>стоматологий</span></>
              ) : language === "uz" ? (
                <>Stomatologiyalar <span>katalogi</span></>
              ) : (
                <>Explore <span>dental clinics</span></>
              )}
            </h1>

            <p>{t.subtitle}</p>

            <div className="clinics-location-label">
              <MapPin size={14} />
              {t.location}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SEARCH */}

      <section className="clinics-search-area">
        <div className="clinics-container">
          <div className="clinics-search-card">
            <div className="clinics-search-label">
              <Search size={14} />
              {t.browse}
            </div>

            <SearchBar
              value={search}
              onChange={handleSearch}
              clinics={clinics}
              onSearch={handleSearch}
              placeholder={t.searchPlaceholder}
            />
          </div>
        </div>
      </section>

      {/* CATALOG */}

      <section className="clinics-main">
        <div className="clinics-container">

          <div className="clinics-toolbar">
            <div className="clinics-results">
              <h2>{t.allClinics}</h2>
              <p>
                <strong>{filteredClinics.length}</strong> {t.results}
              </p>
            </div>

            <div className="clinics-toolbar-actions">

              <button
                className="clinics-filter-button"
                onClick={() => setFiltersOpen(true)}
              >
                <SlidersHorizontal size={15} />
                {t.filters}

                {activeFiltersCount > 0 && (
                  <span className="clinics-filter-count">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              <select
                className="clinics-sort-select"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label={t.sort}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <div className="clinics-view-switch">
                <button
                  className={viewMode === "grid" ? "active" : ""}
                  onClick={() => setViewMode("grid")}
                  title={t.grid}
                >
                  <LayoutGrid size={16} />
                </button>

                <button
                  className={viewMode === "list" ? "active" : ""}
                  onClick={() => setViewMode("list")}
                  title={t.list}
                >
                  <List size={17} />
                </button>
              </div>

            </div>
          </div>

          <div className="clinics-layout">

            {/* DESKTOP FILTERS */}

            <aside className="clinics-sidebar desktop">
              <div className="clinics-sidebar-header">
                <h3>
                  <SlidersHorizontal size={15} />
                  {t.filters}
                </h3>

                <button
                  className="clinics-reset-button"
                  onClick={resetFilters}
                >
                  {t.reset}
                </button>
              </div>

              <div className="clinics-filter-group">
                <h4>{t.district}</h4>

                <select
                  className="clinics-filter-select"
                  value={district}
                  onChange={(event) => {
                    setDistrict(event.target.value);
                    setVisibleCount(9);
                  }}
                >
                  <option value="all">{t.allDistricts}</option>

                  {districts.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="clinics-filter-group">
                <h4>{t.rating}</h4>

                {[
                  { value: "all", label: t.anyRating },
                  { value: "4", label: t.fourStars },
                  { value: "4.5", label: t.fourFiveStars },
                  { value: "5", label: t.fiveStars }
                ].map((option) => (
                  <label
                    key={option.value}
                    className="clinics-rating-option"
                  >
                    <input
                      type="radio"
                      name="clinic-rating"
                      value={option.value}
                      checked={minRating === option.value}
                      onChange={() => setMinRating(option.value)}
                    />

                    <Star size={13} fill="currentColor" />
                    {option.label}
                  </label>
                ))}
              </div>

              <div className="clinics-filter-group">
                <label className="clinics-verified-option">
                  <input
                    type="checkbox"
                    checked={verifiedOnly}
                    onChange={(event) =>
                      setVerifiedOnly(event.target.checked)
                    }
                  />

                  <ShieldCheck size={17} />
                  {t.verified}
                </label>
              </div>
            </aside>

            {/* RESULTS */}

            <div className="clinics-results-content">

              {activeFiltersCount > 0 && (
                <div className="clinics-active-filters">
                  {district !== "all" && (
                    <span className="clinics-filter-chip">
                      {district}
                      <button onClick={() => setDistrict("all")}>
                        <X size={11} />
                      </button>
                    </span>
                  )}

                  {minRating !== "all" && (
                    <span className="clinics-filter-chip">
                      {minRating}+ ★
                      <button onClick={() => setMinRating("all")}>
                        <X size={11} />
                      </button>
                    </span>
                  )}

                  {verifiedOnly && (
                    <span className="clinics-filter-chip">
                      {t.verified}
                      <button onClick={() => setVerifiedOnly(false)}>
                        <X size={11} />
                      </button>
                    </span>
                  )}

                  <button
                    className="clinics-reset-button"
                    onClick={resetFilters}
                  >
                    {t.clear}
                  </button>
                </div>
              )}

              {filteredClinics.length > 0 ? (
                <>
                  <motion.div
                    layout
                    className={`clinics-grid ${viewMode === "list" ? "list" : ""}`}
                  >
                    <AnimatePresence mode="popLayout">
                      {displayedClinics.map((clinic, index) => (
                        <motion.div
                          key={clinic.id}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: .96 }}
                          transition={{
                            duration: .25,
                            delay: Math.min(index * .035, .2)
                          }}
                        >
                          <ClinicCard clinic={clinic} />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>

                  {displayedClinics.length < filteredClinics.length && (
                    <div className="clinics-show-more">
                      <div>
                        <button
                          onClick={() =>
                            setVisibleCount((count) => count + 6)
                          }
                        >
                          {t.showMore}
                          <ChevronDown size={15} />
                        </button>

                        <div className="clinics-progress">
                          <span
                            style={{
                              width: `${(displayedClinics.length / filteredClinics.length) * 100}%`
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <motion.div
                  className="clinics-empty"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="clinics-empty-icon">
                    <Stethoscope size={29} />
                  </div>

                  <h3>{t.noResults}</h3>
                  <p>{t.noResultsText}</p>

                  <button onClick={resetFilters}>
                    <RotateCcw
                      size={13}
                      style={{ verticalAlign: "middle", marginRight: 7 }}
                    />
                    {t.clear}
                  </button>
                </motion.div>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* MOBILE FILTER DRAWER */}

      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            className="clinics-mobile-filter-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setFiltersOpen(false);
              }
            }}
          >
            <motion.div
              className="clinics-mobile-filter"
              initial={{ x: 350 }}
              animate={{ x: 0 }}
              exit={{ x: 350 }}
              transition={{ duration: .25 }}
            >
              <div className="clinics-mobile-filter-header">
                <h3>{t.filterResults}</h3>

                <button onClick={() => setFiltersOpen(false)}>
                  <X size={17} />
                </button>
              </div>

              <aside className="clinics-sidebar">
                <div className="clinics-sidebar-header">
                  <h3>
                    <SlidersHorizontal size={15} />
                    {t.filters}
                  </h3>

                  <button
                    className="clinics-reset-button"
                    onClick={resetFilters}
                  >
                    {t.reset}
                  </button>
                </div>

                <div className="clinics-filter-group">
                  <h4>{t.district}</h4>

                  <select
                    className="clinics-filter-select"
                    value={district}
                    onChange={(event) => setDistrict(event.target.value)}
                  >
                    <option value="all">{t.allDistricts}</option>

                    {districts.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="clinics-filter-group">
                  <h4>{t.rating}</h4>

                  {[
                    { value: "all", label: t.anyRating },
                    { value: "4", label: t.fourStars },
                    { value: "4.5", label: t.fourFiveStars },
                    { value: "5", label: t.fiveStars }
                  ].map((option) => (
                    <label
                      key={option.value}
                      className="clinics-rating-option"
                    >
                      <input
                        type="radio"
                        name="mobile-clinic-rating"
                        checked={minRating === option.value}
                        onChange={() => setMinRating(option.value)}
                      />

                      <Star size={13} fill="currentColor" />
                      {option.label}
                    </label>
                  ))}
                </div>

                <div className="clinics-filter-group">
                  <label className="clinics-verified-option">
                    <input
                      type="checkbox"
                      checked={verifiedOnly}
                      onChange={(event) =>
                        setVerifiedOnly(event.target.checked)
                      }
                    />

                    <ShieldCheck size={17} />
                    {t.verified}
                  </label>
                </div>
              </aside>

              <button
                className="clinics-apply-button"
                onClick={() => setFiltersOpen(false)}
              >
                <Check
                  size={14}
                  style={{ verticalAlign: "middle", marginRight: 7 }}
                />
                {t.apply}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
