
import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Star,
  MapPin,
  CalendarDays,
  Sparkles,
  Heart,
  Activity,
  Smile,
  Baby,
  Gem,
  Stethoscope,
  Microscope,
  Clock3,
  CheckCircle2,
  ChevronRight,
  Quote,
  ShieldPlus
} from "lucide-react";

import { useApp } from "../context/AppContext";
import ClinicCard from "../components/ClinicCard";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const { clinics = [], language = "en" } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const content = {
    en: {
      badge: "YOUR SMILE, OUR PRIORITY",
      title: "Find your perfect",
      titleAccent: "dental clinic.",
      subtitle: "Discover trusted dental clinics, compare treatments and find the right specialist for your smile.",
      searchPlaceholder: "Clinic, treatment or location...",
      searchButton: "Explore clinics",
      trusted: "Trusted dental care",
      verified: "Verified clinics",
      rating: "Patient satisfaction",
      explore: "EXPLORE DENTORA",
      servicesTitle: "Care for every smile.",
      servicesText: "Explore dental services and find the right specialist.",
      popularTitle: "Explore by treatment",
      popularText: "Find exactly the care you need.",
      allServices: "View all clinics",
      featured: "CURATED FOR YOU",
      featuredTitle: "Popular dental clinics",
      featuredText: "Discover highly rated dental destinations in Tashkent.",
      viewAll: "View all clinics",
      whyBadge: "THE DENTORA DIFFERENCE",
      whyTitle: "Better care starts with",
      whyAccent: "the right choice.",
      whyText: "We make finding quality dental care easier, clearer and more convenient.",
      reason1: "Verified information",
      reason1Text: "Explore clinic profiles with detailed information and services.",
      reason2: "Compare your options",
      reason2Text: "Compare prices, services and ratings in one place.",
      reason3: "Patient-focused",
      reason3Text: "Find clinics that match your needs and preferences.",
      reason4: "Simple discovery",
      reason4Text: "Search, explore and save your favorite clinics.",
      ctaBadge: "YOUR JOURNEY TO A BETTER SMILE",
      ctaTitle: "Your next smile starts here.",
      ctaText: "Explore dental clinics and discover the care that feels right for you.",
      ctaButton: "Find a clinic",
      testimonials: "PATIENT STORIES",
      testimonialsTitle: "Confidence looks good on you.",
      testimonialText: "Discover care that puts your comfort and smile first.",
      statClinics: "Dental clinics",
      statServices: "Dental services",
      statDistricts: "Tashkent districts",
      statSupport: "Patient-focused",
      services: [
        "General dentistry",
        "Orthodontics",
        "Implants",
        "Cosmetic dentistry",
        "Pediatric dentistry",
        "Dental hygiene"
      ],
      categories: [
        "General Dentistry",
        "Orthodontics",
        "Implantology",
        "Aesthetic Dentistry",
        "Pediatric Dentistry",
        "Dental Care"
      ]
    },
    ru: {
      badge: "ВАША УЛЫБКА — НАШ ПРИОРИТЕТ",
      title: "Найдите свою",
      titleAccent: "идеальную клинику.",
      subtitle: "Открывайте проверенные стоматологии, сравнивайте услуги и находите подходящих специалистов.",
      searchPlaceholder: "Клиника, услуга или район...",
      searchButton: "Найти клинику",
      trusted: "Надёжная стоматология",
      verified: "Проверенные клиники",
      rating: "Довольные пациенты",
      explore: "ИССЛЕДУЙТЕ DENTORA",
      servicesTitle: "Забота о каждой улыбке.",
      servicesText: "Выберите стоматологическую услугу и найдите специалиста.",
      popularTitle: "Популярные направления",
      popularText: "Найдите именно ту помощь, которая вам нужна.",
      allServices: "Все клиники",
      featured: "ПОДБОРКА ДЛЯ ВАС",
      featuredTitle: "Популярные стоматологии",
      featuredText: "Откройте для себя стоматологические клиники Ташкента.",
      viewAll: "Смотреть все",
      whyBadge: "ПРЕИМУЩЕСТВА DENTORA",
      whyTitle: "Правильный выбор начинается",
      whyAccent: "с нами.",
      whyText: "Мы делаем поиск качественной стоматологической помощи проще и удобнее.",
      reason1: "Проверенная информация",
      reason1Text: "Изучайте профили клиник и доступные услуги.",
      reason2: "Сравнение клиник",
      reason2Text: "Сравнивайте цены, услуги и рейтинги.",
      reason3: "Забота о пациентах",
      reason3Text: "Выбирайте клиники под свои потребности.",
      reason4: "Удобный поиск",
      reason4Text: "Ищите, изучайте и сохраняйте клиники.",
      ctaBadge: "ПУТЬ К КРАСИВОЙ УЛЫБКЕ",
      ctaTitle: "Ваша новая улыбка начинается здесь.",
      ctaText: "Откройте стоматологии и найдите подходящий вариант.",
      ctaButton: "Найти клинику",
      testimonials: "ИСТОРИИ ПАЦИЕНТОВ",
      testimonialsTitle: "Уверенность начинается с улыбки.",
      testimonialText: "Выбирайте заботу, в центре которой ваш комфорт.",
      statClinics: "Стоматологий",
      statServices: "Услуг",
      statDistricts: "Районов Ташкента",
      statSupport: "Забота о пациентах",
      services: [
        "Терапевтическая стоматология",
        "Ортодонтия",
        "Имплантация",
        "Эстетическая стоматология",
        "Детская стоматология",
        "Гигиена зубов"
      ],
      categories: [
        "General Dentistry",
        "Orthodontics",
        "Implantology",
        "Aesthetic Dentistry",
        "Pediatric Dentistry",
        "Dental Care"
      ]
    },
    uz: {
      badge: "SIZNING TABASSUMINGIZ — BIZNING USTUVORLIGIMIZ",
      title: "O'zingizga mos",
      titleAccent: "klinikani toping.",
      subtitle: "Ishonchli stomatologiyalarni toping, xizmatlarni solishtiring va kerakli mutaxassisni tanlang.",
      searchPlaceholder: "Klinika, xizmat yoki manzil...",
      searchButton: "Klinikalarni topish",
      trusted: "Ishonchli stomatologiya",
      verified: "Tekshirilgan klinikalar",
      rating: "Bemorlar mamnunligi",
      explore: "DENTORA BILAN TANISHING",
      servicesTitle: "Har bir tabassum uchun g'amxo'rlik.",
      servicesText: "Xizmat turini tanlang va kerakli mutaxassisni toping.",
      popularTitle: "Mashhur xizmatlar",
      popularText: "Sizga kerakli stomatologik xizmatni toping.",
      allServices: "Barcha klinikalar",
      featured: "SIZ UCHUN TANLOV",
      featuredTitle: "Mashhur stomatologiyalar",
      featuredText: "Toshkentdagi mashhur stomatologiya klinikalarini kashf eting.",
      viewAll: "Barchasini ko'rish",
      whyBadge: "DENTORA AFZALLIKLARI",
      whyTitle: "To'g'ri tanlov",
      whyAccent: "bizdan boshlanadi.",
      whyText: "Sifatli stomatologik xizmatlarni topishni oson va qulay qilamiz.",
      reason1: "Tekshirilgan ma'lumot",
      reason1Text: "Klinikalar va ularning xizmatlari haqida ma'lumot oling.",
      reason2: "Solishtirish imkoniyati",
      reason2Text: "Narxlar, xizmatlar va reytinglarni solishtiring.",
      reason3: "Bemorlar uchun",
      reason3Text: "O'zingizga mos klinikani tanlang.",
      reason4: "Qulay qidiruv",
      reason4Text: "Klinikalarni qidiring va sevimlilarga qo'shing.",
      ctaBadge: "CHIROYLI TABASSUM SARI",
      ctaTitle: "Yangi tabassumingiz shu yerdan boshlanadi.",
      ctaText: "Klinikalarni kashf eting va o'zingizga mos xizmatni tanlang.",
      ctaButton: "Klinikani topish",
      testimonials: "BEMORLAR FIKRI",
      testimonialsTitle: "Ishonchli tabassum.",
      testimonialText: "Sizning qulayligingiz va sog'lom tabassumingiz muhim.",
      statClinics: "Stomatologiyalar",
      statServices: "Xizmatlar",
      statDistricts: "Toshkent tumanlari",
      statSupport: "Bemorlar uchun",
      services: [
        "Umumiy stomatologiya",
        "Ortodontiya",
        "Implantatsiya",
        "Estetik stomatologiya",
        "Bolalar stomatologiyasi",
        "Tish gigiyenasi"
      ],
      categories: [
        "General Dentistry",
        "Orthodontics",
        "Implantology",
        "Aesthetic Dentistry",
        "Pediatric Dentistry",
        "Dental Care"
      ]
    }
  };

  const c = content[language] || content.en;

  const serviceItems = [
    { icon: Stethoscope, color: "#55c995", key: 0 },
    { icon: Activity, color: "#8e9cf2", key: 1 },
    { icon: ShieldPlus, color: "#e4b46a", key: 2 },
    { icon: Gem, color: "#d58bd9", key: 3 },
    { icon: Baby, color: "#7cb9ed", key: 4 },
    { icon: Sparkles, color: "#e5ad72", key: 5 }
  ];

  const reasons = [
    { icon: ShieldCheck, title: c.reason1, text: c.reason1Text },
    { icon: Activity, title: c.reason2, text: c.reason2Text },
    { icon: Heart, title: c.reason3, text: c.reason3Text },
    { icon: Sparkles, title: c.reason4, text: c.reason4Text }
  ];

  const popularClinics = useMemo(() => {
    return [...clinics]
      .sort((a, b) => {
        if (Boolean(a.popular) !== Boolean(b.popular)) {
          return Number(b.popular) - Number(a.popular);
        }
        return (b.rating || 0) - (a.rating || 0);
      })
      .slice(0, 3);
  }, [clinics]);

  const handleSearch = (value = search) => {
    navigate(`/clinics${value.trim() ? `?search=${encodeURIComponent(value.trim())}` : ""}`);
  };

  const handleService = (category) => {
    navigate(`/clinics?category=${encodeURIComponent(category)}`);
  };

  const stats = [
    { value: `${clinics.length}+`, label: c.statClinics },
    { value: "30+", label: c.statServices },
    { value: "12", label: c.statDistricts },
    { value: "100%", label: c.statSupport }
  ];

  return (
    <main className="dentora-home">

      <style>{`
        .dentora-home {
          background: var(--bg);
          color: var(--text);
          overflow: hidden;
        }

        .home-container {
          width: min(1240px, calc(100% - 48px));
          margin: auto;
        }

        .home-hero {
          position: relative;
          min-height: 610px;
          display: flex;
          align-items: center;
          background:
            radial-gradient(ellipse at 78% 48%, rgba(37, 154, 103, .15), transparent 42%),
            var(--bg);
          overflow: hidden;
          padding: 85px 0 95px;
        }

        .home-hero::before {
          content: "";
          position: absolute;
          width: 550px;
          height: 550px;
          right: -150px;
          top: 20px;
          border: 1px solid rgba(80, 190, 135, .12);
          border-radius: 50%;
          box-shadow: 0 0 0 65px rgba(80,190,135,.025), 0 0 0 130px rgba(80,190,135,.02);
        }

        .home-hero-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 55px;
        }

        .home-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 13px;
          border: 1px solid var(--border);
          border-radius: 30px;
          color: var(--accent);
          background: var(--surface);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.5px;
        }

        .home-eyebrow-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 12px var(--accent);
        }

        .home-hero-title {
          max-width: 650px;
          margin: 25px 0 20px;
          font-size: clamp(42px, 5.5vw, 72px);
          line-height: 1.04;
          font-weight: 950;
          letter-spacing: -3.8px;
        }

        .home-hero-title span {
          display: block;
          color: var(--accent);
        }

        .home-hero-description {
          max-width: 490px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.9;
          margin-bottom: 30px;
        }

        .home-search-area {
          max-width: 590px;
          display: flex;
          gap: 10px;
          align-items: center;
        }

        .home-search-area > div {
          flex: 1;
          min-width: 0;
        }

        .home-search-button {
          min-height: 52px;
          padding: 0 19px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border: none;
          border-radius: 12px;
          background: var(--accent);
          color: #07170f;
          font-size: 11px;
          font-weight: 900;
          cursor: pointer;
          transition: .25s;
          white-space: nowrap;
        }

        .home-search-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px var(--glow);
        }

        .home-trust-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 22px;
          margin-top: 27px;
        }

        .home-trust-item {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--muted);
          font-size: 10px;
        }

        .home-trust-item svg {
          color: var(--accent);
        }

        .home-hero-visual {
          min-height: 420px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .home-hero-image {
          width: 100%;
          height: 410px;
          object-fit: cover;
          border-radius: 30px;
          filter: saturate(.78);
          box-shadow: 0 30px 80px rgba(0,0,0,.2);
        }

        .home-image-overlay {
          position: absolute;
          inset: 0;
          border-radius: 30px;
          background: linear-gradient(0deg, rgba(3,20,12,.6), transparent 55%);
        }

        .home-image-caption {
          position: absolute;
          left: 25px;
          bottom: 25px;
          color: white;
        }

        .home-image-caption small {
          font-size: 9px;
          letter-spacing: 1.5px;
          opacity: .75;
        }

        .home-image-caption h3 {
          margin: 7px 0 0;
          font-size: 23px;
          font-weight: 900;
        }

        .home-floating-card {
          position: absolute;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 17px;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--card);
          box-shadow: 0 15px 40px rgba(0,0,0,.17);
        }

        .home-floating-card.top {
          top: 24px;
          left: -35px;
        }

        .home-floating-card.bottom {
          right: -24px;
          bottom: 35px;
        }

        .home-floating-icon {
          width: 37px;
          height: 37px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 11px;
          background: var(--accent-soft);
          color: var(--accent);
        }

        .home-floating-card strong {
          display: block;
          font-size: 12px;
        }

        .home-floating-card small {
          display: block;
          color: var(--muted);
          font-size: 9px;
          margin-top: 4px;
        }

        .home-stats {
          position: relative;
          z-index: 2;
          margin-top: -35px;
        }

        .home-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border: 1px solid var(--border);
          border-radius: 19px;
          background: var(--card);
          box-shadow: 0 15px 45px rgba(0,0,0,.08);
          overflow: hidden;
        }

        .home-stat {
          padding: 25px 20px;
          text-align: center;
          border-right: 1px solid var(--border);
        }

        .home-stat:last-child {
          border-right: none;
        }

        .home-stat strong {
          display: block;
          color: var(--accent);
          font-size: 27px;
          font-weight: 950;
          letter-spacing: -1px;
        }

        .home-stat span {
          display: block;
          margin-top: 6px;
          color: var(--muted);
          font-size: 10px;
        }

        .home-section {
          padding: 105px 0;
        }

        .home-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 25px;
          margin-bottom: 38px;
        }

        .home-section-kicker {
          color: var(--accent);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 1.8px;
          margin-bottom: 13px;
        }

        .home-section-title {
          margin: 0;
          font-size: clamp(29px, 4vw, 43px);
          font-weight: 950;
          letter-spacing: -1.8px;
          line-height: 1.15;
        }

        .home-section-description {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.8;
          margin-top: 12px;
        }

        .home-text-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--accent);
          font-size: 11px;
          font-weight: 900;
          text-decoration: none;
          white-space: nowrap;
          transition: .2s;
        }

        .home-text-link:hover {
          gap: 13px;
        }

        .home-services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
        }

        .home-service-card {
          position: relative;
          min-height: 150px;
          padding: 23px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
          border: 1px solid var(--border);
          border-radius: 17px;
          background: var(--card);
          color: var(--text);
          text-align: left;
          cursor: pointer;
          transition: .3s;
        }

        .home-service-card:hover {
          transform: translateY(-6px);
          border-color: var(--accent);
          box-shadow: 0 15px 35px rgba(0,0,0,.08);
        }

        .home-service-icon {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          background: var(--accent-soft);
        }

        .home-service-card strong {
          font-size: 13px;
          font-weight: 850;
        }

        .home-service-arrow {
          position: absolute;
          top: 25px;
          right: 23px;
          color: var(--muted);
          transition: .2s;
        }

        .home-service-card:hover .home-service-arrow {
          color: var(--accent);
          transform: translate(3px, -3px);
        }

        .home-featured {
          background: var(--surface);
        }

        .home-clinics-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .home-empty {
          padding: 45px;
          border: 1px dashed var(--border);
          border-radius: 17px;
          color: var(--muted);
          text-align: center;
          grid-column: 1 / -1;
        }

        .home-reasons-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 17px;
        }

        .home-reason-card {
          padding: 25px 20px;
          border: 1px solid var(--border);
          border-radius: 17px;
          background: var(--card);
          transition: .25s;
        }

        .home-reason-card:hover {
          transform: translateY(-5px);
          border-color: var(--accent);
        }

        .home-reason-icon {
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          color: var(--accent);
          background: var(--accent-soft);
          margin-bottom: 20px;
        }

        .home-reason-card h3 {
          font-size: 13px;
          margin: 0 0 10px;
        }

        .home-reason-card p {
          margin: 0;
          color: var(--muted);
          font-size: 11px;
          line-height: 1.8;
        }

        .home-cta {
          position: relative;
          overflow: hidden;
          padding: 65px;
          border-radius: 25px;
          background:
            radial-gradient(circle at 85% 20%, rgba(166,255,201,.16), transparent 35%),
            linear-gradient(120deg, #09271a, #145c3c);
          color: white;
        }

        .home-cta::after {
          content: "";
          position: absolute;
          width: 340px;
          height: 340px;
          right: -80px;
          top: -160px;
          border: 1px solid rgba(255,255,255,.13);
          border-radius: 50%;
          box-shadow: 0 0 0 45px rgba(255,255,255,.035), 0 0 0 90px rgba(255,255,255,.025);
        }

        .home-cta-content {
          position: relative;
          z-index: 1;
          max-width: 650px;
        }

        .home-cta .home-section-kicker {
          color: #a9f1c7;
        }

        .home-cta h2 {
          max-width: 560px;
          margin: 0;
          font-size: clamp(30px, 4vw, 46px);
          line-height: 1.15;
          letter-spacing: -1.8px;
          font-weight: 950;
        }

        .home-cta p {
          max-width: 470px;
          color: rgba(255,255,255,.7);
          font-size: 12px;
          line-height: 1.9;
          margin: 17px 0 27px;
        }

        .home-cta-button {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 20px;
          border-radius: 11px;
          background: #a5efc0;
          color: #092419;
          text-decoration: none;
          font-size: 11px;
          font-weight: 900;
          transition: .25s;
        }

        .home-cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0,0,0,.2);
        }

        .home-bottom-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: var(--muted);
          font-size: 10px;
          padding: 25px 0 45px;
        }

        .home-bottom-note svg {
          color: var(--accent);
        }

        @media(max-width: 1000px) {
          .home-hero-grid {
            gap: 35px;
          }

          .home-hero-title {
            font-size: 53px;
          }

          .home-clinics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .home-reasons-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 700px) {
          .home-container {
            width: min(100% - 30px, 540px);
          }

          .home-hero {
            padding: 60px 0 75px;
          }

          .home-hero-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .home-hero-title {
            font-size: clamp(42px, 11vw, 58px);
            letter-spacing: -2.5px;
          }

          .home-hero-description {
            font-size: 12px;
          }

          .home-hero-visual {
            min-height: 330px;
            margin: 0 12px;
          }

          .home-hero-image {
            height: 320px;
          }

          .home-floating-card.top {
            left: -12px;
          }

          .home-floating-card.bottom {
            right: -12px;
          }

          .home-search-area {
            flex-direction: column;
            align-items: stretch;
          }

          .home-search-area > div {
            width: 100%;
          }

          .home-search-button {
            width: 100%;
          }

          .home-trust-row {
            gap: 13px;
          }

          .home-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .home-stat:nth-child(2) {
            border-right: none;
          }

          .home-stat:nth-child(-n+2) {
            border-bottom: 1px solid var(--border);
          }

          .home-section {
            padding: 70px 0;
          }

          .home-section-heading {
            align-items: flex-start;
            flex-direction: column;
            margin-bottom: 27px;
          }

          .home-services-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
          }

          .home-service-card {
            min-height: 135px;
            padding: 17px;
          }

          .home-service-card strong {
            font-size: 11px;
          }

          .home-clinics-grid {
            grid-template-columns: 1fr;
          }

          .home-reasons-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
          }

          .home-reason-card {
            padding: 18px 14px;
          }

          .home-cta {
            padding: 40px 25px;
          }
        }

        @media(max-width: 390px) {
          .home-reasons-grid {
            grid-template-columns: 1fr;
          }

          .home-trust-row {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      {/* HERO */}

      <section className="home-hero">
        <div className="home-container home-hero-grid">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
          >
            <div className="home-eyebrow">
              <span className="home-eyebrow-dot" />
              {c.badge}
            </div>

            <h1 className="home-hero-title">
              {c.title}
              <span>{c.titleAccent}</span>
            </h1>

            <p className="home-hero-description">
              {c.subtitle}
            </p>

            <div className="home-search-area">
              <SearchBar
                value={search}
                onChange={setSearch}
                clinics={clinics}
                onSearch={handleSearch}
                placeholder={c.searchPlaceholder}
              />

              <button
                className="home-search-button"
                onClick={() => handleSearch()}
              >
                {c.searchButton}
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="home-trust-row">
              <div className="home-trust-item">
                <ShieldCheck size={15} />
                {c.trusted}
              </div>

              <div className="home-trust-item">
                <CheckCircle2 size={15} />
                {c.verified}
              </div>

              <div className="home-trust-item">
                <Star size={15} />
                {c.rating}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="home-hero-visual"
            initial={{ opacity: 0, scale: .94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: .8, delay: .2 }}
          >
            <img
              className="home-hero-image"
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200"
              alt="Modern dental clinic interior"
            />

            <div className="home-image-overlay" />

            <div className="home-image-caption">
              <small>{c.explore}</small>
              <h3>DENTORA</h3>
            </div>

            <motion.div
              className="home-floating-card top"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="home-floating-icon">
                <ShieldCheck size={19} />
              </div>
              <div>
                <strong>Verified</strong>
                <small>Quality information</small>
              </div>
            </motion.div>

            <motion.div
              className="home-floating-card bottom"
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity }}
            >
              <div className="home-floating-icon">
                <Star size={19} />
              </div>
              <div>
                <strong>4.9 / 5.0</strong>
                <small>Featured rating</small>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* STATISTICS */}

      <section className="home-stats">
        <div className="home-container">
          <div className="home-stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                className="home-stat"
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * .08 }}
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section className="home-section">
        <div className="home-container">

          <div className="home-section-heading">
            <div>
              <div className="home-section-kicker">
                {c.explore}
              </div>
              <h2 className="home-section-title">
                {c.servicesTitle}
              </h2>
              <p className="home-section-description">
                {c.servicesText}
              </p>
            </div>

            <Link to="/clinics" className="home-text-link">
              {c.allServices}
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="home-services-grid">
            {serviceItems.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.button
                  key={service.key}
                  className="home-service-card"
                  onClick={() => handleService(c.categories[index])}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * .07 }}
                >
                  <div
                    className="home-service-icon"
                    style={{ color: service.color }}
                  >
                    <Icon size={22} />
                  </div>

                  <strong>{c.services[index]}</strong>

                  <ArrowUpRight
                    size={17}
                    className="home-service-arrow"
                  />
                </motion.button>
              );
            })}
          </div>

        </div>
      </section>

      {/* FEATURED CLINICS */}

      <section className="home-section home-featured">
        <div className="home-container">

          <div className="home-section-heading">
            <div>
              <div className="home-section-kicker">
                {c.featured}
              </div>
              <h2 className="home-section-title">
                {c.featuredTitle}
              </h2>
              <p className="home-section-description">
                {c.featuredText}
              </p>
            </div>

            <Link to="/clinics" className="home-text-link">
              {c.viewAll}
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="home-clinics-grid">
            {popularClinics.length > 0 ? (
              popularClinics.map((clinic, index) => (
                <motion.div
                  key={clinic.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * .1 }}
                >
                  <ClinicCard clinic={clinic} />
                </motion.div>
              ))
            ) : (
              <div className="home-empty">
                <Stethoscope size={30} />
                <p>No clinics available yet.</p>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* WHY DENTORA */}

      <section className="home-section">
        <div className="home-container">

          <div className="home-section-heading">
            <div>
              <div className="home-section-kicker">
                {c.whyBadge}
              </div>
              <h2 className="home-section-title">
                {c.whyTitle}
                <br />
                <span style={{ color: "var(--accent)" }}>
                  {c.whyAccent}
                </span>
              </h2>
              <p className="home-section-description">
                {c.whyText}
              </p>
            </div>
          </div>

          <div className="home-reasons-grid">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;

              return (
                <motion.div
                  className="home-reason-card"
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * .08 }}
                >
                  <div className="home-reason-icon">
                    <Icon size={22} />
                  </div>

                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CTA */}

      <section className="home-section">
        <div className="home-container">

          <motion.div
            className="home-cta"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
          >
            <div className="home-cta-content">

              <div className="home-section-kicker">
                {c.ctaBadge}
              </div>

              <h2>{c.ctaTitle}</h2>

              <p>{c.ctaText}</p>

              <Link
                to="/clinics"
                className="home-cta-button"
              >
                {c.ctaButton}
                <ArrowRight size={16} />
              </Link>

            </div>
          </motion.div>

          <div className="home-bottom-note">
            <ShieldCheck size={15} />
            DENTORA — Discover better dental care.
          </div>

        </div>
      </section>

    </main>
  );
}
