# Studio Yaatal Pro — Bilingual Lead Magnet (`yaatal-mystery-bonus`)

Static, zero-dependency landing page for **EN (`/`)** and **FR (`/fr`)** readers with 2 real printable bonus PDFs (`downloads/`).

## 1. Connect your email list (1 line)
Open `app.js` and paste your **Formspree / Brevo / MailerLite** endpoint URL into:
```js
const LEAD_CONFIG = {
  EMAIL_ENDPOINT: "https://formspree.io/f/YOUR_FORM_ID",
};
```
*(Even before setting an endpoint, the form cleanly unlocks the free PDF download.)*

## 2. Deploy to Vercel (free tier)
```bash
cd /Users/abdourahmane/AMAZON/yaatal-mystery-bonus
npx vercel --prod
```
Or push to a GitHub repo connected to Vercel (`cleanUrls: true`, `trailingSlash: false` already configured in `vercel.json`).

## 3. Regenerate the 2 Bonus PDFs
```bash
/opt/homebrew/bin/python3 scripts/build_bonus_pdfs.py
```
