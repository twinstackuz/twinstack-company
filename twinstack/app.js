/* ============================================
   TwinStack — app.js  (asosiy sayt)
   - i18n (UZ / RU / EN)
   - Supabase Auth + Google OAuth
   - Foydalanuvchi: faqat buyurtma beradi
   - Loyihalar: admin.js dan o'qiladi
   - Admin link faqat ADMIN_EMAILS da ko'rinadi
============================================ */

// ===== SUPABASE =====
const SUPABASE_URL      = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';
const ADMIN_EMAILS      = ['admin@twinstack.uz']; // admin emaillar

let supabase = null;
try {
  if (typeof window.supabase !== 'undefined') {
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
} catch(e) {}

// ===== i18n =====
const T = {
  uz: {
    nav_home:'Bosh sahifa', nav_services:'Xizmatlar', nav_projects:'Loyihalar',
    nav_order:'Buyurtma', nav_about:'Biz haqimizda', nav_contact:'Aloqa', nav_login:'Kirish',
    hero_badge:'Innovatsion IT Kompaniyasi', hero_title1:'Kelajak uchun',
    hero_title2:'raqamli yechimlar',
    hero_subtitle:"Biz sizning g'oyalaringizni zamonaviy texnologiyalar bilan hayotga tatbiq etamiz.",
    hero_cta:'Loyiha boshlash', hero_cta2:'Ishlarimiz',
    stat1:'Loyihalar', stat2:'Mijozlar', stat3:'Yillik tajriba',
    services_eyebrow:'Nima qilamiz', services_title:'Bizning xizmatlar',
    services_sub:"Zamonaviy texnologiyalar asosida to'liq spektr IT xizmatlar",
    s1_title:'Web Dasturlash', s1_desc:'Zamonaviy, tez va chiroyli web saytlar. React, Vue, Next.js texnologiyalari.',
    s2_title:'Mobil Ilovalar', s2_desc:'iOS va Android uchun native va cross-platform mobil ilovalar.',
    s3_title:'Backend & API', s3_desc:'Kuchli va xavfsiz backend tizimlar. REST API va GraphQL.',
    s4_title:'Bulut Xizmatlar', s4_desc:"AWS, Google Cloud va Azure platformalarida to'liq xizmat.",
    s5_title:'UI/UX Dizayn', s5_desc:'Foydalanuvchi uchun qulay va estetik interfeys dizaynlari.',
    s6_title:'AI & ML Yechimlar', s6_desc:"Sun'iy intellekt va machine learning yechimlarini biznesingizga integratsiya.",
    popular:'Mashhur',
    projects_eyebrow:'Portfolio', projects_title:'Bizning loyihalar',
    projects_sub:"Mijozlarimiz uchun yaratgan eng yaxshi ishlarimiz",
    filter_all:'Barchasi', filter_web:'Web', filter_mobile:'Mobil', filter_design:'Dizayn',
    order_eyebrow:'Hamkorlik', order_title:'Loyiha buyurtma',
    order_sub:"G'oyangizni bizga yuboring, biz uni amalga oshiramiz",
    step1_t:'Murojaat', step1_d:"Formani to'ldiring yoki bizga murojaat qiling",
    step2_t:'Tahlil', step2_d:"Loyihangizni tahlil qilib, narx va muddat belgilaymiz",
    step3_t:'Ishlab chiqish', step3_d:"Professional jamoamiz loyihangizni yaratadi",
    step4_t:'Topshirish', step4_d:"Tayyor mahsulotni sinovdan o'tkazib topshiramiz",
    form_name:'Ism', form_phone:'Telefon', form_service:'Xizmat turi', form_budget:'Byudjet',
    budget_discuss:'Muhokama qilamiz', form_desc:'Loyiha tavsifi', form_file:'Fayl biriktirish (ixtiyoriy)',
    attach_file:'Fayl tanlash', send_order:'Buyurtma yuborish',
    about_eyebrow:'Kim biz', about_title:'TwinStack haqida',
    about_p1:"TwinStack — bu zamonaviy texnologiyalar bilan biznes maqsadlaringizni amalga oshiruvchi IT kompaniya. Biz 2019-yildan beri faoliyat yuritib, 150+ loyihani muvaffaqiyatli yakunladik.",
    about_p2:"Jamoamiz tajribali dasturchilar, dizaynerlar va loyiha menejerlari dan iborat.",
    feat1:"24/7 qo'llab-quvvatlash", feat2:'NDA shartnoma', feat3:'Muddatiga rioya', feat4:'Kafolatlangan sifat',
    about_cta:'Hamkorlik boshlash', rating:'Reyting',
    contact_eyebrow:"Bog'lanish", contact_title:'Aloqa',
    contact_sub:'Biz bilan bogʻlaning, 24 soat ichida javob beramiz',
    c_address:'Manzil', c_phone:'Telefon',
    form_message:'Xabar', send_msg:'Xabar yuborish',
    footer_desc:'Kelajak uchun raqamli yechimlar. Professional IT xizmatlar.',
    footer_services:'Xizmatlar', footer_company:'Kompaniya', footer_contact:'Aloqa',
    rights:'Barcha huquqlar himoyalangan.', privacy:'Maxfiylik siyosati',
    login_title:'Kirish', login_sub:'Hisobingizga kiring',
    google_login:'Google bilan kirish', or:'yoki', password:'Parol', pass_ph:'Parolingiz',
    login_btn:'Kirish', no_account:"Hisobingiz yo'qmi?", register_link:"Ro'yxatdan o'tish",
    reg_title:"Ro'yxatdan o'tish", reg_sub:'Yangi hisob yarating',
    google_reg:"Google bilan ro'yxatdan o'tish", full_name:"To'liq ism", fullname_ph:'Ism Familiya',
    reg_btn:"Ro'yxatdan o'tish", have_account:'Hisobingiz bormi?', login_link:'Kirish',
    logout:'Chiqish', support_tip:"Qo'llab-quvvatlash", go_admin:'Admin Panel',
    my_orders:'Mening buyurtmalarim',
    order_success:"Buyurtmangiz qabul qilindi! Tez orada aloqaga chiqamiz.",
    msg_success:"Xabaringiz yuborildi! Ko'p o'tmay javob beramiz.",
    reg_success:"Muvaffaqiyatli ro'yxatdan o'tdingiz!",
    login_success:'Xush kelibsiz!',
    err_fields:"Iltimos, barcha majburiy maydonlarni to'ldiring.",
    err_auth:'Xatolik yuz berdi. Qayta urinib ko\'ring.',
  },
  ru: {
    nav_home:'Главная', nav_services:'Услуги', nav_projects:'Проекты',
    nav_order:'Заказ', nav_about:'О нас', nav_contact:'Контакты', nav_login:'Войти',
    hero_badge:'Инновационная IT Компания', hero_title1:'Для будущего',
    hero_title2:'цифровые решения',
    hero_subtitle:'Мы воплощаем ваши идеи с помощью современных технологий.',
    hero_cta:'Начать проект', hero_cta2:'Наши работы',
    stat1:'Проектов', stat2:'Клиентов', stat3:'Лет опыта',
    services_eyebrow:'Что мы делаем', services_title:'Наши услуги',
    services_sub:'Полный спектр IT услуг на основе современных технологий',
    s1_title:'Веб-разработка', s1_desc:'Современные, быстрые и красивые сайты. React, Vue, Next.js.',
    s2_title:'Мобильные приложения', s2_desc:'Native и cross-platform приложения для iOS и Android.',
    s3_title:'Backend & API', s3_desc:'Мощные и безопасные backend системы.',
    s4_title:'Облачные сервисы', s4_desc:'Полный сервис на платформах AWS, Google Cloud и Azure.',
    s5_title:'UI/UX Дизайн', s5_desc:'Удобные и эстетичные интерфейсы.',
    s6_title:'AI & ML Решения', s6_desc:'Интеграция искусственного интеллекта в ваш бизнес.',
    popular:'Популярное',
    projects_eyebrow:'Портфолио', projects_title:'Наши проекты', projects_sub:'Лучшие работы для наших клиентов',
    filter_all:'Все', filter_web:'Web', filter_mobile:'Мобильные', filter_design:'Дизайн',
    order_eyebrow:'Сотрудничество', order_title:'Заказ проекта', order_sub:'Отправьте идею, мы её реализуем',
    step1_t:'Обращение', step1_d:'Заполните форму или свяжитесь с нами',
    step2_t:'Анализ', step2_d:'Анализируем проект, определяем цену и сроки',
    step3_t:'Разработка', step3_d:'Профессиональная команда создаёт ваш проект',
    step4_t:'Сдача', step4_d:'Тестируем и передаём готовый продукт',
    form_name:'Имя', form_phone:'Телефон', form_service:'Тип услуги', form_budget:'Бюджет',
    budget_discuss:'Обсудим', form_desc:'Описание проекта', form_file:'Прикрепить файл (необязательно)',
    attach_file:'Выбрать файл', send_order:'Отправить заказ',
    about_eyebrow:'Кто мы', about_title:'О компании TwinStack',
    about_p1:'TwinStack — IT компания, реализующая бизнес-цели с помощью современных технологий.',
    about_p2:'Наша команда: опытные разработчики, дизайнеры и менеджеры проектов.',
    feat1:'Поддержка 24/7', feat2:'NDA договор', feat3:'Соблюдение сроков', feat4:'Гарантия качества',
    about_cta:'Начать сотрудничество', rating:'Рейтинг',
    contact_eyebrow:'Связь', contact_title:'Контакты', contact_sub:'Свяжитесь — ответим за 24 часа',
    c_address:'Адрес', c_phone:'Телефон',
    form_message:'Сообщение', send_msg:'Отправить',
    footer_desc:'Цифровые решения для будущего. Профессиональные IT услуги.',
    footer_services:'Услуги', footer_company:'Компания', footer_contact:'Контакты',
    rights:'Все права защищены.', privacy:'Политика конфиденциальности',
    login_title:'Войти', login_sub:'Войдите в аккаунт',
    google_login:'Войти через Google', or:'или', password:'Пароль', pass_ph:'Ваш пароль',
    login_btn:'Войти', no_account:'Нет аккаунта?', register_link:'Зарегистрироваться',
    reg_title:'Регистрация', reg_sub:'Создайте аккаунт',
    google_reg:'Зарегистрироваться через Google', full_name:'Полное имя', fullname_ph:'Имя Фамилия',
    reg_btn:'Зарегистрироваться', have_account:'Уже есть аккаунт?', login_link:'Войти',
    logout:'Выйти', support_tip:'Поддержка', go_admin:'Панель Админа',
    my_orders:'Мои заказы',
    order_success:'Заказ принят! Свяжемся с вами в ближайшее время.',
    msg_success:'Сообщение отправлено! Скоро ответим.',
    reg_success:'Регистрация прошла успешно!',
    login_success:'Добро пожаловать!',
    err_fields:'Пожалуйста, заполните все поля.',
    err_auth:'Произошла ошибка. Попробуйте ещё раз.',
  },
  en: {
    nav_home:'Home', nav_services:'Services', nav_projects:'Projects',
    nav_order:'Order', nav_about:'About', nav_contact:'Contact', nav_login:'Sign In',
    hero_badge:'Innovative IT Company', hero_title1:'Digital solutions',
    hero_title2:'for the future',
    hero_subtitle:'We turn your ideas into reality with cutting-edge technologies.',
    hero_cta:'Start a Project', hero_cta2:'Our Work',
    stat1:'Projects', stat2:'Clients', stat3:'Years Experience',
    services_eyebrow:'What We Do', services_title:'Our Services',
    services_sub:'Full-spectrum IT services based on modern technologies',
    s1_title:'Web Development', s1_desc:'Modern, fast and beautiful websites. React, Vue, Next.js.',
    s2_title:'Mobile Apps', s2_desc:'Native and cross-platform apps for iOS and Android.',
    s3_title:'Backend & API', s3_desc:'Powerful and secure backend systems.',
    s4_title:'Cloud Services', s4_desc:'Full service on AWS, Google Cloud and Azure.',
    s5_title:'UI/UX Design', s5_desc:'User-friendly and aesthetic interfaces.',
    s6_title:'AI & ML Solutions', s6_desc:'Integrate AI into your business.',
    popular:'Popular',
    projects_eyebrow:'Portfolio', projects_title:'Our Projects', projects_sub:'The best work for our clients',
    filter_all:'All', filter_web:'Web', filter_mobile:'Mobile', filter_design:'Design',
    order_eyebrow:'Collaboration', order_title:'Project Order', order_sub:'Send us your idea and we will build it',
    step1_t:'Contact', step1_d:'Fill out the form or reach out to us',
    step2_t:'Analysis', step2_d:'We analyze and set price & timeline',
    step3_t:'Development', step3_d:'Our team builds your project',
    step4_t:'Delivery', step4_d:'We test and deliver the product',
    form_name:'Name', form_phone:'Phone', form_service:'Service Type', form_budget:'Budget',
    budget_discuss:"Let's discuss", form_desc:'Project Description', form_file:'Attach File (optional)',
    attach_file:'Choose File', send_order:'Send Order',
    about_eyebrow:'Who We Are', about_title:'About TwinStack',
    about_p1:'TwinStack is an IT company bringing your business goals to life since 2019 with 150+ projects.',
    about_p2:'Our team: experienced developers, designers and project managers.',
    feat1:'24/7 Support', feat2:'NDA Agreement', feat3:'On-time Delivery', feat4:'Quality Guarantee',
    about_cta:'Start Collaboration', rating:'Rating',
    contact_eyebrow:'Get in Touch', contact_title:'Contact', contact_sub:'We respond within 24 hours',
    c_address:'Address', c_phone:'Phone',
    form_message:'Message', send_msg:'Send Message',
    footer_desc:'Digital solutions for the future. Professional IT services.',
    footer_services:'Services', footer_company:'Company', footer_contact:'Contact',
    rights:'All rights reserved.', privacy:'Privacy Policy',
    login_title:'Sign In', login_sub:'Sign in to your account',
    google_login:'Sign in with Google', or:'or', password:'Password', pass_ph:'Your password',
    login_btn:'Sign In', no_account:'No account?', register_link:'Register',
    reg_title:'Register', reg_sub:'Create a new account',
    google_reg:'Register with Google', full_name:'Full Name', fullname_ph:'First Last',
    reg_btn:'Register', have_account:'Already have an account?', login_link:'Sign In',
    logout:'Sign Out', support_tip:'Support', go_admin:'Admin Panel',
    my_orders:'My Orders',
    order_success:'Order received! We will contact you soon.',
    msg_success:'Message sent! We will reply soon.',
    reg_success:'Successfully registered!',
    login_success:'Welcome!',
    err_fields:'Please fill in all required fields.',
    err_auth:'An error occurred. Please try again.',
  }
};

// ===== STATE =====
let currentLang  = localStorage.getItem('ts_lang')  || 'uz';
let currentTheme = localStorage.getItem('ts_theme') || 'dark';
let currentUser  = null;
let activeFilter = 'all';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  applyLang(currentLang);
  initPreloader();
  initNavbar();
  initAuth();
  loadAndRenderProjects();
  initForms();
  initAnimations();
  initCounters();
});

// ===== PRELOADER =====
function initPreloader() {
  setTimeout(() => document.getElementById('preloader')?.classList.add('done'), 1800);
}

// ===== THEME =====
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  localStorage.setItem('ts_theme', theme);
  currentTheme = theme;
}
document.getElementById('themeToggle')?.addEventListener('click', () => {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

// ===== LANG =====
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('ts_lang', lang);
  document.documentElement.lang = lang;
  const dict = T[lang] || T.uz;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
}
function t(key) { return (T[currentLang] || T.uz)[key] || key; }
document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => applyLang(btn.dataset.lang)));

// ===== NAVBAR =====
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink();
  }, { passive: true });

  hamburger?.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) { e.preventDefault(); window.scrollTo({ top: target.offsetTop - 75, behavior: 'smooth' }); }
    });
  });
}

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 110) current = s.id; });
  document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
}

// ===== AUTH =====
function initAuth() {
  document.getElementById('openLogin')?.addEventListener('click', openAuthModal);
  document.getElementById('closeAuth')?.addEventListener('click', closeAuthModal);
  document.getElementById('authModal')?.addEventListener('click', e => { if (e.target.id === 'authModal') closeAuthModal(); });
  document.getElementById('loginSubmit')?.addEventListener('click', handleLogin);
  document.getElementById('registerSubmit')?.addEventListener('click', handleRegister);
  document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);
  document.getElementById('googleLoginBtn')?.addEventListener('click', handleGoogleAuth);
  document.getElementById('googleRegBtn')?.addEventListener('click', handleGoogleAuth);

  // Enter key
  document.getElementById('loginPassword')?.addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
  document.getElementById('regPassword')?.addEventListener('keydown',   e => { if (e.key === 'Enter') handleRegister(); });

  // Supabase session
  if (supabase) {
    supabase.auth.getSession().then(({ data }) => { if (data.session) setUser(data.session.user); });
    supabase.auth.onAuthStateChange((ev, session) => { session ? setUser(session.user) : clearUser(); });
  }
  // Demo mode
  const saved = localStorage.getItem('ts_demo_user');
  if (saved && !supabase) { try { setUser(JSON.parse(saved)); } catch(e) {} }
}

function openAuthModal(form = 'login') {
  document.getElementById('authModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  showAuthSection(currentUser ? 'userProfile' : (form === 'login' ? 'loginForm' : 'registerForm'));
}
function closeAuthModal() {
  document.getElementById('authModal').classList.remove('open');
  document.body.style.overflow = '';
}
function switchAuth(type) { showAuthSection(type === 'login' ? 'loginForm' : 'registerForm'); }
window.switchAuth = switchAuth;
function showAuthSection(id) {
  ['loginForm','registerForm','userProfile'].forEach(s => {
    const el = document.getElementById(s);
    if (el) el.style.display = (s === id) ? 'flex' : 'none';
  });
}

async function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPassword').value;
  if (!email || !pass) { showToast(t('err_fields'), true); return; }

  if (supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass });
    if (error) { showToast(error.message, true); return; }
    setUser(data.user);
  } else {
    const user = { email, id: Date.now(), user_metadata: { full_name: email.split('@')[0] } };
    localStorage.setItem('ts_demo_user', JSON.stringify(user));
    setUser(user);
  }
  showToast(t('login_success'));
  closeAuthModal();
}

async function handleRegister() {
  const name  = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass  = document.getElementById('regPassword').value;
  if (!name || !email || !pass) { showToast(t('err_fields'), true); return; }

  if (supabase) {
    const { data, error } = await supabase.auth.signUp({ email, password: pass, options: { data: { full_name: name } } });
    if (error) { showToast(error.message, true); return; }
    if (data.user) setUser(data.user);
  } else {
    const user = { email, id: Date.now(), user_metadata: { full_name: name } };
    localStorage.setItem('ts_demo_user', JSON.stringify(user));
    setUser(user);
  }
  showToast(t('reg_success'));
  closeAuthModal();
}

async function handleGoogleAuth() {
  if (supabase) {
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.href } });
    if (error) showToast(error.message, true);
  } else {
    showToast('Google OAuth uchun Supabase sozlash kerak.', true);
  }
}

async function handleLogout() {
  if (supabase) await supabase.auth.signOut();
  localStorage.removeItem('ts_demo_user');
  clearUser();
  showToast('Chiqildi.');
  closeAuthModal();
}

function setUser(user) {
  currentUser = user;
  const name  = user.user_metadata?.full_name || user.email || 'User';
  const email = user.email || '';
  const isAdmin = ADMIN_EMAILS.includes(email);

  const btn = document.getElementById('openLogin');
  if (btn) btn.innerHTML = `<i class="fa-solid fa-user"></i> ${name.split(' ')[0]}`;

  const avatar = document.getElementById('userAvatar');
  if (avatar) avatar.textContent = name[0].toUpperCase();
  const nameEl  = document.getElementById('userName');
  if (nameEl) nameEl.textContent = name;
  const emailEl = document.getElementById('userEmail');
  if (emailEl) emailEl.textContent = email;

  // Admin badge + link — faqat admin uchun
  const adminBadge    = document.getElementById('adminBadge');
  const adminLinkWrap = document.getElementById('adminLinkWrap');
  if (adminBadge)    adminBadge.style.display    = isAdmin ? 'inline-flex' : 'none';
  if (adminLinkWrap) adminLinkWrap.style.display = isAdmin ? 'block' : 'none';
  if (adminLinkWrap) {
    const adminLink = adminLinkWrap.querySelector('span[data-i18n="go_admin"]');
    if (adminLink) adminLink.textContent = t('go_admin');
  }
}

function clearUser() {
  currentUser = null;
  const btn = document.getElementById('openLogin');
  if (btn) btn.innerHTML = `<span>${t('nav_login')}</span>`;
}

// ===== PROJECTS (admin dan o'qiladi) =====
function loadAndRenderProjects() {
  renderProjects();
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderProjects();
    });
  });
  // Project modal close
  document.getElementById('closeProject')?.addEventListener('click', () => {
    document.getElementById('projectModal').classList.remove('open');
  });
  document.getElementById('projectModal')?.addEventListener('click', e => {
    if (e.target.id === 'projectModal') e.target.classList.remove('open');
  });
}

function getProjects() {
  // Admin paneli saqlagan loyihalar — prioritet
  const adminSaved = localStorage.getItem('ts_admin_projects');
  if (adminSaved) { try { return JSON.parse(adminSaved); } catch(e) {} }
  // Fallback: default
  return [
    { id:1, title:'EduPlatform UZ', category:'web', desc:"O'zbekiston uchun zamonaviy onlayn ta'lim platformasi.", tech:['React','Node.js','PostgreSQL'], imgUrl:null, status:'active' },
    { id:2, title:'DelivoApp', category:'mobile', desc:'Toshkent shahri uchun yetkazib berish ilovasi.', tech:['Flutter','Firebase'], imgUrl:null, status:'active' },
    { id:3, title:'FinTrack Dashboard', category:'web', desc:'Moliyaviy analitika va boshqaruv paneli.', tech:['Vue.js','Python'], imgUrl:null, status:'active' },
    { id:4, title:'MedConnect', category:'mobile', desc:"Shifokorlar va bemorlarni bog'laydigan platforma.", tech:['React Native','MongoDB'], imgUrl:null, status:'active' },
    { id:5, title:'TechBrand Identity', category:'design', desc:"IT kompaniyasi uchun brend identifikatsiyasi.", tech:['Figma'], imgUrl:null, status:'active' },
    { id:6, title:'AgriBot AI', category:'web', desc:"Qishloq xo'jaligi uchun AI analitika tizimi.", tech:['Python','TensorFlow'], imgUrl:null, status:'active' },
  ];
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  const all = getProjects().filter(p => p.status !== 'draft');
  const list = activeFilter === 'all' ? all : all.filter(p => p.category === activeFilter);

  grid.innerHTML = list.length ? list.map(p => `
    <div class="project-card" onclick="openProjectModal(${p.id})" style="animation:fadeUp 0.4s ease both">
      ${p.imgUrl
        ? `<img class="project-img" src="${p.imgUrl}" alt="${p.title}">`
        : `<div class="project-img-placeholder"><i class="fa-solid fa-layer-group"></i></div>`}
      <div class="project-info">
        <span class="project-category">${p.category}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-techs">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
      </div>
    </div>
  `).join('') : `<p style="color:var(--text3);text-align:center;grid-column:1/-1;padding:3rem">Hozircha loyiha yo'q</p>`;
}

window.openProjectModal = function(id) {
  const p = getProjects().find(x => x.id === id);
  if (!p) return;
  const content = document.getElementById('projectModalContent');
  content.innerHTML = `
    ${p.imgUrl ? `<img class="project-modal-img" src="${p.imgUrl}" alt="${p.title}">` : ''}
    <div class="project-modal-content">
      <span class="project-category">${p.category}</span>
      <h2 style="margin:0.5rem 0 0.75rem">${p.title}</h2>
      <p style="color:var(--text2);margin-bottom:1rem">${p.desc}</p>
      <div class="project-techs">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
      ${p.url ? `<a href="${p.url}" target="_blank" class="btn-primary" style="margin-top:1rem;display:inline-flex"><i class="fa-solid fa-arrow-up-right-from-square"></i> Demo ko'rish</a>` : ''}
    </div>
  `;
  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
};

// ===== FORMS =====
function initForms() {
  // Order file name
  document.getElementById('orderFile')?.addEventListener('change', e => {
    const fn = document.getElementById('orderFileName');
    if (fn && e.target.files[0]) fn.textContent = e.target.files[0].name;
  });

  // ORDER FORM — hamma yuborishi mumkin
  document.getElementById('orderForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name    = document.getElementById('clientName')?.value.trim();
    const phone   = document.getElementById('clientPhone')?.value.trim();
    const desc    = document.getElementById('clientDesc')?.value.trim();
    const service = document.getElementById('clientService')?.value || '';
    const budget  = document.getElementById('clientBudget')?.value  || '';
    const email   = document.getElementById('clientEmail')?.value.trim() || '';
    if (!name || !phone || !desc) { showToast(t('err_fields'), true); return; }

    // Adminning localStorage ga saqlash
    const orders = JSON.parse(localStorage.getItem('ts_orders') || '[]');
    orders.unshift({
      id: Date.now(), name, phone, email, service, budget, desc,
      status: 'new', date: new Date().toISOString().split('T')[0]
    });
    localStorage.setItem('ts_orders', JSON.stringify(orders));

    showToast(t('order_success'));
    e.target.reset();
    document.getElementById('orderFileName').textContent = '';
  });

  // CONTACT FORM
  document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const inputs = e.target.querySelectorAll('input,textarea');
    const name  = inputs[0]?.value.trim();
    const email = inputs[1]?.value.trim();
    const text  = inputs[2]?.value.trim();
    if (!name || !email || !text) { showToast(t('err_fields'), true); return; }

    const messages = JSON.parse(localStorage.getItem('ts_messages') || '[]');
    messages.unshift({ id: Date.now(), name, email, text, read: false, date: new Date().toISOString().split('T')[0] });
    localStorage.setItem('ts_messages', JSON.stringify(messages));

    showToast(t('msg_success'));
    e.target.reset();
  });
}

// ===== ANIMATIONS =====
function initAnimations() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.service-card, .about-stat-card, .feature-item, .order-step').forEach(el => {
    el.classList.add('aos-fade'); obs.observe(el);
  });
}

function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count);
      let cur = 0;
      const step = Math.ceil(target / 50);
      const timer = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(timer); }
        el.textContent = cur;
      }, 28);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stat-num[data-count]').forEach(c => obs.observe(c));
}

// ===== TOAST =====
function showToast(msg, isError = false) {
  const toast = document.getElementById('toast');
  const msg_el = document.getElementById('toastMsg');
  if (!toast || !msg_el) return;
  msg_el.textContent = msg;
  toast.className = 'toast' + (isError ? ' error' : '');
  const icon = toast.querySelector('i');
  if (icon) icon.className = isError ? 'fa-solid fa-circle-xmark' : 'fa-solid fa-check-circle';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

window.togglePassword = function(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isPass = input.type === 'password';
  input.type = isPass ? 'text' : 'password';
  const icon = btn.querySelector('i');
  if (icon) icon.className = isPass ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
};
