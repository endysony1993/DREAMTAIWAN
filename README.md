# Dream Taiwan

Production-ready Next.js 14+ (App Router) + TypeScript + Tailwind CSS website for Chinese language education and Taiwan school consulting for Vietnamese students.

## Features
- Mobile-first, SEO-friendly, dynamic metadata
- No database: content via JSON + Markdown
- Forms submit to Email (SMTP via Nodemailer) and Google Sheets (Apps Script webhook)
- Brand colors: purple, pink, orange (see tailwind.config.js)
- Clean, premium, friendly UI (no UI libraries)

## Routes
- `/` (Home)
- `/chinese-courses`
- `/consulting`
- `/taiwan-schools`, `/taiwan-schools/[slug]`
- `/blog`, `/blog/[slug]`
- `/faq`
- `/contact`
- `/lp/chinese-trial`, `/lp/study-taiwan`

## Setup
1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Copy env:**
   ```bash
   cp .env.example .env.local
   # Fill in SMTP and SHEETS_WEBHOOK_URL
   ```
3. **Run locally:**
   ```bash
   npm run dev
   ```
4. **Deploy:**
   - [Vercel](https://vercel.com/) recommended (auto-detects Next.js)

## Google Sheets Webhook
- Use `scripts/google-sheets-apps-script.js` in your Google Sheet (deploy as Web App, POST only)
- Sheet must have a `Leads` tab

## Folder Structure
- `app/` — Next.js App Router pages
- `components/` — Reusable UI components
- `content/` — JSON and Markdown content
- `lib/` — Content/data utilities, mail, sheets
- `public/` — Logo, favicon
- `styles/` — Tailwind base
- `scripts/` — Google Apps Script

## Brand Colors
See `tailwind.config.js` for full palette and gradient usage.

## License
MIT
