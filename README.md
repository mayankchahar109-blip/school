# School Website — GitHub + Supabase Starter

A responsive bilingual (Hindi + English) school website foundation. The school name is intentionally **not fixed**: change it in `config.js` whenever the school name is finalized.

## Your required technology stack
- Frontend: HTML, CSS, JavaScript
- Source code and deployment: GitHub + GitHub Pages
- Backend, database, authentication and storage: Supabase

No Laravel, PHP, MySQL, or separate hosting/backend platform is included.

## Upload to GitHub
1. Extract this ZIP on your phone or computer.
2. Open your GitHub repository.
3. Choose **Add file → Upload files**.
4. Upload the contents inside the extracted `school-website-github-starter` folder (the files and `assets` folder), not the ZIP itself.
5. Commit changes.

## Publish with GitHub Pages
1. Open repository **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then Save.
4. GitHub will show the published URL after deployment.

## Set the school name and details
Open `config.js` and edit `window.SCHOOL_SETTINGS`:
- `name`: full school name
- `shortName`: short logo text
- `address`, `principal`, `phone`, `classes`, `transport`, `footerCredit`

The school name is centralized so it can be changed later without searching through every page. Do not put a secret key in this file.

## Connect Supabase
1. Open your Supabase project → Project Settings → API.
2. Copy Project URL and anon/publishable key.
3. Paste them into `config.js` as `url` and `anonKey`.
4. Enable Phone provider and configure an SMS provider in Supabase Authentication for OTP delivery.

Only the public anon/publishable key belongs in frontend code. Never publish the `service_role` key or any secret key.

## Security and feature status
The login screen includes the starting flow for phone OTP. A verified phone number alone does not grant access to student/staff records. Before real student data is added, build Supabase tables, Row Level Security (RLS) policies, and school-assigned role permissions.

This ZIP is the first website foundation, not the finished school ERP. Later stages include secure role dashboards, admission forms, attendance, fees/accounting, parent notifications, WhatsApp/SMS alerts, PDF backup, and Super Admin-only customization. Provider integrations and automated messaging need secure Supabase Edge Functions and approved provider setup; secrets must never be exposed in browser code.

## Theme and design
The approved soft green/pastel theme, school-building and bus illustration, bilingual content, and three portal cards (Parents, Teacher, Admin) are retained. Replace the illustration placeholder with real school photos when available.
