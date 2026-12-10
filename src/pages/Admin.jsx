
import React, { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import {
  LayoutDashboard,
  Building2,
  Heart,
  Star,
  Search,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  LockKeyhole,
  Eye,
  EyeOff,
  X,
  Save,
  ImagePlus,
  MapPin,
  TrendingUp,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

const fmt = (value) =>
  new Intl.NumberFormat("ru-RU").format(Number(value) || 0);

const EMPTY = {
  name: "",
  address: "",
  district: "",
  description: "",
  image: "",
  phone: "",
  email: "",
  website: "",
  priceFrom: 0,
  maxPrice: 0,
  rating: 4.5,
  reviews: 0,
  verified: false,
  popular: false,
  featured: false,
  services: [],
  workingHours: "09:00 - 20:00",
  lat: 41.3111,
  lng: 69.2797
};

export default function Admin() {
  const {
    clinics = [],
    favorites = [],
    isAdmin,
    login,
    logout,
    addClinic,
    updateClinic,
    deleteClinic,
    notify,
    addActivity
  } = useApp();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [form, setForm] = useState(null);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);

  const total = clinics.length;

  const avgRating = total
    ? clinics.reduce((sum, clinic) => sum + Number(clinic.rating || 0), 0) / total
    : 0;

  const avgPrice = total
    ? clinics.reduce(
        (sum, clinic) => sum + Number(clinic.priceFrom ?? clinic.price ?? 0),
        0
      ) / total
    : 0;

  const maxPrice = Math.max(
    ...clinics.map((clinic) =>
      Number(clinic.priceFrom ?? clinic.price ?? 0)
    ),
    1
  );

  const filteredClinics = useMemo(() => {
    const query = search.trim().toLowerCase();

    return clinics.filter((clinic) =>
      [
        clinic.name,
        clinic.address,
        clinic.district,
        clinic.description
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [clinics, search]);

  const handleLogin = (event) => {
    event.preventDefault();
    setLoginError("");

    const success = login(username.trim(), password);

    if (!success) {
      setLoginError("Неверный логин или пароль.");
      return;
    }

    setPassword("");
  };

  const openAdd = () => {
    setForm({ ...EMPTY });
  };

  const openEdit = (clinic) => {
    setForm({
      ...EMPTY,
      ...clinic,
      priceFrom: clinic.priceFrom ?? clinic.price ?? 0,
      description: clinic.description ?? clinic.desc ?? "",
      lat: clinic.lat ?? 41.3111,
      lng: clinic.lng ?? 69.2797,
      services: Array.isArray(clinic.services)
        ? clinic.services.map((service) =>
            typeof service === "string" ? service : service.name || ""
          ).filter(Boolean)
        : []
    });
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      notify("Введите название клиники", "error");
      return;
    }

    setSaving(true);

    const price = Number(form.priceFrom) || 0;

    const data = {
      ...form,
      name: form.name.trim(),
      address: form.address.trim(),
      description: form.description.trim(),
      desc: form.description.trim(),
      price: price,
      priceFrom: price,
      maxPrice: Number(form.maxPrice) || price,
      rating: Number(form.rating) || 0,
      reviews: Number(form.reviews) || 0,
      lat: Number(form.lat) || 0,
      lng: Number(form.lng) || 0,
      services: form.services
        .map((service) => service.trim())
        .filter(Boolean)
        .map((name) => ({ name })),
      verified: Boolean(form.verified),
      popular: Boolean(form.popular),
      featured: Boolean(form.featured)
    };

    try {
      if (form.id) {
        updateClinic(form.id, data);
        addActivity(`Изменена клиника: ${data.name}`, "update");
        notify("Изменения сохранены", "success");
      } else {
        addClinic(data);
        addActivity(`Добавлена клиника: ${data.name}`, "create");
        notify("Новая клиника добавлена", "success");
      }

      setForm(null);
    } catch (error) {
      console.error(error);
      notify("Не удалось сохранить клинику", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (clinic) => {
    const confirmed = window.confirm(
      `Удалить клинику "${clinic.name}"?`
    );

    if (!confirmed) return;

    deleteClinic(clinic.id);
    addActivity(`Удалена клиника: ${clinic.name}`, "delete");
    notify("Клиника удалена", "success");
  };

  const handleImage = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      notify("Выберите файл изображения", "error");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      notify("Размер изображения не должен превышать 3 МБ", "error");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setForm((previous) => ({
        ...previous,
        image: reader.result
      }));
    };

    reader.readAsDataURL(file);
  };

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  const stats = [
    {
      title: "Всего клиник",
      value: total,
      icon: Building2,
      color: "#16a879"
    },
    {
      title: "Средняя стоимость",
      value: `${fmt(avgPrice)} сум`,
      icon: TrendingUp,
      color: "#3b9de8"
    },
    {
      title: "Средний рейтинг",
      value: avgRating.toFixed(1),
      icon: Star,
      color: "#e8aa39"
    },
    {
      title: "Избранное",
      value: favorites.length,
      icon: Heart,
      color: "#e56b87"
    }
  ];

  if (!isAdmin) {
    return (
      <main className="dent-admin-login">
        <style>{ADMIN_CSS}</style>

        <div className="admin-login-card">
          <div className="admin-login-logo">
            <ShieldCheck size={30} />
          </div>

          <span className="admin-kicker">DENTORA MANAGEMENT</span>

          <h1>Добро пожаловать</h1>

          <p className="admin-login-description">
            Войдите в административную панель DENTORA.
          </p>

          <form onSubmit={handleLogin}>
            <label>Логин</label>
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Введите логин"
              autoComplete="username"
              required
            />

            <label>Пароль</label>

            <div className="admin-password">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Введите пароль"
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Показать пароль"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {loginError && (
              <div className="admin-error">{loginError}</div>
            )}

            <button className="admin-submit" type="submit">
              <LockKeyhole size={17} />
              Войти в панель
            </button>
          </form>

          <div className="admin-login-footer">
            <ShieldCheck size={15} />
            Защищённая административная зона
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="dent-admin">
      <style>{ADMIN_CSS}</style>

      <header className="admin-topbar">
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <LayoutDashboard size={22} />
          </div>

          <div>
            <h2>DENTORA <span>ADMIN</span></h2>
            <p>Панель управления</p>
          </div>
        </div>

        <div className="admin-top-actions">
          <div className="admin-online">
            <span />
            Система активна
          </div>

          <button className="admin-logout" onClick={logout}>
            <LogOut size={17} />
            Выйти
          </button>
        </div>
      </header>

      <section className="admin-welcome">
        <div>
          <span className="admin-kicker">CONTROL CENTER / OVERVIEW</span>
          <h1>Панель управления</h1>
          <p>Управляйте стоматологиями и контролируйте каталог DENTORA.</p>
        </div>

        <button className="admin-add-main" onClick={openAdd}>
          <Plus size={19} />
          Добавить клинику
        </button>
      </section>

      <section className="admin-stats">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <article
              className="admin-stat-card"
              key={stat.title}
              style={{ "--stat-color": stat.color, animationDelay: `${index * 80}ms` }}
            >
              <div className="admin-stat-icon">
                <Icon size={22} />
              </div>

              <div>
                <p>{stat.title}</p>
                <h3>{stat.value}</h3>
              </div>
            </article>
          );
        })}
      </section>

      <section className="admin-chart">
        <div className="admin-section-title">
          <div>
            <span className="admin-kicker">PRICE ANALYTICS</span>
            <h2>Стоимость услуг клиник</h2>
          </div>
          <TrendingUp size={23} />
        </div>

        {clinics.length === 0 ? (
          <p className="admin-empty">Пока нет клиник для отображения.</p>
        ) : (
          <div className="admin-bars">
            {clinics.slice(0, 8).map((clinic) => {
              const price = Number(clinic.priceFrom ?? clinic.price ?? 0);

              return (
                <div className="admin-bar-row" key={clinic.id}>
                  <span>{clinic.name}</span>

                  <div className="admin-bar-track">
                    <div
                      className="admin-bar-fill"
                      style={{
                        width: `${Math.max(2, (price / maxPrice) * 100)}%`
                      }}
                    />
                  </div>

                  <b>{fmt(price)}</b>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="admin-clinics">
        <div className="admin-clinic-heading">
          <div>
            <span className="admin-kicker">DATABASE MANAGEMENT</span>
            <h2>Стоматологии <span>{total}</span></h2>
          </div>

          <div className="admin-tools">
            <div className="admin-search">
              <Search size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Поиск клиники..."
              />
            </div>

            <button className="admin-add-main" onClick={openAdd}>
              <Plus size={18} />
              Добавить
            </button>
          </div>
        </div>

        <div className="admin-clinic-list">
          {filteredClinics.length === 0 ? (
            <div className="admin-empty">
              <Building2 size={35} />
              <h3>Клиники не найдены</h3>
              <p>Добавьте новую стоматологию или измените поиск.</p>
            </div>
          ) : (
            filteredClinics.map((clinic) => (
              <article className="admin-clinic-row" key={clinic.id}>
                <img
                  src={
                    clinic.image ||
                    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=300"
                  }
                  alt={clinic.name}
                />

                <div className="admin-clinic-info">
                  <h3>
                    {clinic.name}

                    {clinic.verified && (
                      <CheckCircle2
                        className="admin-verified"
                        size={16}
                      />
                    )}
                  </h3>

                  <p>{clinic.description || clinic.desc || "Описание отсутствует"}</p>

                  <small>
                    <MapPin size={13} />
                    {clinic.address || "Адрес не указан"}
                  </small>
                </div>

                <div className="admin-clinic-rating">
                  <Star size={15} />
                  {Number(clinic.rating || 0).toFixed(1)}
                </div>

                <div className="admin-clinic-price">
                  {fmt(clinic.priceFrom ?? clinic.price)} сум
                </div>

                <div className="admin-row-actions">
                  <button
                    className="admin-edit"
                    onClick={() => openEdit(clinic)}
                    title="Редактировать"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    className="admin-delete"
                    onClick={() => handleDelete(clinic)}
                    title="Удалить"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      {form && (
        <div
          className="admin-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setForm(null);
          }}
        >
          <form className="admin-modal" onSubmit={handleSave}>
            <div className="admin-modal-heading">
              <div>
                <span className="admin-kicker">CLINIC DATABASE</span>
                <h2>{form.id ? "Редактировать клинику" : "Новая клиника"}</h2>
              </div>

              <button
                type="button"
                className="admin-close"
                onClick={() => setForm(null)}
              >
                <X size={21} />
              </button>
            </div>

            <div className="admin-image-upload">
              {form.image ? (
                <img src={form.image} alt="Предпросмотр" />
              ) : (
                <ImagePlus size={32} />
              )}

              <label>
                Загрузить изображение
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                />
              </label>
            </div>

            <label className="admin-field">
              Название клиники *
              <input
                required
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="Например, Dentora Dental"
              />
            </label>

            <label className="admin-field">
              Ссылка на изображение
              <input
                value={form.image.startsWith("data:") ? "" : form.image}
                onChange={(event) => updateField("image", event.target.value)}
                placeholder="https://..."
              />
            </label>

            <div className="admin-form-grid">
              <label className="admin-field">
                Район
                <input
                  value={form.district || ""}
                  onChange={(event) => updateField("district", event.target.value)}
                  placeholder="Например, Мирзо-Улугбек"
                />
              </label>

              <label className="admin-field">
                Адрес
                <input
                  value={form.address}
                  onChange={(event) => updateField("address", event.target.value)}
                  placeholder="Адрес клиники"
                />
              </label>

              <label className="admin-field">
                Цена от (сум)
                <input
                  type="number"
                  min="0"
                  value={form.priceFrom}
                  onChange={(event) => updateField("priceFrom", event.target.value)}
                />
              </label>

              <label className="admin-field">
                Максимальная цена
                <input
                  type="number"
                  min="0"
                  value={form.maxPrice}
                  onChange={(event) => updateField("maxPrice", event.target.value)}
                />
              </label>

              <label className="admin-field">
                Рейтинг
                <input
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  value={form.rating}
                  onChange={(event) => updateField("rating", event.target.value)}
                />
              </label>

              <label className="admin-field">
                Телефон
                <input
                  value={form.phone || ""}
                  onChange={(event) => updateField("phone", event.target.value)}
                  placeholder="+998..."
                />
              </label>

              <label className="admin-field">
                Email
                <input
                  type="email"
                  value={form.email || ""}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="clinic@example.com"
                />
              </label>

              <label className="admin-field">
                Часы работы
                <input
                  value={form.workingHours || ""}
                  onChange={(event) => updateField("workingHours", event.target.value)}
                />
              </label>
            </div>

            <label className="admin-field">
              Описание
              <textarea
                rows="4"
                value={form.description}
                onChange={(event) => updateField("description", event.target.value)}
                placeholder="Расскажите о клинике..."
              />
            </label>

            <label className="admin-field">
              Услуги через запятую
              <input
                value={form.services.join(", ")}
                onChange={(event) =>
                  updateField(
                    "services",
                    event.target.value.split(",")
                  )
                }
                placeholder="Имплантация, Отбеливание, Ортодонтия"
              />
            </label>

            <div className="admin-checkboxes">
              <label>
                <input
                  type="checkbox"
                  checked={Boolean(form.verified)}
                  onChange={(event) => updateField("verified", event.target.checked)}
                />
                Проверенная клиника
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={Boolean(form.popular)}
                  onChange={(event) => updateField("popular", event.target.checked)}
                />
                Популярная
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={Boolean(form.featured)}
                  onChange={(event) => updateField("featured", event.target.checked)}
                />
                Рекомендуемая
              </label>
            </div>

            <div className="admin-modal-actions">
              <button
                type="button"
                className="admin-cancel"
                onClick={() => setForm(null)}
              >
                Отмена
              </button>

              <button
                type="submit"
                className="admin-save"
                disabled={saving}
              >
                <Save size={17} />
                {saving ? "Сохранение..." : "Сохранить"}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

const ADMIN_CSS = `
.dent-admin,.dent-admin-login{
  --admin-green:#16a879;
  color:var(--text);
  min-height:70vh;
}
.dent-admin{width:min(1200px,calc(100% - 36px));margin:35px auto 90px}
.dent-admin-login{display:grid;place-items:center;padding:55px 18px}
.admin-login-card{width:min(430px,100%);padding:38px;background:var(--card);border:1px solid var(--border);border-radius:22px;box-shadow:var(--shadow);animation:adminEnter .5s both}
.admin-login-logo,.admin-brand-icon{width:52px;height:52px;display:grid;place-items:center;border-radius:15px;background:var(--accent-soft);color:var(--accent);margin-bottom:24px}
.admin-kicker{color:var(--accent);font-size:9px;font-weight:900;letter-spacing:1.7px}
.admin-login-card h1{font-size:29px;margin:10px 0}
.admin-login-description,.admin-welcome p{color:var(--muted);font-size:12px;line-height:1.8}
.admin-login-card form{display:flex;flex-direction:column;gap:10px;margin-top:25px}
.admin-login-card label,.admin-field{font-size:11px;font-weight:800}
.admin-login-card input,.admin-field input,.admin-field textarea,.admin-search input{width:100%;min-width:0;padding:13px 14px;border:1px solid var(--border);border-radius:9px;background:var(--surface);color:var(--text);outline:none;font:inherit;font-size:12px}
.admin-login-card input:focus,.admin-field input:focus,.admin-field textarea:focus{border-color:var(--accent)}
.admin-password{position:relative}
.admin-password input{padding-right:45px}
.admin-password button{position:absolute;right:8px;top:50%;transform:translateY(-50%);border:0;background:transparent;color:var(--muted);cursor:pointer}
.admin-error{padding:11px;border-radius:8px;background:rgba(220,65,65,.1);color:#e66b6b;font-size:12px}
.admin-submit,.admin-save,.admin-add-main{display:inline-flex;align-items:center;justify-content:center;gap:9px;border:0;border-radius:9px;background:var(--accent);color:#06180f;padding:13px 18px;font-size:11px;font-weight:900;cursor:pointer;transition:.2s}
.admin-submit{width:100%;margin-top:8px}
.admin-submit:hover,.admin-save:hover,.admin-add-main:hover{transform:translateY(-2px);filter:brightness(1.08)}
.admin-login-footer{display:flex;justify-content:center;align-items:center;gap:8px;margin-top:25px;color:var(--muted);font-size:10px}
.admin-login-footer svg{color:var(--accent)}
.admin-topbar{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:15px 0 23px;border-bottom:1px solid var(--border)}
.admin-brand,.admin-top-actions{display:flex;align-items:center;gap:13px}
.admin-brand-icon{margin:0;width:45px;height:45px}
.admin-brand h2{font-size:15px;letter-spacing:1px}
.admin-brand h2 span{color:var(--accent)}
.admin-brand p{margin-top:4px;color:var(--muted);font-size:10px}
.admin-online{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:10px}
.admin-online span{width:7px;height:7px;border-radius:50%;background:#16c784;box-shadow:0 0 10px #16c784}
.admin-logout{display:flex;align-items:center;gap:8px;padding:10px 13px;border:1px solid var(--border);border-radius:8px;background:var(--card);color:var(--text);font-size:11px;cursor:pointer}
.admin-welcome{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:35px 0 27px}
.admin-welcome h1{font-size:clamp(26px,4vw,36px);margin:9px 0}
.admin-add-main{white-space:nowrap}
.admin-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.admin-stat-card{display:flex;align-items:center;gap:14px;padding:20px;background:var(--card);border:1px solid var(--border);border-radius:14px;animation:adminEnter .5s both;transition:.2s}
.admin-stat-card:hover{transform:translateY(-4px);border-color:var(--stat-color)}
.admin-stat-icon{width:43px;height:43px;display:grid;place-items:center;flex-shrink:0;border-radius:12px;background:color-mix(in srgb,var(--stat-color) 13%,transparent);color:var(--stat-color)}
.admin-stat-card p{font-size:10px;color:var(--muted)}
.admin-stat-card h3{font-size:19px;margin-top:7px;overflow-wrap:anywhere}
.admin-chart{padding:23px;margin-top:24px;border:1px solid var(--border);border-radius:15px;background:var(--card)}
.admin-section-title{display:flex;justify-content:space-between;align-items:center;margin-bottom:23px}
.admin-section-title h2,.admin-clinic-heading h2{font-size:19px;margin-top:8px}
.admin-section-title>svg{color:var(--accent)}
.admin-bars{display:flex;flex-direction:column;gap:14px}
.admin-bar-row{display:grid;grid-template-columns:minmax(100px,180px) 1fr minmax(65px,100px);align-items:center;gap:12px;font-size:10px}
.admin-bar-row>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.admin-bar-row>b{text-align:right;font-size:10px;color:var(--muted)}
.admin-bar-track{height:9px;border-radius:20px;background:var(--surface);overflow:hidden}
.admin-bar-fill{height:100%;border-radius:20px;background:var(--accent);transition:width .5s}
.admin-clinics{margin-top:43px}
.admin-clinic-heading{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:18px}
.admin-clinic-heading h2 span{font-size:12px;color:var(--accent);margin-left:7px}
.admin-tools{display:flex;align-items:center;gap:10px}
.admin-search{display:flex;align-items:center;gap:9px;padding:0 12px;border:1px solid var(--border);border-radius:9px;background:var(--card);color:var(--muted)}
.admin-search input{width:190px;border:0;background:transparent}
.admin-clinic-list{display:flex;flex-direction:column;gap:10px}
.admin-clinic-row{display:flex;align-items:center;gap:15px;padding:13px;background:var(--card);border:1px solid var(--border);border-radius:13px;transition:.2s;animation:adminEnter .35s both}
.admin-clinic-row:hover{border-color:var(--accent);transform:translateX(3px)}
.admin-clinic-row>img{width:76px;height:65px;object-fit:cover;border-radius:9px;background:var(--surface)}
.admin-clinic-info{flex:1;min-width:0}
.admin-clinic-info h3{display:flex;align-items:center;gap:7px;font-size:12px}
.admin-clinic-info p{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:6px 0;color:var(--muted);font-size:10px}
.admin-clinic-info small{display:flex;align-items:center;gap:4px;color:var(--muted);font-size:9px}
.admin-verified{color:var(--accent)}
.admin-clinic-rating{display:flex;align-items:center;gap:5px;color:#e8aa39;font-size:11px}
.admin-clinic-price{min-width:100px;text-align:right;font-size:11px;font-weight:800}
.admin-row-actions{display:flex;gap:7px}
.admin-row-actions button{width:35px;height:35px;display:grid;place-items:center;border:1px solid var(--border);border-radius:8px;background:var(--surface);cursor:pointer;transition:.2s}
.admin-edit{color:var(--accent)}
.admin-delete{color:#e36a6a}
.admin-edit:hover{background:var(--accent-soft)}
.admin-delete:hover{background:rgba(227,106,106,.12)}
.admin-empty{display:grid;place-items:center;gap:10px;padding:45px 15px;text-align:center;color:var(--muted);font-size:12px}
.admin-empty h3{color:var(--text);font-size:15px}
.admin-modal-overlay{position:fixed;z-index:1000;inset:0;display:grid;place-items:center;padding:18px;background:rgba(0,0,0,.72);backdrop-filter:blur(8px)}
.admin-modal{width:min(650px,100%);max-height:92vh;overflow:auto;padding:25px;background:var(--card);border:1px solid var(--border);border-radius:18px;box-shadow:0 25px 100px rgba(0,0,0,.35);animation:adminEnter .25s both}
.admin-modal-heading{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
.admin-modal-heading h2{font-size:21px;margin-top:7px}
.admin-close{width:36px;height:36px;display:grid;place-items:center;border:1px solid var(--border);border-radius:9px;background:var(--surface);color:var(--text);cursor:pointer}
.admin-image-upload{min-height:115px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;margin-bottom:18px;padding:12px;border:1px dashed var(--border);border-radius:12px;color:var(--accent);overflow:hidden}
.admin-image-upload img{width:100%;height:130px;object-fit:cover;border-radius:8px}
.admin-image-upload label{font-size:11px;font-weight:800;cursor:pointer}
.admin-image-upload input{display:none}
.admin-field{display:flex;flex-direction:column;gap:8px;margin-bottom:14px}
.admin-field textarea{resize:vertical}
.admin-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}
.admin-checkboxes{display:flex;flex-wrap:wrap;gap:15px;padding:10px 0 18px}
.admin-checkboxes label{display:flex;align-items:center;gap:7px;font-size:10px;color:var(--muted)}
.admin-checkboxes input{accent-color:var(--accent)}
.admin-modal-actions{display:flex;justify-content:flex-end;gap:10px;padding-top:15px;border-top:1px solid var(--border)}
.admin-cancel{padding:12px 17px;border:1px solid var(--border);border-radius:8px;background:transparent;color:var(--text);cursor:pointer}
.admin-save:disabled{opacity:.6;cursor:wait}
@keyframes adminEnter{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:850px){
  .admin-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
  .admin-clinic-heading{align-items:flex-start;flex-direction:column}
  .admin-tools{width:100%}
  .admin-search{flex:1;min-width:0}
  .admin-search input{width:100%}
}
@media(max-width:600px){
  .dent-admin{width:calc(100% - 24px);margin-top:20px}
  .admin-login-card{padding:25px}
  .admin-topbar{align-items:flex-start}
  .admin-online{display:none}
  .admin-welcome{align-items:flex-start;flex-direction:column}
  .admin-welcome .admin-add-main{width:100%}
  .admin-stats{gap:9px}
  .admin-stat-card{padding:13px;gap:9px}
  .admin-stat-icon{width:35px;height:35px}
  .admin-stat-card h3{font-size:15px}
  .admin-stat-card p{font-size:9px}
  .admin-chart{padding:15px}
  .admin-bar-row{grid-template-columns:85px 1fr 65px;gap:7px;font-size:9px}
  .admin-tools{flex-wrap:wrap}
  .admin-tools .admin-add-main{width:100%}
  .admin-clinic-row{flex-wrap:wrap}
  .admin-clinic-row>img{width:65px;height:58px}
  .admin-clinic-info{width:calc(100% - 85px);flex:none}
  .admin-clinic-rating{margin-left:4px}
  .admin-clinic-price{flex:1}
  .admin-row-actions{margin-left:auto}
  .admin-form-grid{grid-template-columns:1fr}
  .admin-modal{padding:18px}
}
`;
