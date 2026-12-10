
export const initialClinics = [
  {
    id: 1,
    name: "Dentora Premium",
    category: "Premium Dental",
    description: "Современная стоматологическая клиника с премиальным сервисом, цифровой диагностикой и индивидуальным подходом к каждому пациенту.",
    address: "ул. Амира Темура, 15, Ташкент",
    district: "Мирзо-Улугбекский",
    phone: "+998 90 123 45 01",
    email: "info@dentorapremium.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000",
    images: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000",
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000",
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1000"
    ],
    rating: 4.9,
    reviewsCount: 128,
    verified: true,
    popular: true,
    openNow: true,
    distance: 2.1,
    workingHours: "09:00 – 21:00",
    services: [
      { name: "Имплантация", price: 3500000 },
      { name: "Отбеливание", price: 1200000 },
      { name: "Лечение кариеса", price: 450000 },
      { name: "Чистка зубов", price: 550000 }
    ],
    priceFrom: 450000,
    doctors: [
      { name: "Dr. Aziz Karimov", specialty: "Главный стоматолог", experience: "15 лет" },
      { name: "Dr. Madina Aliyeva", specialty: "Ортодонт", experience: "9 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-01-10"
  },
  {
    id: 2,
    name: "White Smile Clinic",
    category: "Cosmetic Dentistry",
    description: "Клиника эстетической стоматологии, специализирующаяся на создании красивой и здоровой улыбки.",
    address: "ул. Шота Руставели, 42, Ташкент",
    district: "Яккасарайский",
    phone: "+998 90 123 45 02",
    email: "hello@whitesmile.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000",
    images: [
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000",
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000"
    ],
    rating: 4.8,
    reviewsCount: 96,
    verified: true,
    popular: true,
    openNow: true,
    distance: 3.4,
    workingHours: "09:00 – 20:00",
    services: [
      { name: "Виниры", price: 2800000 },
      { name: "Отбеливание", price: 1000000 },
      { name: "Эстетическая реставрация", price: 850000 }
    ],
    priceFrom: 850000,
    doctors: [
      { name: "Dr. Kamola Saidova", specialty: "Эстетический стоматолог", experience: "11 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-01-12"
  },
  {
    id: 3,
    name: "OrthoLine",
    category: "Orthodontics",
    description: "Специализированный ортодонтический центр. Брекеты, элайнеры и исправление прикуса.",
    address: "ул. Буюк Ипак Йули, 88, Ташкент",
    district: "Мирзо-Улугбекский",
    phone: "+998 90 123 45 03",
    email: "info@ortholine.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000",
    images: [
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000",
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1000"
    ],
    rating: 4.7,
    reviewsCount: 84,
    verified: true,
    popular: false,
    openNow: true,
    distance: 4.2,
    workingHours: "10:00 – 19:00",
    services: [
      { name: "Металлические брекеты", price: 6500000 },
      { name: "Керамические брекеты", price: 9000000 },
      { name: "Консультация ортодонта", price: 150000 }
    ],
    priceFrom: 150000,
    doctors: [
      { name: "Dr. Sardor Rakhimov", specialty: "Ортодонт", experience: "12 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-01-15"
  },
  {
    id: 4,
    name: "Dental Art Studio",
    category: "Aesthetic Dentistry",
    description: "Авторская стоматология с акцентом на эстетику, комфорт и современные технологии.",
    address: "ул. Мукими, 21, Ташкент",
    district: "Чиланзарский",
    phone: "+998 90 123 45 04",
    email: "studio@dentalart.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000",
    images: [
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000",
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000"
    ],
    rating: 4.6,
    reviewsCount: 72,
    verified: true,
    popular: false,
    openNow: false,
    distance: 5.1,
    workingHours: "09:00 – 18:00",
    services: [
      { name: "Виниры", price: 2500000 },
      { name: "Коронки", price: 1800000 },
      { name: "Реставрация зубов", price: 700000 }
    ],
    priceFrom: 700000,
    doctors: [
      { name: "Dr. Dilshod Umarov", specialty: "Ортопед", experience: "10 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-01-18"
  },
  {
    id: 5,
    name: "Family Dental",
    category: "Family Dentistry",
    description: "Стоматологический центр для всей семьи. Детская и взрослая стоматология.",
    address: "ул. Беруни, 17, Ташкент",
    district: "Алмазарский",
    phone: "+998 90 123 45 05",
    email: "family@dental.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000",
    images: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000",
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000"
    ],
    rating: 4.8,
    reviewsCount: 115,
    verified: true,
    popular: true,
    openNow: true,
    distance: 2.8,
    workingHours: "08:00 – 20:00",
    services: [
      { name: "Детская стоматология", price: 250000 },
      { name: "Лечение кариеса", price: 400000 },
      { name: "Профессиональная чистка", price: 500000 }
    ],
    priceFrom: 250000,
    doctors: [
      { name: "Dr. Nilufar Akhmedova", specialty: "Детский стоматолог", experience: "13 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-01-20"
  },
  {
    id: 6,
    name: "Elite Dental Center",
    category: "Premium Dental",
    description: "Многопрофильный центр с современной диагностикой и комплексным лечением.",
    address: "ул. Афросиаб, 12, Ташкент",
    district: "Мирабадский",
    phone: "+998 90 123 45 06",
    email: "info@elitedental.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000",
    images: [
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000"
    ],
    rating: 4.9,
    reviewsCount: 143,
    verified: true,
    popular: true,
    openNow: true,
    distance: 1.7,
    workingHours: "09:00 – 22:00",
    services: [
      { name: "Имплантация", price: 4000000 },
      { name: "Лечение каналов", price: 650000 },
      { name: "Коронки", price: 2200000 }
    ],
    priceFrom: 650000,
    doctors: [
      { name: "Dr. Bekzod Ismoilov", specialty: "Хирург-имплантолог", experience: "17 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-01-22"
  },
  {
    id: 7,
    name: "NovaDent",
    category: "Modern Dentistry",
    description: "Современные методы диагностики и лечения с использованием цифровых технологий.",
    address: "ул. Шахрисабз, 30, Ташкент",
    district: "Мирабадский",
    phone: "+998 90 123 45 07",
    email: "contact@novadent.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000",
    images: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000"
    ],
    rating: 4.5,
    reviewsCount: 63,
    verified: false,
    popular: false,
    openNow: true,
    distance: 3.2,
    workingHours: "09:00 – 19:00",
    services: [
      { name: "Диагностика", price: 180000 },
      { name: "Лечение кариеса", price: 420000 },
      { name: "Чистка зубов", price: 480000 }
    ],
    priceFrom: 180000,
    doctors: [
      { name: "Dr. Rustam Yusupov", specialty: "Терапевт", experience: "8 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-01-24"
  },
  {
    id: 8,
    name: "Perfect Smile",
    category: "Cosmetic Dentistry",
    description: "Эстетическая стоматология, профессиональное отбеливание и дизайн улыбки.",
    address: "ул. Фархадская, 9, Ташкент",
    district: "Чиланзарский",
    phone: "+998 90 123 45 08",
    email: "hello@perfectsmile.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000",
    images: [
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000"
    ],
    rating: 4.7,
    reviewsCount: 91,
    verified: true,
    popular: true,
    openNow: false,
    distance: 5.8,
    workingHours: "10:00 – 20:00",
    services: [
      { name: "Отбеливание", price: 1100000 },
      { name: "Виниры", price: 2700000 },
      { name: "Реставрация", price: 800000 }
    ],
    priceFrom: 800000,
    doctors: [
      { name: "Dr. Malika Sobirova", specialty: "Эстетический стоматолог", experience: "9 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-01-26"
  },
  {
    id: 9,
    name: "City Dental",
    category: "General Dentistry",
    description: "Удобная городская стоматология с широким спектром основных услуг.",
    address: "ул. Навои, 24, Ташкент",
    district: "Шайхантахурский",
    phone: "+998 90 123 45 09",
    email: "info@citydental.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1000",
    images: [
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1000"
    ],
    rating: 4.4,
    reviewsCount: 54,
    verified: false,
    popular: false,
    openNow: true,
    distance: 4.6,
    workingHours: "08:30 – 19:00",
    services: [
      { name: "Консультация", price: 100000 },
      { name: "Лечение кариеса", price: 380000 },
      { name: "Удаление зуба", price: 350000 }
    ],
    priceFrom: 100000,
    doctors: [
      { name: "Dr. Akmal Tursunov", specialty: "Стоматолог-терапевт", experience: "7 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-01-28"
  },
  {
    id: 10,
    name: "Oral Care",
    category: "Dental Care",
    description: "Профессиональная гигиена, профилактика и комплексное лечение заболеваний зубов.",
    address: "ул. Сайрам, 41, Ташкент",
    district: "Юнусабадский",
    phone: "+998 90 123 45 10",
    email: "care@oralcare.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000",
    images: [
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000"
    ],
    rating: 4.6,
    reviewsCount: 78,
    verified: true,
    popular: false,
    openNow: true,
    distance: 6.1,
    workingHours: "09:00 – 20:00",
    services: [
      { name: "Профессиональная чистка", price: 520000 },
      { name: "Лечение дёсен", price: 450000 },
      { name: "Консультация", price: 120000 }
    ],
    priceFrom: 120000,
    doctors: [
      { name: "Dr. Shahnoza Ergasheva", specialty: "Пародонтолог", experience: "10 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-02-01"
  },
  {
    id: 11,
    name: "Smile Avenue",
    category: "Family Dentistry",
    description: "Семейная клиника с уютной атмосферой и внимательным отношением к пациентам.",
    address: "ул. Абдуллы Кадыри, 19, Ташкент",
    district: "Юнусабадский",
    phone: "+998 90 123 45 11",
    email: "info@smileavenue.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000",
    images: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000"
    ],
    rating: 4.8,
    reviewsCount: 109,
    verified: true,
    popular: true,
    openNow: true,
    distance: 4.9,
    workingHours: "08:00 – 21:00",
    services: [
      { name: "Детская стоматология", price: 280000 },
      { name: "Лечение кариеса", price: 430000 },
      { name: "Чистка зубов", price: 500000 }
    ],
    priceFrom: 280000,
    doctors: [
      { name: "Dr. Aziza Mamatova", specialty: "Детский стоматолог", experience: "12 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-02-03"
  },
  {
    id: 12,
    name: "Implant Expert",
    category: "Implantology",
    description: "Специализированный центр имплантации и хирургической стоматологии.",
    address: "ул. Ойбек, 36, Ташкент",
    district: "Мирабадский",
    phone: "+998 90 123 45 12",
    email: "expert@implant.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000",
    images: [
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000"
    ],
    rating: 4.9,
    reviewsCount: 132,
    verified: true,
    popular: true,
    openNow: false,
    distance: 2.5,
    workingHours: "09:00 – 18:00",
    services: [
      { name: "Имплантация", price: 3800000 },
      { name: "Костная пластика", price: 2500000 },
      { name: "Удаление зуба", price: 450000 }
    ],
    priceFrom: 450000,
    doctors: [
      { name: "Dr. Timur Abdullayev", specialty: "Хирург-имплантолог", experience: "16 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-02-05"
  },
  {
    id: 13,
    name: "Kids Dental World",
    category: "Pediatric Dentistry",
    description: "Детская стоматология с адаптацией маленьких пациентов и комфортной обстановкой.",
    address: "ул. Чингиза Айтматова, 25, Ташкент",
    district: "Юнусабадский",
    phone: "+998 90 123 45 13",
    email: "kids@dentalworld.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000",
    images: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000"
    ],
    rating: 4.7,
    reviewsCount: 87,
    verified: true,
    popular: false,
    openNow: true,
    distance: 7.2,
    workingHours: "09:00 – 19:00",
    services: [
      { name: "Детская консультация", price: 100000 },
      { name: "Лечение молочного зуба", price: 250000 },
      { name: "Профилактика", price: 200000 }
    ],
    priceFrom: 100000,
    doctors: [
      { name: "Dr. Lola Nazarova", specialty: "Детский стоматолог", experience: "14 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-02-07"
  },
  {
    id: 14,
    name: "Dental House",
    category: "General Dentistry",
    description: "Комплексная стоматологическая помощь, диагностика и восстановление зубов.",
    address: "ул. Кичик Бешагач, 11, Ташкент",
    district: "Яккасарайский",
    phone: "+998 90 123 45 14",
    email: "house@dental.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000",
    images: [
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000"
    ],
    rating: 4.5,
    reviewsCount: 61,
    verified: false,
    popular: false,
    openNow: true,
    distance: 3.8,
    workingHours: "09:00 – 20:00",
    services: [
      { name: "Лечение кариеса", price: 400000 },
      { name: "Коронки", price: 1900000 },
      { name: "Удаление зуба", price: 320000 }
    ],
    priceFrom: 320000,
    doctors: [
      { name: "Dr. Farrukh Iskandarov", specialty: "Ортопед", experience: "9 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-02-09"
  },
  {
    id: 15,
    name: "Green Dental",
    category: "Modern Dentistry",
    description: "Клиника с современным оборудованием, комфортными кабинетами и профилактическими программами.",
    address: "ул. Зиёлилар, 7, Ташкент",
    district: "Мирзо-Улугбекский",
    phone: "+998 90 123 45 15",
    email: "green@dental.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1000",
    images: [
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1000"
    ],
    rating: 4.6,
    reviewsCount: 70,
    verified: true,
    popular: false,
    openNow: true,
    distance: 5.3,
    workingHours: "08:30 – 19:30",
    services: [
      { name: "Профессиональная чистка", price: 490000 },
      { name: "Диагностика", price: 150000 },
      { name: "Лечение кариеса", price: 410000 }
    ],
    priceFrom: 150000,
    doctors: [
      { name: "Dr. Mohira Akbarova", specialty: "Стоматолог-терапевт", experience: "8 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-02-11"
  },
  {
    id: 16,
    name: "Royal Dent",
    category: "Premium Dental",
    description: "Премиальный стоматологический центр с индивидуальными планами лечения.",
    address: "ул. Бабура, 55, Ташкент",
    district: "Яккасарайский",
    phone: "+998 90 123 45 16",
    email: "royal@dent.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000",
    images: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000"
    ],
    rating: 4.9,
    reviewsCount: 156,
    verified: true,
    popular: true,
    openNow: true,
    distance: 3.1,
    workingHours: "09:00 – 21:00",
    services: [
      { name: "Имплантация", price: 4200000 },
      { name: "Виниры", price: 3000000 },
      { name: "Отбеливание", price: 1300000 }
    ],
    priceFrom: 1300000,
    doctors: [
      { name: "Dr. Jamshid Rahmonov", specialty: "Главный стоматолог", experience: "18 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-02-13"
  },
  {
    id: 17,
    name: "Smile Point",
    category: "General Dentistry",
    description: "Доступная стоматология для ежедневного ухода и лечения зубов.",
    address: "ул. Фаробий, 62, Ташкент",
    district: "Алмазарский",
    phone: "+998 90 123 45 17",
    email: "point@smile.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000",
    images: [
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000"
    ],
    rating: 4.3,
    reviewsCount: 42,
    verified: false,
    popular: false,
    openNow: false,
    distance: 8.4,
    workingHours: "09:00 – 18:00",
    services: [
      { name: "Консультация", price: 80000 },
      { name: "Лечение кариеса", price: 350000 },
      { name: "Удаление зуба", price: 300000 }
    ],
    priceFrom: 80000,
    doctors: [
      { name: "Dr. Sanjar Qodirov", specialty: "Стоматолог-терапевт", experience: "6 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-02-15"
  },
  {
    id: 18,
    name: "Esthetic Dent",
    category: "Aesthetic Dentistry",
    description: "Эстетическое восстановление зубов, виниры и профессиональный дизайн улыбки.",
    address: "ул. Нукусская, 18, Ташкент",
    district: "Мирабадский",
    phone: "+998 90 123 45 18",
    email: "esthetic@dent.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000",
    images: [
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1000"
    ],
    rating: 4.8,
    reviewsCount: 101,
    verified: true,
    popular: true,
    openNow: true,
    distance: 2.9,
    workingHours: "10:00 – 20:00",
    services: [
      { name: "Виниры", price: 2900000 },
      { name: "Отбеливание", price: 1150000 },
      { name: "Реставрация", price: 900000 }
    ],
    priceFrom: 900000,
    doctors: [
      { name: "Dr. Sevara Karimova", specialty: "Эстетический стоматолог", experience: "12 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-02-17"
  },
  {
    id: 19,
    name: "MedDent Center",
    category: "Medical Dentistry",
    description: "Многопрофильная стоматология с терапевтическим и хирургическим направлениями.",
    address: "ул. Шифокорлар, 6, Ташкент",
    district: "Сергелийский",
    phone: "+998 90 123 45 19",
    email: "med@dentcenter.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1000",
    images: [
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1000"
    ],
    rating: 4.5,
    reviewsCount: 58,
    verified: true,
    popular: false,
    openNow: true,
    distance: 10.2,
    workingHours: "08:00 – 20:00",
    services: [
      { name: "Хирургическая стоматология", price: 600000 },
      { name: "Лечение каналов", price: 700000 },
      { name: "Консультация", price: 120000 }
    ],
    priceFrom: 120000,
    doctors: [
      { name: "Dr. Olimjon Xasanov", specialty: "Стоматолог-хирург", experience: "13 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-02-19"
  },
  {
    id: 20,
    name: "Future Smile",
    category: "Digital Dentistry",
    description: "Цифровая стоматология с современными методами планирования лечения и диагностики.",
    address: "ул. Алишера Навои, 73, Ташкент",
    district: "Шайхантахурский",
    phone: "+998 90 123 45 20",
    email: "future@smile.uz",
    website: "https://example.com",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000",
    images: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1000"
    ],
    rating: 4.7,
    reviewsCount: 89,
    verified: true,
    popular: false,
    openNow: true,
    distance: 4.1,
    workingHours: "09:00 – 20:00",
    services: [
      { name: "Цифровая диагностика", price: 200000 },
      { name: "Имплантация", price: 3900000 },
      { name: "Ортодонтия", price: 6500000 }
    ],
    priceFrom: 200000,
    doctors: [
      { name: "Dr. Umid Shukurov", specialty: "Цифровой стоматолог", experience: "10 лет" }
    ],
    reviewsList: [],
    createdAt: "2026-02-21"
  }
];

export default initialClinics;
