# Afri-Tours — React SPA

A single-page React application for the Afri-Tours travel site: destinations, tours, safaris,
experiences, booking, and a full authentication flow (sign up, log in, sign out, email
verification, forgot/reset password). All pricing is in **Kenyan Shillings (KES)**.

## Pages (routes)

1. `/` — Home
2. `/destinations` — Destinations (search + category filter)
3. `/tours` — Tours (category filter)
4. `/safaris` — Safari packages
5. `/experiences` — Experiences
6. `/about` — About Us
7. `/contact` — Contact form
8. `/booking` — Booking request form (pre-fills from `?tour=` / `?dest=` query params)
9. `/login` — Log in
10. `/signup` — Sign up

Plus lightweight auth-utility screens that don't need their own nav links:
`/verify-email`, `/forgot-password`, and `/account` (protected — redirects to `/login` if signed out).

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Related: the `admin/` backend

This `client/` folder is one half of a two-part project. Its sibling `admin/` folder is
a real Flask + JWT backend (bcrypt-hashed passwords, a user-owned `Booking` resource,
CRUD + pagination). The two aren't wired together yet — see the top-level `README.md`
for how to connect them if you want real persisted bookings instead of the mock flow
below.

## Authentication — how it works

This is a front-end-only project with no backend server, so authentication runs on a
**mock backend built with `localStorage`** (`src/services/authService.js`):

- **Sign up** creates a user record (password is SHA-256 hashed before storage — not
  production-grade security, just better than plaintext) and "sends" a 6-digit
  verification code.
- **Email verification** is required before login. Enter the code on `/verify-email`.
- **Log in** checks the hashed password and requires `verified: true`.
- **Forgot / reset password** sends a 6-digit reset code, valid for 30 minutes.
- **Sign out** clears the session.

### Where do the emails go?

Since there's no real mail server connected, "sent" emails are captured by
`src/services/emailService.js` and shown in-app via the **Dev Inbox** — click the
envelope icon in the bottom-right corner of the screen to see verification codes and
reset codes as if they'd arrived in your inbox. This lets you test the entire signup →
verify → login and forgot → reset → login flows end-to-end without any setup.

### Connecting a real email provider (optional)

To send actual emails instead of using the Dev Inbox:

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. Set up an email service + template (the template should accept `to_email`, `subject`,
   and `message` variables).
3. Copy `.env.example` to `.env` and fill in:
   ```
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
4. Restart the dev server. `emailService.js` automatically detects these variables and
   sends real email via EmailJS; the Dev Inbox widget hides itself once real email is
   configured.

### Going to production

For a real deployment, replace `src/services/authService.js` with calls to a real
backend (e.g. Node/Express + a database, or a BaaS like Supabase/Firebase Auth), which
will also let you enforce security properly (rate limiting, secure password hashing,
server-side session/JWT handling, etc). The current implementation is intentionally
self-contained so the whole app runs and is fully testable with zero configuration.

## Currency

All prices are shown in Kenyan Shillings via `src/utils/currency.js` (`formatKES`).
Source amounts live in `src/data/data.js`.

## Images

Destination and tour images are sourced from Unsplash and matched to the advertised
location (e.g. Masai Mara → savanna/wildlife photography, Zanzibar → beach/lagoon,
Kilimanjaro → mountain, Victoria Falls → waterfall/gorge). Every image uses the
`SmartImage` component (`src/components/SmartImage.jsx`), which automatically falls
back to a secondary image, and then a generic scenic fallback, if the primary URL ever
fails to load — so a card is never left blank.

## Tech stack

- React 18 + React Router 6 (client-side routing / SPA)
- Vite (dev server & build)
- Plain CSS (`src/index.css`) — no CSS framework, ported and extended from the original
  design system (Playfair Display + Inter, gold/savanna/earth palette)
- Font Awesome (via CDN) for icons

## Project structure

```
src/
  components/     Navbar, Footer, cards, modal, auth layout, dev inbox, etc.
  context/        AuthContext, ToastContext
  data/           Static content (destinations, tours, testimonials…)
  pages/          One file per route
  services/       authService.js (mock backend), emailService.js (mock/real email)
  utils/          currency formatting, crypto helpers
```
