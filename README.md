# YaraCheck

Platform for reporting and tracking stolen items, missing persons, hacked accounts and business disputes.

## What's inside

- Reports with a tracking code and photo search
- Live chat and anonymous messages
- Admin dashboards for reports, support and analytics
- Payments through Paystack and Flutterwave
- Seven languages: English, French, Spanish, Portuguese, German, Arabic and Chinese

## Tech stack

React 18, TypeScript, Vite, Tailwind CSS, Supabase, i18next.

## Run it locally

You need Node.js 22.12 or later.

```bash
npm install
npm run dev
```

Open [localhost:8080](http://localhost:8080).

The Supabase project address is set in `src/integrations/supabase/client.ts`. Use your own project for development.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check code style |

## Project structure

```text
src/pages/            Pages
src/components/       Reports, chat, admin and shared parts
src/i18n/             Translations
supabase/functions/   Payment and admin functions
```
