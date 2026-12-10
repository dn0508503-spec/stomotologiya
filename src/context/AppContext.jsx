
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback
} from "react";

import { initialClinics } from "../data/clinics";

const AppContext = createContext(null);

const STORAGE = {
  clinics: "dentora_clinics",
  favorites: "dentora_favorites",
  theme: "dentora_theme",
  language: "dentora_language",
  recentlyViewed: "dentora_recently_viewed",
  appointments: "dentora_appointments",
  reviews: "dentora_reviews",
  activity: "dentora_activity",
  admin: "dentora_admin_session",
  compare: "dentora_compare"
};

const translations = {
  en: {
    brand: "DENTORA",
    tagline: "DISCOVER BETTER DENTAL CARE",
    home: "Home",
    clinics: "Clinics",
    favorites: "Favorites",
    admin: "Admin",
    explore: "Explore Clinics",
    discover: "Discover",
    findCare: "Find Your Perfect Dental Care",
    heroDescription: "Discover trusted dental clinics, compare treatments, explore prices and find the right specialist for your smile.",
    search: "Search clinics...",
    location: "Location",
    service: "Dental service",
    price: "Price",
    rating: "Rating",
    reviews: "Reviews",
    verified: "Verified",
    viewDetails: "View Details",
    learnMore: "Learn More",
    popular: "Popular Clinics",
    featured: "Featured Clinics",
    treatments: "Popular Treatments",
    recommended: "Recommended for You",
    howItWorks: "How DENTORA Works",
    whyUs: "Why Choose DENTORA",
    testimonials: "What Patients Say",
    offers: "Special Offers",
    faq: "Frequently Asked Questions",
    newsletter: "Stay Connected",
    newsletterText: "Get dental care tips and exclusive offers directly in your inbox.",
    subscribe: "Subscribe",
    email: "Email address",
    footerText: "Your trusted destination for discovering quality dental care.",
    allClinics: "All Clinics",
    filters: "Filters",
    clearFilters: "Clear All",
    sortBy: "Sort By",
    highestRated: "Highest Rated",
    lowestPrice: "Lowest Price",
    highestPrice: "Highest Price",
    mostPopular: "Most Popular",
    nearest: "Nearest",
    gridView: "Grid View",
    listView: "List View",
    results: "Results",
    noResults: "No clinics found",
    noResultsText: "Try changing your filters or search terms.",
    resetSearch: "Reset Search",
    save: "Save",
    remove: "Remove",
    compare: "Compare",
    addCompare: "Add to Compare",
    clearCompare: "Clear Comparison",
    appointments: "Appointments",
    bookAppointment: "Book Appointment",
    appointmentRequest: "Appointment Request",
    fullName: "Full Name",
    phone: "Phone Number",
    preferredDate: "Preferred Date",
    preferredTime: "Preferred Time",
    selectService: "Select Service",
    sendRequest: "Send Request",
    cancel: "Cancel",
    confirm: "Confirm",
    close: "Close",
    address: "Address",
    contact: "Contact",
    openingHours: "Opening Hours",
    doctors: "Our Doctors",
    about: "About Clinic",
    gallery: "Gallery",
    patientReviews: "Patient Reviews",
    similarClinics: "Similar Clinics",
    services: "Services",
    startingFrom: "Starting from",
    perVisit: "per visit",
    minutes: "minutes",
    yearsExperience: "years experience",
    favoritesTitle: "Your Favorite Clinics",
    favoritesDescription: "All the clinics you saved in one place.",
    emptyFavorites: "Your favorites list is empty",
    emptyFavoritesText: "Save clinics you like to find them here later.",
    exploreNow: "Explore Clinics",
    dashboard: "Dashboard",
    overview: "Overview",
    management: "Management",
    totalClinics: "Total Clinics",
    totalFavorites: "Total Favorites",
    totalAppointments: "Total Appointments",
    averageRating: "Average Rating",
    totalReviews: "Total Reviews",
    recentActivity: "Recent Activity",
    clinicManagement: "Clinic Management",
    addClinic: "Add Clinic",
    editClinic: "Edit Clinic",
    deleteClinic: "Delete Clinic",
    clinicName: "Clinic Name",
    description: "Description",
    imageUrl: "Image URL",
    minPrice: "Minimum Price",
    maxPrice: "Maximum Price",
    district: "District",
    enterClinicName: "Enter clinic name",
    enterDescription: "Enter description",
    verifiedClinic: "Verified Clinic",
    featuredClinic: "Featured Clinic",
    saveChanges: "Save Changes",
    deleteConfirm: "Are you sure you want to delete this clinic?",
    login: "Login",
    password: "Password",
    signIn: "Sign In",
    logout: "Log Out",
    welcomeBack: "Welcome Back",
    adminAccess: "Administrator Access",
    invalidCredentials: "Invalid username or password.",
    showPassword: "Show Password",
    hidePassword: "Hide Password",
    appointmentsManagement: "Appointments Management",
    patient: "Patient",
    date: "Date",
    time: "Time",
    status: "Status",
    pending: "Pending",
    confirmed: "Confirmed",
    completed: "Completed",
    rejected: "Rejected",
    reviewsManagement: "Reviews Management",
    recentAppointments: "Recent Appointments",
    analytics: "Analytics",
    monthlyAppointments: "Monthly Appointments",
    clinicPerformance: "Clinic Performance",
    activityLog: "Activity Log",
    noActivity: "No recent activity",
    saveSuccess: "Changes saved successfully!",
    deleteSuccess: "Clinic deleted successfully!",
    appointmentSuccess: "Your appointment request has been submitted!",
    favoriteAdded: "Added to favorites",
    favoriteRemoved: "Removed from favorites",
    loginSuccess: "Welcome to the admin dashboard!",
    logoutSuccess: "You have been logged out.",
    fillRequired: "Please fill in all required fields.",
    somethingWrong: "Something went wrong.",
    loading: "Loading...",
    today: "Today",
    yesterday: "Yesterday",
    all: "All",
    searchClinic: "Search clinic",
    searchPatients: "Search patients",
    noAppointments: "No appointments yet",
    noReviews: "No reviews yet",
    settings: "Settings",
    back: "Back",
    next: "Next",
    previous: "Previous",
    pageNotFound: "Page Not Found",
    pageNotFoundText: "The page you're looking for doesn't exist.",
    goHome: "Back to Home",
    compareTitle: "Compare Clinics",
    compareEmpty: "Choose clinics to compare",
    comparePrice: "Starting Price",
    compareRating: "Rating",
    compareReviews: "Reviews",
    compareServices: "Available Services",
    compareLocation: "Location",
    compareVerified: "Verification",
    theme: "Appearance",
    language: "Language",
    darkTheme: "Dark",
    greenTheme: "Green",
    allRights: "All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    support: "Support",
    quickLinks: "Quick Links",
    workingHours: "Working Hours",
    selectLocation: "All Locations",
    allServices: "All Services",
    allRatings: "All Ratings",
    minRating: "Minimum Rating",
    distance: "Distance",
    showMore: "Show More",
    showLess: "Show Less",
    verifiedOnly: "Verified Only",
    clear: "Clear",
    apply: "Apply",
    selectDate: "Select Date",
    selectTime: "Select Time",
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
    noImage: "No image available",
    map: "View Map",
    directions: "Get Directions",
    faqOne: "How do I find a dental clinic?",
    faqOneAnswer: "Use our search and filters to discover clinics by location, service, rating and price.",
    faqTwo: "Are clinics verified?",
    faqTwoAnswer: "Clinics marked with a verification badge have been marked as verified in our demo platform.",
    faqThree: "Can I book an appointment?",
    faqThreeAnswer: "Yes! Open a clinic profile and submit an appointment request using our form.",
    faqFour: "Is DENTORA free?",
    faqFourAnswer: "Browsing and comparing clinics on DENTORA is free.",
    howStepOne: "Search",
    howStepOneText: "Find clinics by location, services and prices.",
    howStepTwo: "Compare",
    howStepTwoText: "Explore ratings, reviews and available treatments.",
    howStepThree: "Book",
    howStepThreeText: "Send an appointment request to your chosen clinic.",
    whyOne: "Verified Information",
    whyOneText: "Explore clinic profiles with clear information.",
    whyTwo: "Easy Comparison",
    whyTwoText: "Compare services, prices and ratings.",
    whyThree: "Patient Focused",
    whyThreeText: "Find care that fits your needs.",
    statsClinics: "Dental Clinics",
    statsPatients: "Patient Reviews",
    statsServices: "Dental Services",
    statsDistricts: "Tashkent Districts",
    offerTitle: "Your Smile Deserves the Best",
    offerText: "Discover trusted professionals and find a treatment that fits your needs.",
    getStarted: "Get Started",
    adminWelcome: "Welcome to DENTORA",
    adminSubtitle: "Manage your dental clinic discovery platform.",
    confirmDelete: "Confirm Deletion",
    noClinics: "No clinics available",
    addFirstClinic: "Add your first clinic to get started.",
    actions: "Actions",
    edit: "Edit",
    delete: "Delete",
    clinic: "Clinic",
    searchByName: "Search by name...",
    priceRange: "Price Range",
    allDistricts: "All Districts",
    viewAll: "View All",
    patientName: "Patient Name",
    bookingStatus: "Booking Status",
    updateStatus: "Update Status",
    recentViewed: "Recently Viewed",
    clearHistory: "Clear History",
    newsletterSuccess: "Thank you for subscribing!",
    alreadySubscribed: "This email is already subscribed.",
    invalidEmail: "Please enter a valid email address.",
    loginPlaceholder: "Enter username",
    passwordPlaceholder: "Enter password",
    website: "Website",
    phoneNumber: "Phone Number",
    reviewsCount: "reviews",
    selectClinic: "Select Clinic",
    selectDistrict: "Select District",
    details: "Details",
    treatmentPrice: "Treatment Price",
    from: "From",
    to: "To",
    monthlyGrowth: "Monthly Growth",
    totalPatients: "Total Patients",
    activeClinics: "Active Clinics",
    quickActions: "Quick Actions",
    createClinic: "Create New Clinic",
    viewAppointments: "View Appointments",
    allAppointments: "All Appointments",
    noData: "No data available",
    clinicAdded: "Clinic added successfully!",
    clinicUpdated: "Clinic updated successfully!",
    appointmentUpdated: "Appointment status updated!",
    reviewDeleted: "Review deleted!",
    deleteReview: "Delete Review",
    activityAdded: "New activity",
    noDescription: "No description provided",
    savedClinics: "Saved Clinics",
    compareLimit: "You can compare up to 3 clinics.",
    appointmentFormInfo: "Our team will contact you to confirm your appointment.",
    disclaimer: "Demo platform. Clinic details and availability should be verified independently."
  },

  ru: {
    brand: "DENTORA",
    tagline: "ОТКРОЙТЕ ЛУЧШУЮ СТОМАТОЛОГИЮ",
    home: "Главная",
    clinics: "Клиники",
    favorites: "Избранное",
    admin: "Админ",
    explore: "Найти клинику",
    discover: "Откройте для себя",
    findCare: "Найдите идеальную стоматологию",
    heroDescription: "Находите проверенные стоматологические клиники, сравнивайте услуги и цены и выбирайте лучших специалистов.",
    search: "Поиск клиник...",
    location: "Расположение",
    service: "Стоматологическая услуга",
    price: "Цена",
    rating: "Рейтинг",
    reviews: "Отзывы",
    verified: "Проверено",
    viewDetails: "Подробнее",
    learnMore: "Узнать больше",
    popular: "Популярные клиники",
    featured: "Рекомендуемые клиники",
    treatments: "Популярные процедуры",
    recommended: "Рекомендуем вам",
    howItWorks: "Как работает DENTORA",
    whyUs: "Почему выбирают DENTORA",
    testimonials: "Отзывы пациентов",
    offers: "Специальные предложения",
    faq: "Часто задаваемые вопросы",
    newsletter: "Будьте на связи",
    newsletterText: "Получайте полезные советы по уходу за зубами и специальные предложения.",
    subscribe: "Подписаться",
    email: "Электронная почта",
    footerText: "Ваш надёжный помощник в поиске качественной стоматологии.",
    allClinics: "Все клиники",
    filters: "Фильтры",
    clearFilters: "Сбросить всё",
    sortBy: "Сортировка",
    highestRated: "С высоким рейтингом",
    lowestPrice: "Сначала дешёвые",
    highestPrice: "Сначала дорогие",
    mostPopular: "Самые популярные",
    nearest: "Ближайшие",
    gridView: "Сетка",
    listView: "Список",
    results: "Результаты",
    noResults: "Клиники не найдены",
    noResultsText: "Попробуйте изменить фильтры или поисковый запрос.",
    resetSearch: "Сбросить поиск",
    save: "Сохранить",
    remove: "Удалить",
    compare: "Сравнить",
    addCompare: "Добавить к сравнению",
    clearCompare: "Очистить сравнение",
    appointments: "Записи",
    bookAppointment: "Записаться",
    appointmentRequest: "Заявка на запись",
    fullName: "Полное имя",
    phone: "Номер телефона",
    preferredDate: "Желаемая дата",
    preferredTime: "Желаемое время",
    selectService: "Выберите услугу",
    sendRequest: "Отправить заявку",
    cancel: "Отмена",
    confirm: "Подтвердить",
    close: "Закрыть",
    address: "Адрес",
    contact: "Контакты",
    openingHours: "Часы работы",
    doctors: "Наши врачи",
    about: "О клинике",
    gallery: "Галерея",
    patientReviews: "Отзывы пациентов",
    similarClinics: "Похожие клиники",
    services: "Услуги",
    startingFrom: "От",
    perVisit: "за посещение",
    minutes: "минут",
    yearsExperience: "лет опыта",
    favoritesTitle: "Ваши любимые клиники",
    favoritesDescription: "Все сохранённые клиники в одном месте.",
    emptyFavorites: "Список избранного пуст",
    emptyFavoritesText: "Сохраняйте понравившиеся клиники, чтобы вернуться к ним позже.",
    exploreNow: "Найти клиники",
    dashboard: "Панель управления",
    overview: "Обзор",
    management: "Управление",
    totalClinics: "Всего клиник",
    totalFavorites: "Всего избранных",
    totalAppointments: "Всего записей",
    averageRating: "Средний рейтинг",
    totalReviews: "Всего отзывов",
    recentActivity: "Последняя активность",
    clinicManagement: "Управление клиниками",
    addClinic: "Добавить клинику",
    editClinic: "Редактировать клинику",
    deleteClinic: "Удалить клинику",
    clinicName: "Название клиники",
    description: "Описание",
    imageUrl: "Ссылка на изображение",
    minPrice: "Минимальная цена",
    maxPrice: "Максимальная цена",
    district: "Район",
    enterClinicName: "Введите название клиники",
    enterDescription: "Введите описание",
    verifiedClinic: "Проверенная клиника",
    featuredClinic: "Рекомендуемая клиника",
    saveChanges: "Сохранить изменения",
    deleteConfirm: "Вы уверены, что хотите удалить эту клинику?",
    login: "Войти",
    password: "Пароль",
    signIn: "Войти в систему",
    logout: "Выйти",
    welcomeBack: "С возвращением",
    adminAccess: "Доступ администратора",
    invalidCredentials: "Неверный логин или пароль.",
    showPassword: "Показать пароль",
    hidePassword: "Скрыть пароль",
    appointmentsManagement: "Управление записями",
    patient: "Пациент",
    date: "Дата",
    time: "Время",
    status: "Статус",
    pending: "Ожидает",
    confirmed: "Подтверждена",
    completed: "Завершена",
    rejected: "Отклонена",
    reviewsManagement: "Управление отзывами",
    recentAppointments: "Последние записи",
    analytics: "Аналитика",
    monthlyAppointments: "Записи по месяцам",
    clinicPerformance: "Эффективность клиник",
    activityLog: "Журнал активности",
    noActivity: "Нет недавней активности",
    saveSuccess: "Изменения успешно сохранены!",
    deleteSuccess: "Клиника успешно удалена!",
    appointmentSuccess: "Ваша заявка на запись отправлена!",
    favoriteAdded: "Добавлено в избранное",
    favoriteRemoved: "Удалено из избранного",
    loginSuccess: "Добро пожаловать в панель управления!",
    logoutSuccess: "Вы вышли из системы.",
    fillRequired: "Заполните все обязательные поля.",
    somethingWrong: "Что-то пошло не так.",
    loading: "Загрузка...",
    today: "Сегодня",
    yesterday: "Вчера",
    all: "Все",
    searchClinic: "Поиск клиники",
    searchPatients: "Поиск пациентов",
    noAppointments: "Записей пока нет",
    noReviews: "Отзывов пока нет",
    settings: "Настройки",
    back: "Назад",
    next: "Далее",
    previous: "Назад",
    pageNotFound: "Страница не найдена",
    pageNotFoundText: "Страница, которую вы ищете, не существует.",
    goHome: "На главную",
    compareTitle: "Сравнение клиник",
    compareEmpty: "Выберите клиники для сравнения",
    comparePrice: "Начальная цена",
    compareRating: "Рейтинг",
    compareReviews: "Отзывы",
    compareServices: "Доступные услуги",
    compareLocation: "Расположение",
    compareVerified: "Проверка",
    theme: "Оформление",
    language: "Язык",
    darkTheme: "Тёмная",
    greenTheme: "Зелёная",
    allRights: "Все права защищены.",
    privacy: "Конфиденциальность",
    terms: "Условия использования",
    support: "Поддержка",
    quickLinks: "Быстрые ссылки",
    workingHours: "Часы работы",
    selectLocation: "Все районы",
    allServices: "Все услуги",
    allRatings: "Все рейтинги",
    minRating: "Минимальный рейтинг",
    distance: "Расстояние",
    showMore: "Показать ещё",
    showLess: "Скрыть",
    verifiedOnly: "Только проверенные",
    clear: "Очистить",
    apply: "Применить",
    selectDate: "Выберите дату",
    selectTime: "Выберите время",
    morning: "Утро",
    afternoon: "День",
    evening: "Вечер",
    noImage: "Изображение отсутствует",
    map: "Посмотреть карту",
    directions: "Маршрут",
    faqOne: "Как найти стоматологическую клинику?",
    faqOneAnswer: "Используйте поиск и фильтры, чтобы найти клиники по району, услугам, рейтингу и цене.",
    faqTwo: "Клиники проверены?",
    faqTwoAnswer: "Значок проверки означает, что клиника отмечена как проверенная на нашей демо-платформе.",
    faqThree: "Можно ли записаться на приём?",
    faqThreeAnswer: "Да! Откройте профиль клиники и отправьте заявку через форму записи.",
    faqFour: "DENTORA бесплатна?",
    faqFourAnswer: "Поиск и сравнение клиник на DENTORA бесплатны.",
    howStepOne: "Поиск",
    howStepOneText: "Найдите клиники по району, услугам и ценам.",
    howStepTwo: "Сравнение",
    howStepTwoText: "Изучите рейтинги, отзывы и доступные процедуры.",
    howStepThree: "Запись",
    howStepThreeText: "Отправьте заявку в выбранную клинику.",
    whyOne: "Проверенная информация",
    whyOneText: "Изучайте профили клиник с понятной информацией.",
    whyTwo: "Удобное сравнение",
    whyTwoText: "Сравнивайте услуги, цены и рейтинги.",
    whyThree: "Забота о пациентах",
    whyThreeText: "Найдите подходящую стоматологическую помощь.",
    statsClinics: "Стоматологических клиник",
    statsPatients: "Отзывов пациентов",
    statsServices: "Стоматологических услуг",
    statsDistricts: "Районов Ташкента",
    offerTitle: "Ваша улыбка заслуживает лучшего",
    offerText: "Откройте для себя профессионалов и найдите подходящее лечение.",
    getStarted: "Начать",
    adminWelcome: "Добро пожаловать в DENTORA",
    adminSubtitle: "Управляйте платформой поиска стоматологических клиник.",
    confirmDelete: "Подтвердить удаление",
    noClinics: "Клиник пока нет",
    addFirstClinic: "Добавьте первую клинику, чтобы начать.",
    actions: "Действия",
    edit: "Изменить",
    delete: "Удалить",
    clinic: "Клиника",
    searchByName: "Поиск по названию...",
    priceRange: "Диапазон цен",
    allDistricts: "Все районы",
    viewAll: "Посмотреть все",
    patientName: "Имя пациента",
    bookingStatus: "Статус записи",
    updateStatus: "Обновить статус",
    recentViewed: "Недавно просмотренные",
    clearHistory: "Очистить историю",
    newsletterSuccess: "Спасибо за подписку!",
    alreadySubscribed: "Этот адрес уже подписан.",
    invalidEmail: "Введите корректный адрес электронной почты.",
    loginPlaceholder: "Введите логин",
    passwordPlaceholder: "Введите пароль",
    website: "Веб-сайт",
    phoneNumber: "Номер телефона",
    reviewsCount: "отзывов",
    selectClinic: "Выберите клинику",
    selectDistrict: "Выберите район",
    details: "Подробнее",
    treatmentPrice: "Стоимость лечения",
    from: "От",
    to: "До",
    monthlyGrowth: "Рост за месяц",
    totalPatients: "Всего пациентов",
    activeClinics: "Активные клиники",
    quickActions: "Быстрые действия",
    createClinic: "Создать клинику",
    viewAppointments: "Посмотреть записи",
    allAppointments: "Все записи",
    noData: "Нет данных",
    clinicAdded: "Клиника успешно добавлена!",
    clinicUpdated: "Клиника успешно обновлена!",
    appointmentUpdated: "Статус записи обновлён!",
    reviewDeleted: "Отзыв удалён!",
    deleteReview: "Удалить отзыв",
    activityAdded: "Новое действие",
    noDescription: "Описание не указано",
    savedClinics: "Сохранённые клиники",
    compareLimit: "Можно сравнить максимум 3 клиники.",
    appointmentFormInfo: "Наша команда свяжется с вами для подтверждения записи.",
    disclaimer: "Демонстрационная платформа. Информацию о клиниках и доступности необходимо проверять самостоятельно."
  },

  uz: {
    brand: "DENTORA",
    tagline: "ENG YAXSHI STOMATOLOGIYANI TOPING",
    home: "Bosh sahifa",
    clinics: "Klinikalar",
    favorites: "Sevimlilar",
    admin: "Admin",
    explore: "Klinikalarni ko'rish",
    discover: "Kashf eting",
    findCare: "O'zingizga mos stomatologiyani toping",
    heroDescription: "Ishonchli stomatologiya klinikalarini toping, xizmatlar va narxlarni solishtiring hamda eng yaxshi mutaxassislarni tanlang.",
    search: "Klinikalarni qidirish...",
    location: "Joylashuv",
    service: "Stomatologik xizmat",
    price: "Narx",
    rating: "Reyting",
    reviews: "Sharhlar",
    verified: "Tasdiqlangan",
    viewDetails: "Batafsil",
    learnMore: "Batafsil ma'lumot",
    popular: "Mashhur klinikalar",
    featured: "Tavsiya etilgan klinikalar",
    treatments: "Mashhur muolajalar",
    recommended: "Siz uchun tavsiyalar",
    howItWorks: "DENTORA qanday ishlaydi",
    whyUs: "Nega DENTORA?",
    testimonials: "Bemorlar fikri",
    offers: "Maxsus takliflar",
    faq: "Ko'p so'raladigan savollar",
    newsletter: "Biz bilan aloqada bo'ling",
    newsletterText: "Tish parvarishi bo'yicha maslahatlar va maxsus takliflarni oling.",
    subscribe: "Obuna bo'lish",
    email: "Elektron pochta",
    footerText: "Sifatli stomatologik xizmatlarni topishda ishonchli hamkoringiz.",
    allClinics: "Barcha klinikalar",
    filters: "Filtrlar",
    clearFilters: "Hammasini tozalash",
    sortBy: "Saralash",
    highestRated: "Eng yuqori reyting",
    lowestPrice: "Eng arzon",
    highestPrice: "Eng qimmat",
    mostPopular: "Eng mashhur",
    nearest: "Eng yaqin",
    gridView: "Katak ko'rinishi",
    listView: "Ro'yxat ko'rinishi",
    results: "Natijalar",
    noResults: "Klinikalar topilmadi",
    noResultsText: "Filtrlarni yoki qidiruv so'zlarini o'zgartirib ko'ring.",
    resetSearch: "Qidiruvni tozalash",
    save: "Saqlash",
    remove: "O'chirish",
    compare: "Solishtirish",
    addCompare: "Solishtirishga qo'shish",
    clearCompare: "Solishtirishni tozalash",
    appointments: "Qabullar",
    bookAppointment: "Qabulga yozilish",
    appointmentRequest: "Qabul uchun ariza",
    fullName: "To'liq ism",
    phone: "Telefon raqami",
    preferredDate: "Istalgan sana",
    preferredTime: "Istalgan vaqt",
    selectService: "Xizmatni tanlang",
    sendRequest: "Ariza yuborish",
    cancel: "Bekor qilish",
    confirm: "Tasdiqlash",
    close: "Yopish",
    address: "Manzil",
    contact: "Aloqa",
    openingHours: "Ish vaqti",
    doctors: "Shifokorlarimiz",
    about: "Klinika haqida",
    gallery: "Galereya",
    patientReviews: "Bemorlar sharhlari",
    similarClinics: "O'xshash klinikalar",
    services: "Xizmatlar",
    startingFrom: "Boshlang'ich narx",
    perVisit: "bir tashrif uchun",
    minutes: "daqiqa",
    yearsExperience: "yillik tajriba",
    favoritesTitle: "Sevimli klinikalaringiz",
    favoritesDescription: "Saqlangan barcha klinikalar bir joyda.",
    emptyFavorites: "Sevimlilar ro'yxati bo'sh",
    emptyFavoritesText: "Keyinroq topish uchun yoqqan klinikalaringizni saqlang.",
    exploreNow: "Klinikalarni ko'rish",
    dashboard: "Boshqaruv paneli",
    overview: "Umumiy ko'rinish",
    management: "Boshqaruv",
    totalClinics: "Jami klinikalar",
    totalFavorites: "Jami sevimlilar",
    totalAppointments: "Jami qabullar",
    averageRating: "O'rtacha reyting",
    totalReviews: "Jami sharhlar",
    recentActivity: "So'nggi faollik",
    clinicManagement: "Klinikalarni boshqarish",
    addClinic: "Klinika qo'shish",
    editClinic: "Klinikani tahrirlash",
    deleteClinic: "Klinikani o'chirish",
    clinicName: "Klinika nomi",
    description: "Tavsif",
    imageUrl: "Rasm havolasi",
    minPrice: "Minimal narx",
    maxPrice: "Maksimal narx",
    district: "Tuman",
    enterClinicName: "Klinika nomini kiriting",
    enterDescription: "Tavsifni kiriting",
    verifiedClinic: "Tasdiqlangan klinika",
    featuredClinic: "Tavsiya etilgan klinika",
    saveChanges: "O'zgarishlarni saqlash",
    deleteConfirm: "Ushbu klinikani o'chirishni xohlaysizmi?",
    login: "Kirish",
    password: "Parol",
    signIn: "Tizimga kirish",
    logout: "Chiqish",
    welcomeBack: "Xush kelibsiz",
    adminAccess: "Administrator kirishi",
    invalidCredentials: "Login yoki parol noto'g'ri.",
    showPassword: "Parolni ko'rsatish",
    hidePassword: "Parolni yashirish",
    appointmentsManagement: "Qabullarni boshqarish",
    patient: "Bemor",
    date: "Sana",
    time: "Vaqt",
    status: "Holat",
    pending: "Kutilmoqda",
    confirmed: "Tasdiqlangan",
    completed: "Yakunlangan",
    rejected: "Rad etilgan",
    reviewsManagement: "Sharhlarni boshqarish",
    recentAppointments: "So'nggi qabullar",
    analytics: "Tahlillar",
    monthlyAppointments: "Oylik qabullar",
    clinicPerformance: "Klinikalar samaradorligi",
    activityLog: "Faollik tarixi",
    noActivity: "So'nggi faollik yo'q",
    saveSuccess: "O'zgarishlar muvaffaqiyatli saqlandi!",
    deleteSuccess: "Klinika muvaffaqiyatli o'chirildi!",
    appointmentSuccess: "Qabul uchun arizangiz yuborildi!",
    favoriteAdded: "Sevimlilarga qo'shildi",
    favoriteRemoved: "Sevimlilardan olib tashlandi",
    loginSuccess: "Boshqaruv paneliga xush kelibsiz!",
    logoutSuccess: "Tizimdan chiqdingiz.",
    fillRequired: "Barcha majburiy maydonlarni to'ldiring.",
    somethingWrong: "Xatolik yuz berdi.",
    loading: "Yuklanmoqda...",
    today: "Bugun",
    yesterday: "Kecha",
    all: "Barchasi",
    searchClinic: "Klinikani qidirish",
    searchPatients: "Bemorlarni qidirish",
    noAppointments: "Hozircha qabullar yo'q",
    noReviews: "Hozircha sharhlar yo'q",
    settings: "Sozlamalar",
    back: "Orqaga",
    next: "Keyingi",
    previous: "Oldingi",
    pageNotFound: "Sahifa topilmadi",
    pageNotFoundText: "Siz izlayotgan sahifa mavjud emas.",
    goHome: "Bosh sahifaga",
    compareTitle: "Klinikalarni solishtirish",
    compareEmpty: "Solishtirish uchun klinikalarni tanlang",
    comparePrice: "Boshlang'ich narx",
    compareRating: "Reyting",
    compareReviews: "Sharhlar",
    compareServices: "Mavjud xizmatlar",
    compareLocation: "Joylashuv",
    compareVerified: "Tasdiqlash",
    theme: "Ko'rinish",
    language: "Til",
    darkTheme: "Qorong'i",
    greenTheme: "Yashil",
    allRights: "Barcha huquqlar himoyalangan.",
    privacy: "Maxfiylik siyosati",
    terms: "Foydalanish shartlari",
    support: "Yordam",
    quickLinks: "Tezkor havolalar",
    workingHours: "Ish vaqti",
    selectLocation: "Barcha hududlar",
    allServices: "Barcha xizmatlar",
    allRatings: "Barcha reytinglar",
    minRating: "Minimal reyting",
    distance: "Masofa",
    showMore: "Ko'proq ko'rsatish",
    showLess: "Kamroq ko'rsatish",
    verifiedOnly: "Faqat tasdiqlangan",
    clear: "Tozalash",
    apply: "Qo'llash",
    selectDate: "Sanani tanlang",
    selectTime: "Vaqtni tanlang",
    morning: "Ertalab",
    afternoon: "Kunduzi",
    evening: "Kechqurun",
    noImage: "Rasm mavjud emas",
    map: "Xaritada ko'rish",
    directions: "Yo'nalish olish",
    faqOne: "Stomatologiya klinikasini qanday topaman?",
    faqOneAnswer: "Hudud, xizmat, reyting va narx bo'yicha klinikalarni topish uchun qidiruv va filtrlardan foydalaning.",
    faqTwo: "Klinikalar tasdiqlanganmi?",
    faqTwoAnswer: "Tasdiqlash belgisi klinika demo platformamizda tasdiqlangan deb belgilanganini bildiradi.",
    faqThree: "Qabulga yozilish mumkinmi?",
    faqThreeAnswer: "Ha! Klinika profilini oching va qabul shakli orqali ariza yuboring.",
    faqFour: "DENTORA bepulmi?",
    faqFourAnswer: "DENTORA orqali klinikalarni ko'rish va solishtirish bepul.",
    howStepOne: "Qidirish",
    howStepOneText: "Hudud, xizmat va narx bo'yicha klinikalarni toping.",
    howStepTwo: "Solishtirish",
    howStepTwoText: "Reytinglar, sharhlar va xizmatlarni o'rganing.",
    howStepThree: "Yozilish",
    howStepThreeText: "Tanlangan klinikaga qabul so'rovini yuboring.",
    whyOne: "Ishonchli ma'lumot",
    whyOneText: "Klinikalar haqidagi ma'lumotlarni o'rganing.",
    whyTwo: "Oson solishtirish",
    whyTwoText: "Xizmatlar, narxlar va reytinglarni solishtiring.",
    whyThree: "Bemorlar uchun",
    whyThreeText: "O'zingizga mos stomatologik xizmatni toping.",
    statsClinics: "Stomatologiya klinikalari",
    statsPatients: "Bemorlar sharhlari",
    statsServices: "Stomatologik xizmatlar",
    statsDistricts: "Toshkent tumanlari",
    offerTitle: "Tabassumingiz eng yaxshisiga loyiq",
    offerText: "Mutaxassislarni toping va o'zingizga mos davolash usulini tanlang.",
    getStarted: "Boshlash",
    adminWelcome: "DENTORA'ga xush kelibsiz",
    adminSubtitle: "Stomatologiya klinikalari platformasini boshqaring.",
    confirmDelete: "O'chirishni tasdiqlash",
    noClinics: "Klinikalar mavjud emas",
    addFirstClinic: "Boshlash uchun birinchi klinikani qo'shing.",
    actions: "Amallar",
    edit: "Tahrirlash",
    delete: "O'chirish",
    clinic: "Klinika",
    searchByName: "Nomi bo'yicha qidirish...",
    priceRange: "Narx oralig'i",
    allDistricts: "Barcha tumanlar",
    viewAll: "Barchasini ko'rish",
    patientName: "Bemor ismi",
    bookingStatus: "Qabul holati",
    updateStatus: "Holatni yangilash",
    recentViewed: "Yaqinda ko'rilgan",
    clearHistory: "Tarixni tozalash",
    newsletterSuccess: "Obuna bo'lganingiz uchun rahmat!",
    alreadySubscribed: "Bu email allaqachon obuna bo'lgan.",
    invalidEmail: "To'g'ri email manzilini kiriting.",
    loginPlaceholder: "Loginni kiriting",
    passwordPlaceholder: "Parolni kiriting",
    website: "Veb-sayt",
    phoneNumber: "Telefon raqami",
    reviewsCount: "sharh",
    selectClinic: "Klinikani tanlang",
    selectDistrict: "Tumanni tanlang",
    details: "Batafsil",
    treatmentPrice: "Davolash narxi",
    from: "Dan",
    to: "Gacha",
    monthlyGrowth: "Oylik o'sish",
    totalPatients: "Jami bemorlar",
    activeClinics: "Faol klinikalar",
    quickActions: "Tezkor amallar",
    createClinic: "Yangi klinika yaratish",
    viewAppointments: "Qabullarni ko'rish",
    allAppointments: "Barcha qabullar",
    noData: "Ma'lumot mavjud emas",
    clinicAdded: "Klinika muvaffaqiyatli qo'shildi!",
    clinicUpdated: "Klinika muvaffaqiyatli yangilandi!",
    appointmentUpdated: "Qabul holati yangilandi!",
    reviewDeleted: "Sharh o'chirildi!",
    deleteReview: "Sharhni o'chirish",
    activityAdded: "Yangi faollik",
    noDescription: "Tavsif kiritilmagan",
    savedClinics: "Saqlangan klinikalar",
    compareLimit: "Maksimal 3 ta klinikani solishtirish mumkin.",
    appointmentFormInfo: "Jamoamiz qabulni tasdiqlash uchun siz bilan bog'lanadi.",
    disclaimer: "Demo platforma. Klinika ma'lumotlari va mavjudligini mustaqil tekshiring."
  }
};

const safeRead = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const safeWrite = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("DENTORA storage error:", error);
  }
};

const createId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export function AppProvider({ children }) {
  const [clinics, setClinics] = useState(() =>
    safeRead(STORAGE.clinics, initialClinics)
  );

  const [favorites, setFavorites] = useState(() =>
    safeRead(STORAGE.favorites, [])
  );

  const [theme, setTheme] = useState(() =>
    localStorage.getItem(STORAGE.theme) || "dark"
  );

  const [language, setLanguage] = useState(() =>
    localStorage.getItem(STORAGE.language) || "en"
  );

  const [recentlyViewed, setRecentlyViewed] = useState(() =>
    safeRead(STORAGE.recentlyViewed, [])
  );

  const [appointments, setAppointments] = useState(() =>
    safeRead(STORAGE.appointments, [])
  );

  const [reviews, setReviews] = useState(() =>
    safeRead(STORAGE.reviews, [])
  );

  const [activity, setActivity] = useState(() =>
    safeRead(STORAGE.activity, [])
  );

  const [compareList, setCompareList] = useState(() =>
    safeRead(STORAGE.compare, [])
  );

  const [isAdmin, setIsAdmin] = useState(() =>
    localStorage.getItem(STORAGE.admin) === "true"
  );

  const [notifications, setNotifications] = useState([]);

  const t = useCallback(
    (key) => translations[language]?.[key] || translations.en[key] || key,
    [language]
  );

  const notify = useCallback((message, type = "success") => {
    const id = createId();

    setNotifications((previous) => [
      ...previous,
      { id, message, type, createdAt: Date.now() }
    ]);

    return id;
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }, []);

  const addActivity = useCallback((message, type = "info") => {
    setActivity((previous) => [
      {
        id: createId(),
        message,
        type,
        date: new Date().toISOString()
      },
      ...previous
    ].slice(0, 50));
  }, []);

  useEffect(() => {
    safeWrite(STORAGE.clinics, clinics);
  }, [clinics]);

  useEffect(() => {
    safeWrite(STORAGE.favorites, favorites);
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE.theme, theme);
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = "dark";
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE.language, language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    safeWrite(STORAGE.recentlyViewed, recentlyViewed);
  }, [recentlyViewed]);

  useEffect(() => {
    safeWrite(STORAGE.appointments, appointments);
  }, [appointments]);

  useEffect(() => {
    safeWrite(STORAGE.reviews, reviews);
  }, [reviews]);

  useEffect(() => {
    safeWrite(STORAGE.activity, activity);
  }, [activity]);

  useEffect(() => {
    safeWrite(STORAGE.compare, compareList);
  }, [compareList]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setNotifications((previous) =>
        previous.filter(
          (notification) =>
            Date.now() - notification.createdAt < 5000
        )
      );
    }, 5000);

    return () => clearTimeout(timer);
  }, [notifications]);

  const toggleTheme = useCallback(() => {
    setTheme((previous) =>
      previous === "dark" ? "green" : "dark"
    );
  }, []);

  const changeTheme = useCallback((value) => {
    if (value === "dark" || value === "green") {
      setTheme(value);
    }
  }, []);

  const changeLanguage = useCallback((value) => {
    if (["en", "ru", "uz"].includes(value)) {
      setLanguage(value);
    }
  }, []);

  const toggleFavorite = useCallback((clinicId) => {
    setFavorites((previous) => {
      const exists = previous.includes(clinicId);

      return exists
        ? previous.filter((id) => id !== clinicId)
        : [...previous, clinicId];
    });
  }, []);

  const isFavorite = useCallback(
    (clinicId) => favorites.includes(clinicId),
    [favorites]
  );

  const addRecentlyViewed = useCallback((clinicId) => {
    setRecentlyViewed((previous) => [
      clinicId,
      ...previous.filter((id) => id !== clinicId)
    ].slice(0, 10));
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    setRecentlyViewed([]);
  }, []);

  const toggleCompare = useCallback((clinicId) => {
    setCompareList((previous) => {
      if (previous.includes(clinicId)) {
        return previous.filter((id) => id !== clinicId);
      }

      if (previous.length >= 3) {
        notify(t("compareLimit"), "warning");
        return previous;
      }

      return [...previous, clinicId];
    });
  }, [notify, t]);

  const clearCompare = useCallback(() => {
    setCompareList([]);
  }, []);

  const addClinic = useCallback((clinicData) => {
    const newClinic = {
      ...clinicData,
      id: createId(),
      reviews: Number(clinicData.reviews || 0),
      rating: Number(clinicData.rating || 0),
      price: Number(clinicData.price || 0),
      maxPrice: Number(clinicData.maxPrice || 0),
      verified: Boolean(clinicData.verified),
      popular: Boolean(clinicData.popular),
      featured: Boolean(clinicData.featured),
      services: Array.isArray(clinicData.services)
        ? clinicData.services
        : [],
      doctors: Array.isArray(clinicData.doctors)
        ? clinicData.doctors
        : [],
      reviewsList: [],
      gallery: clinicData.gallery?.length
        ? clinicData.gallery
        : [clinicData.image].filter(Boolean)
    };

    setClinics((previous) => [newClinic, ...previous]);

    addActivity(`New clinic added: ${newClinic.name}`, "success");
    notify(t("clinicAdded"), "success");

    return newClinic;
  }, [addActivity, notify, t]);

  const updateClinic = useCallback((clinicId, updates) => {
    setClinics((previous) =>
      previous.map((clinic) =>
        String(clinic.id) === String(clinicId)
          ? {
              ...clinic,
              ...updates,
              rating: Number(updates.rating ?? clinic.rating),
              reviews: Number(updates.reviews ?? clinic.reviews),
              price: Number(updates.price ?? clinic.price),
              maxPrice: Number(updates.maxPrice ?? clinic.maxPrice)
            }
          : clinic
      )
    );

    addActivity(`Clinic updated: ${updates.name || clinicId}`, "info");
    notify(t("clinicUpdated"), "success");
  }, [addActivity, notify, t]);

  const deleteClinic = useCallback((clinicId) => {
    const clinic = clinics.find(
      (item) => String(item.id) === String(clinicId)
    );

    setClinics((previous) =>
      previous.filter(
        (item) => String(item.id) !== String(clinicId)
      )
    );

    setFavorites((previous) =>
      previous.filter((id) => String(id) !== String(clinicId))
    );

    setCompareList((previous) =>
      previous.filter((id) => String(id) !== String(clinicId))
    );

    setRecentlyViewed((previous) =>
      previous.filter((id) => String(id) !== String(clinicId))
    );

    addActivity(`Clinic deleted: ${clinic?.name || clinicId}`, "danger");
    notify(t("deleteSuccess"), "success");
  }, [clinics, addActivity, notify, t]);

  const addAppointment = useCallback((appointmentData) => {
    const appointment = {
      id: createId(),
      ...appointmentData,
      status: "pending",
      createdAt: new Date().toISOString()
    };

    setAppointments((previous) => [
      appointment,
      ...previous
    ]);

    addActivity(
      `New appointment request from ${appointment.fullName}`,
      "success"
    );

    notify(t("appointmentSuccess"), "success");

    return appointment;
  }, [addActivity, notify, t]);

  const updateAppointmentStatus = useCallback((appointmentId, status) => {
    const allowedStatuses = [
      "pending",
      "confirmed",
      "completed",
      "rejected"
    ];

    if (!allowedStatuses.includes(status)) return;

    setAppointments((previous) =>
      previous.map((appointment) =>
        appointment.id === appointmentId
          ? { ...appointment, status }
          : appointment
      )
    );

    addActivity(`Appointment status changed to ${status}`, "info");
    notify(t("appointmentUpdated"), "success");
  }, [addActivity, notify, t]);

  const deleteAppointment = useCallback((appointmentId) => {
    setAppointments((previous) =>
      previous.filter((item) => item.id !== appointmentId)
    );

    addActivity("Appointment deleted", "danger");
  }, [addActivity]);

  const addReview = useCallback((clinicId, reviewData) => {
    const review = {
      id: createId(),
      clinicId,
      ...reviewData,
      date: new Date().toISOString()
    };

    setReviews((previous) => [review, ...previous]);

    setClinics((previous) =>
      previous.map((clinic) => {
        if (String(clinic.id) !== String(clinicId)) {
          return clinic;
        }

        const newCount = Number(clinic.reviews || 0) + 1;
        const newRating =
          (
            (
              Number(clinic.rating || 0) *
                Number(clinic.reviews || 0) +
              Number(review.rating)
            ) / newCount
          );

        return {
          ...clinic,
          reviews: newCount,
          rating: Number(newRating.toFixed(1)),
          reviewsList: [
            review,
            ...(clinic.reviewsList || [])
          ]
        };
      })
    );

    addActivity(`New review for clinic ${clinicId}`, "success");
    notify("Review submitted successfully!", "success");

    return review;
  }, [addActivity, notify]);

  const deleteReview = useCallback((reviewId) => {
    setReviews((previous) =>
      previous.filter((review) => review.id !== reviewId)
    );

    setClinics((previous) =>
      previous.map((clinic) => ({
        ...clinic,
        reviewsList: (clinic.reviewsList || []).filter(
          (review) => review.id !== reviewId
        )
      }))
    );

    notify(t("reviewDeleted"), "success");
  }, [notify, t]);

  const login = useCallback((username, password) => {
    if (username === "salom" && password === "0000") {
      setIsAdmin(true);
      localStorage.setItem(STORAGE.admin, "true");
      addActivity("Administrator logged in", "success");
      notify(t("loginSuccess"), "success");
      return true;
    }

    notify(t("invalidCredentials"), "error");
    return false;
  }, [addActivity, notify, t]);

  const logout = useCallback(() => {
    setIsAdmin(false);
    localStorage.removeItem(STORAGE.admin);
    notify(t("logoutSuccess"), "info");
  }, [notify, t]);

  const getClinic = useCallback(
    (id) => clinics.find(
      (clinic) => String(clinic.id) === String(id)
    ),
    [clinics]
  );

  const getFavoriteClinics = useMemo(
    () => clinics.filter((clinic) =>
      favorites.some(
        (id) => String(id) === String(clinic.id)
      )
    ),
    [clinics, favorites]
  );

  const getComparedClinics = useMemo(
    () => clinics.filter((clinic) =>
      compareList.some(
        (id) => String(id) === String(clinic.id)
      )
    ),
    [clinics, compareList]
  );

  const getRecentlyViewedClinics = useMemo(
    () => recentlyViewed
      .map((id) => getClinic(id))
      .filter(Boolean),
    [recentlyViewed, getClinic]
  );

  const stats = useMemo(() => {
    const totalReviews = clinics.reduce(
      (sum, clinic) => sum + Number(clinic.reviews || 0),
      0
    );

    const averageRating = clinics.length
      ? clinics.reduce(
          (sum, clinic) => sum + Number(clinic.rating || 0),
          0
        ) / clinics.length
      : 0;

    return {
      totalClinics: clinics.length,
      totalFavorites: favorites.length,
      totalAppointments: appointments.length,
      averageRating: averageRating.toFixed(1),
      totalReviews,
      verifiedClinics: clinics.filter(
        (clinic) => clinic.verified
      ).length,
      pendingAppointments: appointments.filter(
        (appointment) => appointment.status === "pending"
      ).length,
      completedAppointments: appointments.filter(
        (appointment) => appointment.status === "completed"
      ).length
    };
  }, [clinics, favorites, appointments]);

  const value = {
    clinics,
    setClinics,
    favorites,
    theme,
    language,
    recentlyViewed,
    appointments,
    reviews,
    activity,
    compareList,
    isAdmin,
    notifications,
    t,
    notify,
    removeNotification,
    addActivity,
    toggleTheme,
    changeTheme,
    changeLanguage,
    setTheme,
    setLanguage,
    toggleFavorite,
    isFavorite,
    addRecentlyViewed,
    clearRecentlyViewed,
    toggleCompare,
    clearCompare,
    addClinic,
    updateClinic,
    deleteClinic,
    addAppointment,
    updateAppointmentStatus,
    deleteAppointment,
    addReview,
    deleteReview,
    login,
    logout,
    getClinic,
    getFavoriteClinics,
    getComparedClinics,
    getRecentlyViewedClinics,
    stats
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error(
      "useApp must be used inside an AppProvider"
    );
  }

  return context;
}

export default AppContext;
