# Shamsiddin portfolio

Node.js 22.12+ (yoki 20.19+) va npm kerak.

```powershell
npm.cmd ci
npm.cmd run dev
```

Terminal ko‘rsatgan mahalliy manzilni oching. Tayyor build yaratish uchun `npm.cmd run build`, uni mahalliy ko‘rish uchun `npm.cmd run preview` ishlatiladi. Xostingda sayt yo‘llarini (jumladan `/resume/uz`, `/resume/ru` va `/resume/en`) `index.html` fayliga yo‘naltiring.

- Matnlar `src/pages/portfolio/locales/` ichida.
- Shaxsiy havolalar, rasm yo‘llari va resume sozlamalari `src/pages/portfolio/personal.ts` ichida.
- Sahifa komponentlari `src/pages/portfolio/components/` ichida, olti rasm `public/images/` ichida.
- Kontakt formasi mavjud Readdy forma manzilidan foydalanadi. Boshqa forma xizmati uchun `.env.example` namunasidagi `VITE_CONTACT_FORM_URL` ni `.env.local` faylida sozlash mumkin.
