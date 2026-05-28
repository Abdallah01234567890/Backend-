# 🎓 Portfolio Website — Assignment 1: Cloud Computing

**Module:** Cloud Computing | **Marks:** 15 | **Due:** 2/06/2026

---

## 📁 Muundo wa Mradi (Project Structure)

```
portfolio/
├── frontend/
│   └── index.html          ← Website yako (deploy kwenye Vercel)
└── backend/
    ├── server.js           ← API yako (deploy kwenye Render)
    └── package.json        ← Dependencies za Node.js
```

---

## ✏️ HATUA YA 1 — Badilisha Taarifa Zako

Fungua `frontend/index.html` na `backend/server.js` na utafute kila mahali palipo na maelezo:

```
<!-- BADILISHA: ... -->
```

Badilisha:
- **Jina lako** (John Doe → Jina lako halisi)
- **Cheo chako** (Cloud & Full-Stack Developer)
- **Maelezo yako** (Bio paragraph)
- **Skills zako** za kweli
- **Miradi yako** ya kweli
- **Elimu yako** (chuo, shule, vyeti)
- **Mawasiliano** (email, simu, LinkedIn)

---

## 🖼️ HATUA YA 2 — Weka Picha Yako

1. Hifadhi picha yako kwenye folda `frontend/` — mfano: `jina_langu.jpg`
2. Fungua `index.html`, tafuta sehemu hii:
   ```html
   <!-- BADILISHA PICHA: -->
   ```
3. Badilisha `<div class="profile-placeholder">` na:
   ```html
   <img src="jina_langu.jpg" alt="Jina Lako" />
   ```

---

## ☁️ HATUA YA 3 — Deploy Frontend kwenye Vercel

1. Nenda [vercel.com](https://vercel.com) → Sign up na GitHub
2. Click **"Add New Project"**
3. Pakia folda yako au unganisha GitHub repo
4. Vercel itachagua `index.html` automatically
5. Click **"Deploy"**
6. Utapata URL kama: `https://jina-langu.vercel.app` ✅

---

## 🔧 HATUA YA 4 — Deploy Backend kwenye Render

1. Pakia folda ya `backend/` kwenye GitHub repo
2. Nenda [render.com](https://render.com) → Sign up
3. Click **"New" → "Web Service"**
4. Connect GitHub repo yako
5. Weka mipangilio:
   - **Name:** `portfolio-api` (au jina unalotaka)
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
6. Ongeza **Environment Variables:**
   - `PORT` = `3001`
   - `ALLOWED_ORIGIN` = URL ya Vercel yako (mfano: `https://jina-langu.vercel.app`)
7. Click **"Create Web Service"**
8. Utapata URL kama: `https://portfolio-api-xxxx.onrender.com` ✅

---

## 🔗 HATUA YA 5 — Unganisha Frontend na Backend

Fungua `frontend/index.html`, tafuta:
```javascript
const res = await fetch('https://YOUR_RENDER_APP.onrender.com/api/contact', {
```

Badilisha `YOUR_RENDER_APP` na URL yako ya kweli ya Render.

---

## 🧪 Jinsi ya Kujaribu API Yako

Baada ya deploy, kujaribu hizi kwenye browser au Postman:

| Method | URL | Maelezo |
|--------|-----|---------|
| GET | `/api/health` | Angalia kama API inafanya kazi |
| GET | `/api/info` | Taarifa zako za kibinafsi |
| GET | `/api/skills` | Skills zako zote |
| GET | `/api/projects` | Miradi yako yote |
| GET | `/api/projects/1` | Mradi mmoja kwa ID |
| POST | `/api/contact` | Tuma ujumbe wa mawasiliano |

**Mfano wa POST request (Postman):**
```json
POST https://portfolio-api.onrender.com/api/contact
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "message": "Hello, I found your portfolio!"
}
```

---

## 📋 Mahitaji ya Assignment (Checklist)

- [ ] ✅ Frontend inejengwa (HTML/CSS/JS)
- [ ] ✅ Frontend imepakiwa kwenye **Vercel**
- [ ] ✅ Backend API imejengwa (Node.js/Express)
- [ ] ✅ Backend imepakiwa kwenye **Render**
- [ ] ✅ Portfolio ina: Picha, Skills, Projects, Qualifications, Contact
- [ ] ✅ Contact form inaunganishwa na backend API

---

## 🛠️ Teknolojia Zilizotumika

| Kipande | Teknolojia | Huduma ya Cloud |
|---------|------------|-----------------|
| Frontend | HTML5, CSS3, JavaScript | **Vercel** |
| Backend | Node.js, Express.js | **Render** |

---

*Good luck na assignment yako! 🎯*
