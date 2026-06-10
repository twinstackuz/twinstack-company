# TwinStack — IT Company Website

## Fayl tarkibi
```
twinstack/
├── index.html     ← Asosiy sayt (barcha foydalanuvchilar)
├── admin.html     ← Admin panel (faqat adminlar)
├── styles.css     ← Umumiy stillar
├── admin.css      ← Admin panel stillari
├── app.js         ← Asosiy sayt logikasi
├── admin.js       ← Admin panel logikasi
├── logo.png       ← Logongizni shu nom bilan qo'ying
└── README.md
```

## Rollar
| Foydalanuvchi | Imkoniyatlar |
|---|---|
| Mehmon | Saytni ko'rish, buyurtma, xabar |
| Ro'yxatdan o'tgan | + Profil sahifasi |
| **Admin** | + Admin Panel (loyiha CRUD, buyurtmalar, xabarlar) |

## Demo kirish (Supabase yo'q bo'lganda)
- Admin Email: `admin@twinstack.uz`
- Admin Parol: `admin123`

---

## 1. LOKAL ISHGA TUSHIRISH

### Variant A — VS Code Live Server (eng oson)
1. VS Code oching
2. `twinstack/` papkasini oching
3. Extensions → **Live Server** o'rnating
4. `index.html` ustida o'ng klik → **Open with Live Server**
5. Browser avtomatik ochiladi: `http://127.0.0.1:5500`

### Variant B — Python
```bash
cd twinstack
python3 -m http.server 3000
# Browser: http://localhost:3000
```

### Variant C — Node.js (npx)
```bash
cd twinstack
npx serve .
# Browser: http://localhost:3000
```

---

## 2. SUPABASE SOZLASH (Login / Register)

### 2.1 Hisob yaratish
1. https://supabase.com → **Start your project**
2. GitHub bilan kiring
3. **New project** → nom, parol, region (Europe West) tanlang
4. Loyiha yaratilishini kuting (~2 daqiqa)

### 2.2 API kalitlarini olish
```
Supabase Dashboard → Settings → API
```
Nusxa oling:
- **Project URL** → `https://xxxxx.supabase.co`
- **anon public** key → `eyJhbGc...`

### 2.3 Kalitlarni qo'yish
`app.js` va `admin.js` fayllarida **IKKALA** joyda:
```js
const SUPABASE_URL      = 'https://YOUR_PROJECT_ID.supabase.co'; // o'zgartiring
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';                        // o'zgartiring
```

### 2.4 Email Auth yoqish
```
Supabase → Authentication → Providers → Email → Enable
```

### 2.5 Google OAuth
1. https://console.cloud.google.com → New Project
2. **APIs & Services → OAuth consent screen** → External → Create
3. **Credentials → Create Credentials → OAuth 2.0 Client ID**
   - Application type: Web application
   - Authorized redirect URIs: `https://xxxxx.supabase.co/auth/v1/callback`
4. Client ID va Secret ni nusxa oling
5. Supabase → Authentication → Providers → **Google** → Enable
   - Client ID va Secret ni kiriting
   - Redirect URL ni nusxa oling

### 2.6 Admin huquqi
`app.js` va `admin.js` da admin email(lar)ni belgilang:
```js
const ADMIN_EMAILS = ['sizning_email@gmail.com'];
```

---

## 3. GITHUB GA YUKLASH

### 3.1 Git o'rnatish
```bash
# Ubuntu/Debian
sudo apt install git

# macOS
brew install git

# Windows: https://git-scm.com/download/win
```

### 3.2 GitHub hisob
1. https://github.com → Sign up
2. **New repository** → nom: `twinstack` → Public → Create

### 3.3 Loyihani yuklash
```bash
cd twinstack

# Git boshlash
git init

# Barcha fayllarni qo'shish
git add .

# Birinchi commit
git commit -m "feat: TwinStack IT company website initial commit"

# GitHub repo bilan bog'lash (URL ni o'zgartiring)
git remote add origin https://github.com/SIZNING_USERNAME/twinstack.git

# Yuklash
git branch -M main
git push -u origin main
```

### 3.4 Keyingi o'zgartirishlar uchun
```bash
git add .
git commit -m "o'zgarish tavsifi"
git push
```

---

## 4. DEPLOY (Bepul hosting)

### Variant A — Vercel (TAVSIYA ETILADI)
**Eng tez va oson:**

```bash
# Vercel CLI o'rnatish
npm install -g vercel

# Deploy
cd twinstack
vercel

# Savollar:
# Set up and deploy? → Y
# Which scope? → sizning hisobingiz
# Link to existing project? → N
# Project name: twinstack
# Directory: ./
# Override settings? → N
```
Tayyor! URL beriladi: `https://twinstack-xxx.vercel.app`

**Yoki GitHub orqali (avtomatik deploy):**
1. https://vercel.com → GitHub bilan kiring
2. **New Project → Import** → twinstack repo tanlang
3. **Deploy** tugmasini bosing
4. Har `git push` da avtomatik deploy bo'ladi

### Variant B — Netlify
```bash
# Netlify CLI
npm install -g netlify-cli

cd twinstack
netlify deploy --prod --dir .
```

**Yoki drag & drop:**
1. https://netlify.com → Log in
2. **Sites → Drag and drop** `twinstack/` papkasini olib tashlang
3. 30 soniyada sayt tayyor!

### Variant C — GitHub Pages (bepul)
1. GitHub repo → **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` → `/root` → **Save**
4. URL: `https://SIZNING_USERNAME.github.io/twinstack`

---

## 5. O'Z DOMENINGIZNI QO'SHISH

### 5.1 Domen sotib olish
- https://reg.uz — .uz domenlar (~$15/yil)
- https://namecheap.com — .com domenlar (~$10/yil)
- https://porkbun.com — arzon domenlar

### 5.2 Vercel ga domen qo'shish
1. Vercel Dashboard → loyihangiz → **Settings → Domains**
2. Domeningizni kiriting: `twinstack.uz` → **Add**
3. Ko'rsatilgan DNS yozuvlarni nusxa oling:
   ```
   Type: A     Name: @    Value: 76.76.19.19
   Type: CNAME Name: www  Value: cname.vercel-dns.com
   ```
4. Domen registrator paneliga kiring (reg.uz / namecheap)
5. **DNS Management** → ko'rsatilgan yozuvlarni qo'ying
6. 5-30 daqiqa kutish → domen ishlaydi
7. **SSL sertifikat** Vercel tomonidan avtomatik qo'shiladi (HTTPS)

### 5.3 Netlify ga domen qo'shish
1. Netlify → Site → **Domain management → Add custom domain**
2. `twinstack.uz` kiriting
3. DNS yozuvlari:
   ```
   Type: A     @ → 75.2.60.5
   Type: CNAME www → sizning-sayt.netlify.app
   ```

### 5.4 Supabase URL ni yangilash (domen qo'shgandan keyin)
```
Supabase → Authentication → URL Configuration
Site URL: https://twinstack.uz
Redirect URLs: https://twinstack.uz/**
```

---

## 6. TELEGRAM BOT SOZLASH

### 6.1 Bot yaratish
1. Telegramda @BotFather ga yozing
2. `/newbot` → nom bering → username bering (`twinstack_support_bot`)
3. **Token** ni nusxa oling

### 6.2 Support linkni o'zgartiring
`index.html` da:
```html
<a href="https://t.me/SIZNING_BOT_USERNAME" ...>
```

### 6.3 Admin panel → Sozlamalar
Bot Token va Chat ID kiriting (buyurtma kelganda Telegram xabar olish uchun)

---

## 7. IJTIMOIY TARMOQLAR

`index.html` da qidiring va o'zgartiring:
```
https://t.me/twinstack              → https://t.me/SIZNING_KANAL
https://instagram.com/twinstack     → https://instagram.com/SIZNING_PROFIL
https://x.com/twinstack             → https://x.com/SIZNING_PROFIL
https://linkedin.com/company/twinstack → to'g'ri link
```

---

## 8. TEZKOR NAZORAT JADVALI

- [ ] Logo `logo.png` qo'yildi
- [ ] Supabase URL va Key kiritildi
- [ ] Admin email belgilandi
- [ ] Google OAuth sozlandi
- [ ] Telefon raqam o'zgartirildi (+998 90 123 45 67)
- [ ] Email o'zgartirildi (info@twinstack.uz)
- [ ] Ijtimoiy tarmoq linklari o'zgartirildi
- [ ] Telegram bot link o'zgartirildi
- [ ] GitHub ga yuklandi
- [ ] Deploy qilindi (Vercel/Netlify)
- [ ] Domen qo'shildi
- [ ] SSL ishlayapti (https://)

