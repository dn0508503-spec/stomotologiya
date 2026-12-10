
import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Star,
  Heart,
  ShieldCheck,
  Clock,
  Phone,
  Globe,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
  Stethoscope,
  MessageCircle,
  Send,
  UserRound,
  Mail,
  Sparkles,
  BadgeCheck,
  Navigation,
  Image as ImageIcon,
  Award,
  CalendarCheck,
  Info
} from "lucide-react";

import { useApp } from "../context/AppContext";
import ClinicCard from "../components/ClinicCard";

export default function ClinicDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    clinics = [],
    getClinic,
    toggleFavorite,
    isFavorite,
    addAppointment,
    addReview,
    recentlyViewed,
    notify,
    language = "en"
  } = useApp();

  const clinic = getClinic
    ? getClinic(id)
    : clinics.find((item) => String(item.id) === String(id));

  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const [showBooking, setShowBooking] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    time: "",
    message: ""
  });

  const [review, setReview] = useState({
    name: "",
    rating: 5,
    text: ""
  });

  const translations = {
    en: {
      back: "Back to clinics",
      verified: "Verified clinic",
      popular: "Popular clinic",
      overview: "Overview",
      services: "Services & prices",
      doctors: "Our doctors",
      reviews: "Patient reviews",
      gallery: "Gallery",
      about: "About the clinic",
      address: "Address",
      workingHours: "Working hours",
      phone: "Phone",
      website: "Website",
      getDirections: "Get directions",
      book: "Book an appointment",
      bookingTitle: "Book your visit",
      bookingText: "Fill in the details and the clinic will contact you.",
      fullName: "Your full name",
      phoneNumber: "Phone number",
      email: "Email address",
      chooseService: "Choose a service",
      selectDate: "Preferred date",
      selectTime: "Preferred time",
      message: "Additional message",
      messagePlaceholder: "Tell us what you need...",
      submitBooking: "Send appointment request",
      bookingSuccess: "Your appointment request has been submitted!",
      bookingSuccessText: "The clinic will contact you to confirm your visit.",
      close: "Close",
      cancel: "Cancel",
      reviewsTitle: "What patients say",
      writeReview: "Write a review",
      yourName: "Your name",
      yourRating: "Your rating",
      yourReview: "Your review",
      reviewPlaceholder: "Share your experience...",
      submitReview: "Publish review",
      reviewSuccess: "Thank you for your review!",
      noReviews: "No reviews yet",
      firstReview: "Be the first to share your experience.",
      similar: "You may also like",
      startingFrom: "Starting from",
      perService: "Price",
      experience: "Experience",
      years: "years",
      specialist: "Specialist",
      patients: "patients",
      available: "Available",
      unavailable: "Schedule not provided",
      mondayFriday: "Monday – Friday",
      saturday: "Saturday",
      sunday: "Sunday",
      closed: "Closed",
      clinicNotFound: "Clinic not found",
      clinicNotFoundText: "This clinic may have been removed or the link is incorrect.",
      goBack: "Explore clinics",
      required: "Please fill in all required fields.",
      invalidPhone: "Please enter a valid phone number.",
      appointment: "Appointment",
      today: "Today",
      verifiedInfo: "This clinic has been marked as verified in the DENTORA directory.",
      rating: "Rating",
      priceOnRequest: "Price on request",
      noDoctors: "Doctor information will be available soon.",
      serviceDescription: "Professional dental care with an individual approach.",
      reviewsCount: "reviews",
      clinicInformation: "Clinic information",
      send: "Send",
      favoriteAdded: "Added to favorites",
      favoriteRemoved: "Removed from favorites"
    },
    ru: {
      back: "Назад к клиникам",
      verified: "Проверенная клиника",
      popular: "Популярная клиника",
      overview: "Обзор",
      services: "Услуги и цены",
      doctors: "Наши врачи",
      reviews: "Отзывы",
      gallery: "Галерея",
      about: "О клинике",
      address: "Адрес",
      workingHours: "График работы",
      phone: "Телефон",
      website: "Веб-сайт",
      getDirections: "Построить маршрут",
      book: "Записаться на приём",
      bookingTitle: "Запись на приём",
      bookingText: "Заполните данные, и клиника свяжется с вами.",
      fullName: "Ваше имя и фамилия",
      phoneNumber: "Номер телефона",
      email: "Электронная почта",
      chooseService: "Выберите услугу",
      selectDate: "Желаемая дата",
      selectTime: "Желаемое время",
      message: "Дополнительное сообщение",
      messagePlaceholder: "Напишите, что вас интересует...",
      submitBooking: "Отправить заявку",
      bookingSuccess: "Ваша заявка отправлена!",
      bookingSuccessText: "Клиника свяжется с вами для подтверждения записи.",
      close: "Закрыть",
      cancel: "Отмена",
      reviewsTitle: "Мнение пациентов",
      writeReview: "Оставить отзыв",
      yourName: "Ваше имя",
      yourRating: "Ваша оценка",
      yourReview: "Ваш отзыв",
      reviewPlaceholder: "Поделитесь впечатлениями...",
      submitReview: "Опубликовать отзыв",
      reviewSuccess: "Спасибо за ваш отзыв!",
      noReviews: "Отзывов пока нет",
      firstReview: "Будьте первым, кто поделится впечатлениями.",
      similar: "Вам также может понравиться",
      startingFrom: "Начальная цена",
      perService: "Цена",
      experience: "Опыт работы",
      years: "лет",
      specialist: "Специалист",
      patients: "пациентов",
      available: "Доступно",
      unavailable: "График не указан",
      mondayFriday: "Понедельник – Пятница",
      saturday: "Суббота",
      sunday: "Воскресенье",
      closed: "Выходной",
      clinicNotFound: "Клиника не найдена",
      clinicNotFoundText: "Возможно, клиника была удалена или ссылка неверна.",
      goBack: "Посмотреть клиники",
      required: "Пожалуйста, заполните обязательные поля.",
      invalidPhone: "Введите корректный номер телефона.",
      appointment: "Запись",
      today: "Сегодня",
      verifiedInfo: "Эта клиника отмечена как проверенная в каталоге DENTORA.",
      rating: "Рейтинг",
      priceOnRequest: "Цена по запросу",
      noDoctors: "Информация о врачах скоро появится.",
      serviceDescription: "Профессиональная стоматологическая помощь с индивидуальным подходом.",
      reviewsCount: "отзывов",
      clinicInformation: "Информация о клинике",
      send: "Отправить",
      favoriteAdded: "Добавлено в избранное",
      favoriteRemoved: "Удалено из избранного"
    },
    uz: {
      back: "Klinikalarga qaytish",
      verified: "Tekshirilgan klinika",
      popular: "Mashhur klinika",
      overview: "Umumiy ma'lumot",
      services: "Xizmatlar va narxlar",
      doctors: "Shifokorlarimiz",
      reviews: "Sharhlar",
      gallery: "Galereya",
      about: "Klinika haqida",
      address: "Manzil",
      workingHours: "Ish vaqti",
      phone: "Telefon",
      website: "Veb-sayt",
      getDirections: "Yo'nalishni ko'rish",
      book: "Qabulga yozilish",
      bookingTitle: "Qabulga yozilish",
      bookingText: "Ma'lumotlarni to'ldiring, klinika siz bilan bog'lanadi.",
      fullName: "Ism va familiyangiz",
      phoneNumber: "Telefon raqamingiz",
      email: "Elektron pochta",
      chooseService: "Xizmatni tanlang",
      selectDate: "Kerakli sana",
      selectTime: "Kerakli vaqt",
      message: "Qo'shimcha xabar",
      messagePlaceholder: "Sizga nima kerakligini yozing...",
      submitBooking: "So'rov yuborish",
      bookingSuccess: "So'rovingiz yuborildi!",
      bookingSuccessText: "Klinika qabulni tasdiqlash uchun siz bilan bog'lanadi.",
      close: "Yopish",
      cancel: "Bekor qilish",
      reviewsTitle: "Bemorlar fikri",
      writeReview: "Sharh yozish",
      yourName: "Ismingiz",
      yourRating: "Bahoyingiz",
      yourReview: "Sharhingiz",
      reviewPlaceholder: "Taassurotlaringiz bilan bo'lishing...",
      submitReview: "Sharhni joylashtirish",
      reviewSuccess: "Sharhingiz uchun rahmat!",
      noReviews: "Hozircha sharhlar yo'q",
      firstReview: "Birinchi bo'lib fikringizni yozing.",
      similar: "Sizga yoqishi mumkin",
      startingFrom: "Boshlang'ich narx",
      perService: "Narx",
      experience: "Tajriba",
      years: "yil",
      specialist: "Mutaxassis",
      patients: "bemorlar",
      available: "Mavjud",
      unavailable: "Ish jadvali ko'rsatilmagan",
      mondayFriday: "Dushanba – Juma",
      saturday: "Shanba",
      sunday: "Yakshanba",
      closed: "Dam olish kuni",
      clinicNotFound: "Klinika topilmadi",
      clinicNotFoundText: "Klinika o'chirilgan yoki havola noto'g'ri bo'lishi mumkin.",
      goBack: "Klinikalarni ko'rish",
      required: "Iltimos, majburiy maydonlarni to'ldiring.",
      invalidPhone: "Telefon raqamini to'g'ri kiriting.",
      appointment: "Qabul",
      today: "Bugun",
      verifiedInfo: "Ushbu klinika DENTORA katalogida tekshirilgan deb belgilangan.",
      rating: "Reyting",
      priceOnRequest: "Narx so'rov bo'yicha",
      noDoctors: "Shifokorlar haqida ma'lumot tez orada qo'shiladi.",
      serviceDescription: "Individual yondashuv bilan professional stomatologik xizmat.",
      reviewsCount: "sharh",
      clinicInformation: "Klinika ma'lumotlari",
      send: "Yuborish",
      favoriteAdded: "Sevimlilarga qo'shildi",
      favoriteRemoved: "Sevimlilardan olib tashlandi"
    }
  };

  const t = translations[language] || translations.en;

  const images = useMemo(() => {
    if (!clinic) return [];

    const source = clinic.images?.length
      ? clinic.images
      : clinic.image
        ? [clinic.image]
        : [];

    return source.filter(Boolean);
  }, [clinic]);

  const services = clinic?.services || [];
  const doctors = clinic?.doctors || [];
  const prices = clinic?.prices || [];
  const reviews = clinic?.reviewsList || [];

  const similarClinics = useMemo(() => {
    if (!clinic) return [];

    return clinics
      .filter((item) => {
        if (String(item.id) === String(clinic.id)) return false;

        return (
          item.category === clinic.category ||
          item.district === clinic.district
        );
      })
      .slice(0, 3);
  }, [clinics, clinic]);

  useEffect(() => {
    if (clinic && recentlyViewed) {
      recentlyViewed(clinic.id);
    }

    setActiveImage(0);
    setActiveTab("overview");
    setBookingSuccess(false);
    setReviewSuccess(false);
  }, [id]);

  if (!clinic) {
    return (
      <main style={{
        minHeight: "75vh",
        display: "grid",
        placeItems: "center",
        background: "var(--bg)",
        color: "var(--text)",
        padding: 25
      }}>
        <div style={{ textAlign: "center", maxWidth: 420 }}>
          <div style={{
            width: 75,
            height: 75,
            margin: "0 auto 20px",
            display: "grid",
            placeItems: "center",
            background: "var(--accent-soft)",
            color: "var(--accent)",
            borderRadius: 22
          }}>
            <Stethoscope size={32} />
          </div>

          <h1>{t.clinicNotFound}</h1>
          <p style={{ color: "var(--muted)", lineHeight: 1.8 }}>
            {t.clinicNotFoundText}
          </p>

          <Link
            to="/clinics"
            style={{
              display: "inline-flex",
              gap: 9,
              alignItems: "center",
              marginTop: 15,
              padding: "13px 20px",
              borderRadius: 10,
              background: "var(--accent)",
              color: "#07170f",
              textDecoration: "none",
              fontWeight: 900,
              fontSize: 12
            }}
          >
            <ArrowLeft size={15} />
            {t.goBack}
          </Link>
        </div>
      </main>
    );
  }

  const currentImage = images[activeImage] || "";

  const formatPrice = (value) => {
    if (value === undefined || value === null || value === "") {
      return t.priceOnRequest;
    }

    return `${new Intl.NumberFormat(
      language === "en" ? "en-US" : "ru-RU"
    ).format(Number(value))} UZS`;
  };

  const getServiceName = (service) => {
    return typeof service === "string"
      ? service
      : service?.name || service?.title || "Dental service";
  };

  const getServicePrice = (service, index) => {
    if (typeof service === "object" && service?.price) {
      return service.price;
    }

    return prices[index]?.price ?? prices[index]?.value ?? null;
  };

  const handleFavorite = () => {
    const wasFavorite = isFavorite?.(clinic.id);

    toggleFavorite?.(clinic.id);

    notify?.(
      wasFavorite ? t.favoriteRemoved : t.favoriteAdded,
      "success"
    );
  };

  const handleBookingSubmit = (event) => {
    event.preventDefault();

    if (
      !booking.name.trim() ||
      !booking.phone.trim() ||
      !booking.service ||
      !booking.date ||
      !booking.time
    ) {
      notify?.(t.required, "error");
      return;
    }

    const digits = booking.phone.replace(/\D/g, "");

    if (digits.length < 9) {
      notify?.(t.invalidPhone, "error");
      return;
    }

    const appointmentData = {
      ...booking,
      clinicId: clinic.id,
      clinicName: clinic.name,
      createdAt: new Date().toISOString(),
      status: "pending"
    };

    const result = addAppointment?.(appointmentData);

    if (result === false) {
      notify?.(t.required, "error");
      return;
    }

    setBookingSuccess(true);

    notify?.(t.bookingSuccess, "success");

    setBooking({
      name: "",
      phone: "",
      email: "",
      service: "",
      date: "",
      time: "",
      message: ""
    });
  };

  const handleReviewSubmit = (event) => {
    event.preventDefault();

    if (!review.name.trim() || !review.text.trim()) {
      notify?.(t.required, "error");
      return;
    }

    const reviewData = {
      clinicId: clinic.id,
      name: review.name.trim(),
      rating: Number(review.rating),
      text: review.text.trim(),
      date: new Date().toISOString()
    };

    const result = addReview?.(reviewData);

    if (result === false) {
      notify?.(t.required, "error");
      return;
    }

    setReviewSuccess(true);
    setReview({ name: "", rating: 5, text: "" });
    notify?.(t.reviewSuccess, "success");
  };

  const changeImage = (direction) => {
    if (!images.length) return;

    setActiveImage((current) =>
      (current + direction + images.length) % images.length
    );
  };

  const tabs = [
    { id: "overview", label: t.overview },
    { id: "services", label: t.services },
    { id: "doctors", label: t.doctors },
    { id: "reviews", label: t.reviews }
  ];

  return (
    <main className="dentora-detail-page">

      <style>{`
        .dentora-detail-page {
          min-height: 100vh;
          padding-bottom: 90px;
          background: var(--bg);
          color: var(--text);
        }

        .detail-container {
          width: min(1200px, calc(100% - 42px));
          margin: auto;
        }

        .detail-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin: 28px 0 23px;
          color: var(--muted);
          text-decoration: none;
          font-size: 11px;
          font-weight: 800;
          transition: .2s;
        }

        .detail-back:hover {
          color: var(--accent);
          transform: translateX(-3px);
        }

        .detail-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.3fr) minmax(300px, .7fr);
          gap: 30px;
          align-items: stretch;
        }

        .detail-gallery {
          min-width: 0;
        }

        .detail-main-image {
          position: relative;
          height: 420px;
          overflow: hidden;
          border-radius: 20px;
          background: var(--surface);
          border: 1px solid var(--border);
        }

        .detail-main-image img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .detail-image-placeholder {
          height: 100%;
          display: grid;
          place-items: center;
          color: var(--muted);
        }

        .detail-image-counter {
          position: absolute;
          right: 15px;
          bottom: 15px;
          padding: 8px 12px;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 8px;
          background: rgba(0,0,0,.55);
          color: white;
          font-size: 10px;
          font-weight: 800;
          backdrop-filter: blur(8px);
        }

        .detail-gallery-arrow {
          position: absolute;
          top: 50%;
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          transform: translateY(-50%);
          border: 1px solid rgba(255,255,255,.25);
          border-radius: 50%;
          background: rgba(0,0,0,.45);
          color: white;
          cursor: pointer;
          transition: .2s;
        }

        .detail-gallery-arrow:hover {
          background: var(--accent);
          color: #07170f;
        }

        .detail-gallery-arrow.left {
          left: 14px;
        }

        .detail-gallery-arrow.right {
          right: 14px;
        }

        .detail-thumbnails {
          display: flex;
          gap: 10px;
          margin-top: 12px;
          overflow-x: auto;
          padding-bottom: 4px;
        }

        .detail-thumbnail {
          width: 83px;
          height: 63px;
          flex: 0 0 auto;
          padding: 0;
          overflow: hidden;
          border: 2px solid transparent;
          border-radius: 9px;
          background: var(--surface);
          cursor: pointer;
          opacity: .65;
          transition: .2s;
        }

        .detail-thumbnail.active {
          border-color: var(--accent);
          opacity: 1;
        }

        .detail-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .detail-information {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 25px 0;
        }

        .detail-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 17px;
        }

        .detail-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 10px;
          border-radius: 7px;
          background: var(--accent-soft);
          color: var(--accent);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: .4px;
        }

        .detail-badge.popular {
          background: rgba(220,170,80,.12);
          color: #d8a84f;
        }

        .detail-title {
          margin: 0;
          font-size: clamp(28px, 3vw, 39px);
          font-weight: 950;
          letter-spacing: -1.5px;
          line-height: 1.15;
        }

        .detail-description {
          margin: 15px 0;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.9;
        }

        .detail-rating-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 9px;
          margin: 7px 0 18px;
        }

        .detail-rating-number {
          font-size: 20px;
          font-weight: 950;
        }

        .detail-stars {
          display: flex;
          gap: 2px;
          color: #e6b45e;
        }

        .detail-rating-reviews {
          color: var(--muted);
          font-size: 10px;
        }

        .detail-info-line {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          margin: 10px 0;
          color: var(--muted);
          font-size: 11px;
          line-height: 1.7;
        }

        .detail-info-line svg {
          flex: 0 0 auto;
          margin-top: 2px;
          color: var(--accent);
        }

        .detail-action-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 20px;
        }

        .detail-primary-button,
        .detail-secondary-button {
          min-height: 46px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 0 16px;
          border-radius: 10px;
          font-family: inherit;
          font-size: 10px;
          font-weight: 900;
          cursor: pointer;
          text-decoration: none;
          transition: .2s;
        }

        .detail-primary-button {
          flex: 1;
          border: 1px solid var(--accent);
          background: var(--accent);
          color: #07170f;
        }

        .detail-primary-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px var(--glow);
        }

        .detail-secondary-button {
          border: 1px solid var(--border);
          background: var(--card);
          color: var(--text);
        }

        .detail-secondary-button:hover {
          border-color: var(--accent);
          color: var(--accent);
        }

        .detail-content-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 300px;
          align-items: start;
          gap: 25px;
          margin-top: 55px;
        }

        .detail-main-content {
          min-width: 0;
        }

        .detail-tabs {
          display: flex;
          gap: 6px;
          overflow-x: auto;
          padding: 5px;
          margin-bottom: 25px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--card);
        }

        .detail-tab {
          min-height: 39px;
          flex: 1;
          padding: 0 13px;
          border: none;
          border-radius: 8px;
          background: transparent;
          color: var(--muted);
          font-family: inherit;
          font-size: 10px;
          font-weight: 800;
          white-space: nowrap;
          cursor: pointer;
          transition: .2s;
        }

        .detail-tab.active {
          background: var(--accent);
          color: #07170f;
        }

        .detail-section {
          padding: 25px;
          margin-bottom: 20px;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--card);
        }

        .detail-section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 0 20px;
          font-size: 17px;
          font-weight: 950;
        }

        .detail-section-title svg {
          color: var(--accent);
        }

        .detail-about-text {
          color: var(--muted);
          font-size: 12px;
          line-height: 2;
          white-space: pre-line;
        }

        .detail-service-list {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .detail-service-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          padding: 15px 0;
          border-bottom: 1px solid var(--border);
        }

        .detail-service-item:last-child {
          border-bottom: none;
        }

        .detail-service-name {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 800;
        }

        .detail-service-name svg {
          color: var(--accent);
          flex: 0 0 auto;
        }

        .detail-service-price {
          color: var(--accent);
          font-size: 11px;
          font-weight: 900;
          white-space: nowrap;
        }

        .detail-doctors-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
        }

        .detail-doctor-card {
          padding: 17px;
          border: 1px solid var(--border);
          border-radius: 13px;
          background: var(--surface);
        }

        .detail-doctor-avatar {
          width: 57px;
          height: 57px;
          display: grid;
          place-items: center;
          margin-bottom: 13px;
          border-radius: 16px;
          background: var(--accent-soft);
          color: var(--accent);
        }

        .detail-doctor-name {
          margin: 0 0 6px;
          font-size: 13px;
          font-weight: 900;
        }

        .detail-doctor-specialty {
          color: var(--accent);
          font-size: 10px;
          font-weight: 800;
        }

        .detail-doctor-experience {
          margin-top: 10px;
          color: var(--muted);
          font-size: 10px;
        }

        .detail-review-item {
          padding: 17px 0;
          border-bottom: 1px solid var(--border);
        }

        .detail-review-item:last-child {
          border-bottom: none;
        }

        .detail-review-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .detail-review-author {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 900;
        }

        .detail-review-avatar {
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: var(--accent-soft);
          color: var(--accent);
        }

        .detail-review-stars {
          display: flex;
          gap: 2px;
          color: #e6b45e;
        }

        .detail-review-date {
          margin-top: 4px;
          color: var(--muted);
          font-size: 9px;
        }

        .detail-review-text {
          margin: 13px 0 0;
          color: var(--muted);
          font-size: 11px;
          line-height: 1.9;
        }

        .detail-review-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 18px;
          padding: 11px 15px;
          border: 1px solid var(--accent);
          border-radius: 9px;
          background: transparent;
          color: var(--accent);
          font-family: inherit;
          font-size: 10px;
          font-weight: 900;
          cursor: pointer;
        }

        .detail-sidebar {
          position: sticky;
          top: 100px;
        }

        .detail-sidebar-card {
          padding: 22px;
          margin-bottom: 15px;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--card);
        }

        .detail-sidebar-title {
          margin: 0 0 18px;
          font-size: 14px;
          font-weight: 950;
        }

        .detail-contact-row {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          margin: 16px 0;
          color: var(--muted);
          font-size: 10px;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        .detail-contact-row svg {
          flex: 0 0 auto;
          color: var(--accent);
        }

        .detail-contact-row strong {
          display: block;
          margin-bottom: 3px;
          color: var(--text);
          font-size: 10px;
        }

        .detail-hours-row {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          padding: 10px 0;
          border-bottom: 1px solid var(--border);
          color: var(--muted);
          font-size: 10px;
        }

        .detail-hours-row:last-child {
          border-bottom: none;
        }

        .detail-hours-row strong {
          color: var(--text);
        }

        .detail-verified-note {
          display: flex;
          gap: 10px;
          padding: 13px;
          border-radius: 10px;
          background: var(--accent-soft);
          color: var(--accent);
          font-size: 10px;
          line-height: 1.7;
        }

        .detail-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(0,0,0,.7);
          backdrop-filter: blur(8px);
        }

        .detail-modal {
          width: min(520px, 100%);
          max-height: 90vh;
          overflow-y: auto;
          padding: 27px;
          border: 1px solid var(--border);
          border-radius: 19px;
          background: var(--card);
          color: var(--text);
          box-shadow: 0 25px 80px rgba(0,0,0,.3);
        }

        .detail-modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 22px;
        }

        .detail-modal-header h2 {
          margin: 0 0 7px;
          font-size: 21px;
          font-weight: 950;
        }

        .detail-modal-header p {
          margin: 0;
          color: var(--muted);
          font-size: 10px;
          line-height: 1.7;
        }

        .detail-modal-close {
          width: 35px;
          height: 35px;
          flex: 0 0 auto;
          display: grid;
          place-items: center;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--surface);
          color: var(--text);
          cursor: pointer;
        }

        .detail-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px;
        }

        .detail-form-field {
          display: flex;
          flex-direction: column;
          gap: 7px;
          margin-bottom: 14px;
        }

        .detail-form-field.full {
          grid-column: 1 / -1;
        }

        .detail-form-field label {
          color: var(--muted);
          font-size: 10px;
          font-weight: 800;
        }

        .detail-form-field input,
        .detail-form-field select,
        .detail-form-field textarea {
          width: 100%;
          min-height: 43px;
          box-sizing: border-box;
          padding: 11px;
          border: 1px solid var(--border);
          border-radius: 9px;
          outline: none;
          background: var(--surface);
          color: var(--text);
          font-family: inherit;
          font-size: 11px;
        }

        .detail-form-field textarea {
          min-height: 85px;
          resize: vertical;
        }

        .detail-form-field input:focus,
        .detail-form-field select:focus,
        .detail-form-field textarea:focus {
          border-color: var(--accent);
        }

        .detail-form-submit {
          width: 100%;
          min-height: 47px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-top: 7px;
          border: none;
          border-radius: 10px;
          background: var(--accent);
          color: #07170f;
          font-family: inherit;
          font-size: 11px;
          font-weight: 950;
          cursor: pointer;
          transition: .2s;
        }

        .detail-form-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 9px 25px var(--glow);
        }

        .detail-success {
          padding: 25px 10px;
          text-align: center;
        }

        .detail-success-icon {
          width: 65px;
          height: 65px;
          display: grid;
          place-items: center;
          margin: 0 auto 17px;
          border-radius: 50%;
          background: var(--accent-soft);
          color: var(--accent);
        }

        .detail-success h3 {
          margin: 0 0 10px;
          font-size: 19px;
        }

        .detail-success p {
          color: var(--muted);
          font-size: 11px;
          line-height: 1.8;
        }

        .detail-similar {
          margin-top: 65px;
        }

        .detail-similar-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 22px;
        }

        .detail-similar-heading h2 {
          margin: 0;
          font-size: 23px;
          font-weight: 950;
          letter-spacing: -.7px;
        }

        .detail-similar-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        @media(max-width: 900px) {
          .detail-hero-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .detail-main-image {
            height: 390px;
          }

          .detail-information {
            padding: 20px 0;
          }

          .detail-content-grid {
            grid-template-columns: 1fr;
          }

          .detail-sidebar {
            position: static;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
          }

          .detail-similar-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media(max-width: 600px) {
          .detail-container {
            width: calc(100% - 28px);
          }

          .detail-main-image {
            height: 260px;
            border-radius: 14px;
          }

          .detail-title {
            font-size: 29px;
          }

          .detail-section {
            padding: 17px;
          }

          .detail-tabs {
            margin-bottom: 15px;
          }

          .detail-tab {
            padding: 0 10px;
            font-size: 9px;
          }

          .detail-doctors-grid {
            grid-template-columns: 1fr;
          }

          .detail-sidebar {
            grid-template-columns: 1fr;
          }

          .detail-similar-grid {
            grid-template-columns: 1fr;
          }

          .detail-form-grid {
            grid-template-columns: 1fr;
          }

          .detail-form-field.full {
            grid-column: auto;
          }

          .detail-modal {
            padding: 19px;
          }

          .detail-action-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
          }

          .detail-primary-button {
            grid-column: 1 / -1;
          }
        }
      `}</style>

      <div className="detail-container">

        <Link to="/clinics" className="detail-back">
          <ArrowLeft size={15} />
          {t.back}
        </Link>

        {/* CLINIC HERO */}

        <section className="detail-hero-grid">

          <div className="detail-gallery">

            <div className="detail-main-image">

              {currentImage ? (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImage}
                    src={currentImage}
                    alt={clinic.name}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: .3 }}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </AnimatePresence>
              ) : (
                <div className="detail-image-placeholder">
                  <ImageIcon size={45} />
                </div>
              )}

              {images.length > 1 && (
                <>
                  <button
                    className="detail-gallery-arrow left"
                    onClick={() => changeImage(-1)}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  <button
                    className="detail-gallery-arrow right"
                    onClick={() => changeImage(1)}
                    aria-label="Next image"
                  >
                    <ChevronRight size={20} />
                  </button>

                  <div className="detail-image-counter">
                    {activeImage + 1} / {images.length}
                  </div>
                </>
              )}

            </div>

            {images.length > 1 && (
              <div className="detail-thumbnails">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    className={`detail-thumbnail ${activeImage === index ? "active" : ""}`}
                    onClick={() => setActiveImage(index)}
                  >
                    <img src={image} alt={`${clinic.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}

          </div>

          <div className="detail-information">

            <div className="detail-badges">
              {clinic.verified && (
                <span className="detail-badge">
                  <ShieldCheck size={13} />
                  {t.verified}
                </span>
              )}

              {clinic.popular && (
                <span className="detail-badge popular">
                  <Sparkles size={12} />
                  {t.popular}
                </span>
              )}
            </div>

            <h1 className="detail-title">
              {clinic.name}
            </h1>

            <p className="detail-description">
              {clinic.description || t.serviceDescription}
            </p>

            <div className="detail-rating-row">
              <span className="detail-rating-number">
                {Number(clinic.rating || 0).toFixed(1)}
              </span>

              <div className="detail-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={14}
                    fill={star <= Math.round(clinic.rating || 0) ? "currentColor" : "none"}
                  />
                ))}
              </div>

              <span className="detail-rating-reviews">
                ({clinic.reviewsCount ?? reviews.length} {t.reviewsCount})
              </span>
            </div>

            <div className="detail-info-line">
              <MapPin size={16} />
              <span>{clinic.address || "Tashkent, Uzbekistan"}</span>
            </div>

            {clinic.distance && (
              <div className="detail-info-line">
                <Navigation size={15} />
                <span>{clinic.distance}</span>
              </div>
            )}

            <div className="detail-info-line">
              <Clock size={15} />
              <span>
                {clinic.openNow === true
                  ? t.available
                  : clinic.workingHours || t.unavailable}
              </span>
            </div>

            <div className="detail-action-row">
              <button
                className="detail-primary-button"
                onClick={() => {
                  setShowBooking(true);
                  setBookingSuccess(false);
                }}
              >
                <CalendarCheck size={16} />
                {t.book}
              </button>

              <button
                className="detail-secondary-button"
                onClick={handleFavorite}
                aria-label="Toggle favorite"
              >
                <Heart
                  size={17}
                  fill={isFavorite?.(clinic.id) ? "currentColor" : "none"}
                  color={isFavorite?.(clinic.id) ? "#e66b86" : "currentColor"}
                />
              </button>

              {clinic.phone && (
                <a
                  className="detail-secondary-button"
                  href={`tel:${clinic.phone}`}
                >
                  <Phone size={16} />
                </a>
              )}
            </div>

          </div>

        </section>

        {/* MAIN CONTENT */}

        <section className="detail-content-grid">

          <div className="detail-main-content">

            <div className="detail-tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`detail-tab ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">

              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <section className="detail-section">
                    <h2 className="detail-section-title">
                      <Info size={18} />
                      {t.about}
                    </h2>

                    <p className="detail-about-text">
                      {clinic.description || t.serviceDescription}
                    </p>
                  </section>

                  <section className="detail-section">
                    <h2 className="detail-section-title">
                      <Stethoscope size={18} />
                      {t.services}
                    </h2>

                    <div className="detail-service-list">
                      {services.length > 0 ? (
                        services.slice(0, 6).map((service, index) => (
                          <div className="detail-service-item" key={index}>
                            <div className="detail-service-name">
                              <CheckCircle2 size={15} />
                              {getServiceName(service)}
                            </div>

                            <span className="detail-service-price">
                              {formatPrice(getServicePrice(service, index))}
                            </span>
                          </div>
                        ))
                      ) : (
                        <p className="detail-about-text">
                          {t.unavailable}
                        </p>
                      )}
                    </div>

                    {services.length > 6 && (
                      <button
                        className="detail-review-button"
                        onClick={() => setActiveTab("services")}
                      >
                        {t.services}
                        <ArrowRight size={14} />
                      </button>
                    )}
                  </section>
                </motion.div>
              )}

              {activeTab === "services" && (
                <motion.section
                  key="services"
                  className="detail-section"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <h2 className="detail-section-title">
                    <Stethoscope size={18} />
                    {t.services}
                  </h2>

                  <div className="detail-service-list">
                    {services.length > 0 ? (
                      services.map((service, index) => (
                        <div className="detail-service-item" key={index}>
                          <div className="detail-service-name">
                            <CheckCircle2 size={15} />
                            {getServiceName(service)}
                          </div>

                          <span className="detail-service-price">
                            {formatPrice(getServicePrice(service, index))}
                          </span>
                        </div>
                      ))
                    ) : prices.length > 0 ? (
                      prices.map((price, index) => (
                        <div className="detail-service-item" key={index}>
                          <div className="detail-service-name">
                            <CheckCircle2 size={15} />
                            {price.name || price.service || "Dental service"}
                          </div>
                          <span className="detail-service-price">
                            {formatPrice(price.price ?? price.value)}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="detail-about-text">
                        {t.unavailable}
                      </p>
                    )}
                  </div>
                </motion.section>
              )}

              {activeTab === "doctors" && (
                <motion.section
                  key="doctors"
                  className="detail-section"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <h2 className="detail-section-title">
                    <UserRound size={18} />
                    {t.doctors}
                  </h2>

                  {doctors.length > 0 ? (
                    <div className="detail-doctors-grid">
                      {doctors.map((doctor, index) => (
                        <div className="detail-doctor-card" key={doctor.id || index}>
                          <div className="detail-doctor-avatar">
                            {doctor.image ? (
                              <img
                                src={doctor.image}
                                alt={doctor.name}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  borderRadius: "inherit"
                                }}
                              />
                            ) : (
                              <UserRound size={27} />
                            )}
                          </div>

                          <h3 className="detail-doctor-name">
                            {doctor.name || `Doctor ${index + 1}`}
                          </h3>

                          <div className="detail-doctor-specialty">
                            {doctor.specialty || doctor.position || t.specialist}
                          </div>

                          {doctor.experience && (
                            <div className="detail-doctor-experience">
                              <Award
                                size={12}
                                style={{ verticalAlign: "middle", marginRight: 5 }}
                              />
                              {t.experience}: {doctor.experience} {t.years}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="detail-about-text">
                      {t.noDoctors}
                    </p>
                  )}
                </motion.section>
              )}

              {activeTab === "reviews" && (
                <motion.section
                  key="reviews"
                  className="detail-section"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <h2 className="detail-section-title">
                    <MessageCircle size={18} />
                    {t.reviewsTitle}
                  </h2>

                  {reviews.length > 0 ? (
                    reviews.map((item, index) => (
                      <div className="detail-review-item" key={item.id || index}>
                        <div className="detail-review-top">
                          <div className="detail-review-author">
                            <div className="detail-review-avatar">
                              <UserRound size={16} />
                            </div>

                            <div>
                              <div>{item.name || "Patient"}</div>
                              <div className="detail-review-date">
                                {item.date
                                  ? new Date(item.date).toLocaleDateString()
                                  : ""}
                              </div>
                            </div>
                          </div>

                          <div className="detail-review-stars">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                size={12}
                                fill={star <= Number(item.rating || 5) ? "currentColor" : "none"}
                              />
                            ))}
                          </div>
                        </div>

                        <p className="detail-review-text">
                          {item.text || item.comment}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div style={{
                      padding: "20px 0",
                      color: "var(--muted)",
                      fontSize: 11,
                      lineHeight: 1.8
                    }}>
                      {t.noReviews}
                      <br />
                      {t.firstReview}
                    </div>
                  )}

                  <button
                    className="detail-review-button"
                    onClick={() => {
                      setShowReviewForm(true);
                      setReviewSuccess(false);
                    }}
                  >
                    <MessageCircle size={14} />
                    {t.writeReview}
                  </button>
                </motion.section>
              )}

            </AnimatePresence>

          </div>

          {/* CONTACT SIDEBAR */}

          <aside className="detail-sidebar">

            <div className="detail-sidebar-card">
              <h3 className="detail-sidebar-title">
                {t.clinicInformation}
              </h3>

              <div className="detail-contact-row">
                <MapPin size={16} />
                <div>
                  <strong>{t.address}</strong>
                  {clinic.address || "Tashkent, Uzbekistan"}
                </div>
              </div>

              {clinic.phone && (
                <div className="detail-contact-row">
                  <Phone size={16} />
                  <div>
                    <strong>{t.phone}</strong>
                    <a
                      href={`tel:${clinic.phone}`}
                      style={{ color: "inherit", textDecoration: "none" }}
                    >
                      {clinic.phone}
                    </a>
                  </div>
                </div>
              )}

              {clinic.email && (
                <div className="detail-contact-row">
                  <Mail size={16} />
                  <div>
                    <strong>Email</strong>
                    <a
                      href={`mailto:${clinic.email}`}
                      style={{ color: "inherit", textDecoration: "none" }}
                    >
                      {clinic.email}
                    </a>
                  </div>
                </div>
              )}

              {clinic.website && (
                <div className="detail-contact-row">
                  <Globe size={16} />
                  <div>
                    <strong>{t.website}</strong>
                    <a
                      href={clinic.website.startsWith("http")
                        ? clinic.website
                        : `https://${clinic.website}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "var(--accent)", textDecoration: "none" }}
                    >
                      {clinic.website}
                    </a>
                  </div>
                </div>
              )}

              {clinic.address && (
                <a
                  className="detail-review-button"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.address + ", Tashkent, Uzbekistan")}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <Navigation size={14} />
                  {t.getDirections}
                </a>
              )}
            </div>

            <div className="detail-sidebar-card">
              <h3 className="detail-sidebar-title">
                <Clock
                  size={16}
                  style={{ color: "var(--accent)", verticalAlign: "middle", marginRight: 7 }}
                />
                {t.workingHours}
              </h3>

              {clinic.hours && typeof clinic.hours === "object" ? (
                Object.entries(clinic.hours).map(([day, time]) => (
                  <div className="detail-hours-row" key={day}>
                    <span>{day}</span>
                    <strong>{time || t.closed}</strong>
                  </div>
                ))
              ) : clinic.workingHours ? (
                <div className="detail-hours-row">
                  <span>{t.workingHours}</span>
                  <strong>{clinic.workingHours}</strong>
                </div>
              ) : (
                <>
                  <div className="detail-hours-row">
                    <span>{t.mondayFriday}</span>
                    <strong>{t.unavailable}</strong>
                  </div>
                  <div className="detail-hours-row">
                    <span>{t.saturday}</span>
                    <strong>{t.unavailable}</strong>
                  </div>
                  <div className="detail-hours-row">
                    <span>{t.sunday}</span>
                    <strong>{t.unavailable}</strong>
                  </div>
                </>
              )}
            </div>

            {clinic.verified && (
              <div className="detail-verified-note">
                <ShieldCheck size={19} />
                <span>{t.verifiedInfo}</span>
              </div>
            )}

          </aside>

        </section>

        {/* SIMILAR CLINICS */}

        {similarClinics.length > 0 && (
          <section className="detail-similar">
            <div className="detail-similar-heading">
              <h2>{t.similar}</h2>

              <Link
                to="/clinics"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  color: "var(--accent)",
                  fontSize: 10,
                  fontWeight: 900,
                  textDecoration: "none"
                }}
              >
                {t.goBack}
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="detail-similar-grid">
              {similarClinics.map((item) => (
                <ClinicCard key={item.id} clinic={item} />
              ))}
            </div>
          </section>
        )}

      </div>

      {/* BOOKING MODAL */}

      <AnimatePresence>
        {showBooking && (
          <motion.div
            className="detail-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setShowBooking(false);
              }
            }}
          >
            <motion.div
              className="detail-modal"
              initial={{ opacity: 0, y: 25, scale: .97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: .97 }}
            >
              <div className="detail-modal-header">
                <div>
                  <h2>{t.bookingTitle}</h2>
                  <p>{t.bookingText}</p>
                </div>

                <button
                  className="detail-modal-close"
                  onClick={() => setShowBooking(false)}
                >
                  <X size={17} />
                </button>
              </div>

              {bookingSuccess ? (
                <div className="detail-success">
                  <div className="detail-success-icon">
                    <CheckCircle2 size={32} />
                  </div>

                  <h3>{t.bookingSuccess}</h3>
                  <p>{t.bookingSuccessText}</p>

                  <button
                    className="detail-form-submit"
                    onClick={() => setShowBooking(false)}
                  >
                    {t.close}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit}>
                  <div className="detail-form-grid">

                    <div className="detail-form-field full">
                      <label>{t.fullName} *</label>
                      <input
                        value={booking.name}
                        onChange={(event) =>
                          setBooking({ ...booking, name: event.target.value })
                        }
                        placeholder={t.fullName}
                        required
                      />
                    </div>

                    <div className="detail-form-field">
                      <label>{t.phoneNumber} *</label>
                      <input
                        type="tel"
                        value={booking.phone}
                        onChange={(event) =>
                          setBooking({ ...booking, phone: event.target.value })
                        }
                        placeholder="+998 90 123 45 67"
                        required
                      />
                    </div>

                    <div className="detail-form-field">
                      <label>{t.email}</label>
                      <input
                        type="email"
                        value={booking.email}
                        onChange={(event) =>
                          setBooking({ ...booking, email: event.target.value })
                        }
                        placeholder="example@email.com"
                      />
                    </div>

                    <div className="detail-form-field full">
                      <label>{t.chooseService} *</label>
                      <select
                        value={booking.service}
                        onChange={(event) =>
                          setBooking({ ...booking, service: event.target.value })
                        }
                        required
                      >
                        <option value="">{t.chooseService}</option>
                        {services.map((service, index) => (
                          <option key={index} value={getServiceName(service)}>
                            {getServiceName(service)}
                          </option>
                        ))}
                        {services.length === 0 && (
                          <option value="Consultation">Consultation</option>
                        )}
                      </select>
                    </div>

                    <div className="detail-form-field">
                      <label>{t.selectDate} *</label>
                      <input
                        type="date"
                        min={new Date().toISOString().split("T")[0]}
                        value={booking.date}
                        onChange={(event) =>
                          setBooking({ ...booking, date: event.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="detail-form-field">
                      <label>{t.selectTime} *</label>
                      <input
                        type="time"
                        value={booking.time}
                        onChange={(event) =>
                          setBooking({ ...booking, time: event.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="detail-form-field full">
                      <label>{t.message}</label>
                      <textarea
                        value={booking.message}
                        onChange={(event) =>
                          setBooking({ ...booking, message: event.target.value })
                        }
                        placeholder={t.messagePlaceholder}
                      />
                    </div>

                  </div>

                  <button type="submit" className="detail-form-submit">
                    <Send size={15} />
                    {t.submitBooking}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* REVIEW MODAL */}

      <AnimatePresence>
        {showReviewForm && (
          <motion.div
            className="detail-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setShowReviewForm(false);
              }
            }}
          >
            <motion.div
              className="detail-modal"
              initial={{ opacity: 0, y: 25, scale: .97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: .97 }}
            >
              <div className="detail-modal-header">
                <div>
                  <h2>{t.writeReview}</h2>
                  <p>{clinic.name}</p>
                </div>

                <button
                  className="detail-modal-close"
                  onClick={() => setShowReviewForm(false)}
                >
                  <X size={17} />
                </button>
              </div>

              {reviewSuccess ? (
                <div className="detail-success">
                  <div className="detail-success-icon">
                    <CheckCircle2 size={32} />
                  </div>

                  <h3>{t.reviewSuccess}</h3>

                  <button
                    className="detail-form-submit"
                    onClick={() => setShowReviewForm(false)}
                  >
                    {t.close}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit}>

                  <div className="detail-form-field">
                    <label>{t.yourName} *</label>
                    <input
                      value={review.name}
                      onChange={(event) =>
                        setReview({ ...review, name: event.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="detail-form-field">
                    <label>{t.yourRating}</label>
                    <select
                      value={review.rating}
                      onChange={(event) =>
                        setReview({ ...review, rating: Number(event.target.value) })
                      }
                    >
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <option value={rating} key={rating}>
                          {rating} / 5
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="detail-form-field">
                    <label>{t.yourReview} *</label>
                    <textarea
                      value={review.text}
                      onChange={(event) =>
                        setReview({ ...review, text: event.target.value })
                      }
                      placeholder={t.reviewPlaceholder}
                      required
                    />
                  </div>

                  <button type="submit" className="detail-form-submit">
                    <Send size={15} />
                    {t.submitReview}
                  </button>

                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
