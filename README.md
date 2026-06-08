<div align="center">

<img src="./src/assets/website_logo.png" alt="CourtNest Logo" height="70" />

# 🎾 CourtNest — Premium Sports Court Booking Platform

**A full-stack, production-grade sports court rental platform built with Next.js 16 App Router, RTK Query, Firebase Authentication, and Stripe Payments — wrapped in a bold dark design system.**

<br/>

[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.x-764abc?style=for-the-badge&logo=redux)](https://redux-toolkit.js.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-ffca28?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
[![Stripe](https://img.shields.io/badge/Stripe-Payments-635bff?style=for-the-badge&logo=stripe)](https://stripe.com/)

<br/>

[🔗 Backend Repository](https://github.com/saidebinsabid/courtnest-backend) · [📮 Report Issue](https://github.com/saidebinsabid/courtnest-client-next/issues)

</div>

---

## 📋 Table of Contents

- [🌟 Project Overview](#-project-overview)
- [✨ Features](#-features)
- [🛠️ Tech Stack & Packages](#️-tech-stack--packages)
- [📁 Folder Structure](#-folder-structure)
- [⚙️ Local Setup](#️-local-setup)
- [🔑 Demo Credentials](#-demo-credentials)
- [🚧 Development Challenges](#-development-challenges)

---

## 🌟 Project Overview

**CourtNest** is a multi-role sports court booking web application that allows users to discover available courts, submit booking requests, pay via Stripe, and receive automated email notifications at every step of the booking lifecycle.

The platform supports **three role levels**:

| Role | Capabilities |
|------|-------------|
| 👤 **User** | Browse courts, submit booking requests, view pending bookings |
| 🏅 **Member** | All user features + pay for approved bookings, write reviews, view full history |
| 🔐 **Admin** | Full CRUD on courts, announcements, coupons, services · Approve/reject bookings · Manage users · View sales analytics |

The frontend communicates with a custom Express.js REST API backend. All data fetching is handled exclusively through **RTK Query**, providing automatic caching, background re-fetching, and `invalidatesTags`-based cache invalidation.

---

## ✨ Features

### 🌐 Public Pages
- **Home** — Hero section, services overview, facilities highlight, discount coupons carousel (Swiper), announcements, interactive Leaflet map, client reviews
- **Courts** — Browse all available courts with detailed modal and booking flow
- **Services** — Full services listing page
- **Announcements** — All public announcements with category filter
- **About Us** — Team/company info with review section
- **Contact** — Contact form with embedded location map
- **Per-page SEO Metadata** — Every public route has unique `<title>` and `<meta description>` via Next.js `Metadata API`

### 🔒 Authentication
- Firebase Email/Password + Google OAuth sign-in
- JWT token issued by backend after Firebase ID token verification
- httpOnly cookie for secure session management
- Role-based route protection via Next.js `proxy.js` middleware (server-side) + client-side guards

### 📊 Admin Dashboard
- **Manage Courts** — Add, edit, delete courts with image upload
- **Manage Bookings** — View all requests, approve or reject with one click (triggers email notification)
- **Manage Announcements** — Create, edit, delete platform announcements
- **Manage Coupons** — Create discount codes with expiry and usage limits
- **Manage Services** — Add/update sports services
- **Manage Reviews** — Moderate member reviews
- **Manage Users** — View all platform users, change roles, delete accounts
- **Admin Profile** — Stats overview (total users, members, courts, revenue) + Recharts sales analytics

### 🏅 Member Dashboard
- View pending, approved, and confirmed bookings
- Pay for approved bookings via Stripe Elements
- Apply discount coupons at checkout
- Payment history with transaction details
- Write and manage court reviews
- View platform announcements
- Member profile with booking stats

### 👤 User Dashboard
- View pending booking requests
- User profile management

### 💌 Email Notifications (Nodemailer + Gmail)
- **Booking Request** — Sent immediately when a user submits a booking
- **Admin Approval** — Sent when admin approves a booking, with a direct "Pay Now" link
- **Booking Confirmed** — Sent after successful Stripe payment

### 💳 Payment Flow
- Stripe Elements (`CardElement`) for PCI-compliant card input
- Payment intent created server-side from verified booking data
- Coupon discount applied server-side for security
- Payment confirmed via Stripe webhook (not client report)

---

## 🛠️ Tech Stack & Packages

### Core Framework
| Package | Version | Purpose |
|---------|---------|---------|
| `next` | 16.2.6 | App Router, Server Components, Turbopack, Metadata API, `next/image`, `next/font` |
| `react` | 19 | UI library |
| `react-dom` | 19 | DOM rendering |

### State Management & Data Fetching
| Package | Version | Purpose |
|---------|---------|---------|
| `@reduxjs/toolkit` | ^2.12 | RTK Query (`createApi`, `injectEndpoints`, `providesTags`, `invalidatesTags`) + Redux slices |
| `react-redux` | ^9.3 | React bindings for Redux |
| `axios` | ^1.16 | Auth bootstrap only (Firebase → JWT flow, outside RTK Query render cycle) |

### Authentication & Security
| Package | Version | Purpose |
|---------|---------|---------|
| `firebase` | ^12.14 | Client-side Auth: Email/Password, Google OAuth, `onAuthStateChanged`, `getIdToken` |

### Payments
| Package | Version | Purpose |
|---------|---------|---------|
| `@stripe/react-stripe-js` | ^6.4 | `Elements`, `CardElement`, `useStripe`, `useElements` hooks |
| `@stripe/stripe-js` | ^9.7 | `loadStripe` — Stripe.js initialization |

### UI & Styling
| Package | Version | Purpose |
|---------|---------|---------|
| `tailwindcss` | v4 | Utility-first CSS with `@theme` design tokens |
| `framer-motion` | ^12.40 | Page animations, scroll-in reveals, hover effects |
| `swiper` | ^12.2 | Responsive carousel (discount coupons section) |
| `react-icons` | ^5.6 | Icon library throughout the UI |
| `lottie-react` | ^2.4 | Lottie JSON animations (auth pages) |
| `sweetalert2` | ^11.26 | Confirmation dialogs (delete, approve, reject) |
| `react-toastify` | ^11.1 | Toast notifications |

### Maps & Charts
| Package | Version | Purpose |
|---------|---------|---------|
| `leaflet` | ^1.9.4 | Interactive location map |
| `react-leaflet` | ^5.0 | React wrapper for Leaflet (dynamically imported `ssr:false`) |
| `recharts` | ^3.8 | Admin sales analytics line chart (dynamically imported `ssr:false`) |

### Forms & Utilities
| Package | Version | Purpose |
|---------|---------|---------|
| `react-hook-form` | ^7.76 | Form validation with `useWatch` (React Compiler-compatible) |
| `uuid` | ^14 | Unique ID generation |
| `sharp` | ^0.34 | Next.js image optimization (server-side) |

### Dev Tools
| Package | Purpose |
|---------|---------|
| `eslint` + `eslint-config-next` | Linting with Next.js rules (0 errors, 0 warnings) |
| `@tailwindcss/postcss` | PostCSS integration for Tailwind v4 |

---

## 📁 Folder Structure

```
courtnest-client-next/
│
├── public/                          # Static assets (favicon, service images)
│
├── src/
│   ├── app/
│   │   ├── (public)/                # Public route group
│   │   │   ├── page.jsx             # Home — server wrapper (metadata)
│   │   │   ├── HomeClient.jsx       # Home — client child (dynamic ssr:false)
│   │   │   ├── about-us/
│   │   │   │   ├── page.jsx         # Server wrapper
│   │   │   │   └── AboutUsClient.jsx
│   │   │   ├── all-announcement/
│   │   │   │   ├── page.jsx
│   │   │   │   └── AnnouncementsClient.jsx
│   │   │   ├── auth/
│   │   │   │   ├── login/
│   │   │   │   │   ├── page.jsx     # Server wrapper + Suspense
│   │   │   │   │   └── LoginClient.jsx
│   │   │   │   └── register/
│   │   │   │       ├── page.jsx
│   │   │   │       └── RegisterClient.jsx
│   │   │   ├── contact/
│   │   │   │   ├── page.jsx
│   │   │   │   └── ContactClient.jsx
│   │   │   ├── court/
│   │   │   │   ├── page.jsx
│   │   │   │   └── CourtClient.jsx
│   │   │   ├── services/
│   │   │   │   ├── page.jsx
│   │   │   │   └── ServicesClient.jsx
│   │   │   ├── forbidden/
│   │   │   │   └── page.jsx         # Direct server component
│   │   │   └── layout.jsx
│   │   │
│   │   ├── dashboard/
│   │   │   ├── admin/
│   │   │   │   ├── confirmed-booking/
│   │   │   │   ├── manage-announcement/
│   │   │   │   ├── manage-coupon/
│   │   │   │   ├── manage-reviews/
│   │   │   │   ├── manage-service/
│   │   │   │   └── profile/
│   │   │   ├── member/
│   │   │   │   ├── all-announcement/
│   │   │   │   ├── approved-booking/
│   │   │   │   ├── confirmed-booking/
│   │   │   │   ├── payment-history/
│   │   │   │   ├── payment/[id]/    # Dynamic Stripe payment page
│   │   │   │   ├── pending-booking/
│   │   │   │   ├── profile/
│   │   │   │   └── reviews/
│   │   │   ├── user/
│   │   │   │   ├── pending-booking/
│   │   │   │   ├── profile/
│   │   │   │   └── update-announcement/
│   │   │   ├── all-user/
│   │   │   ├── manage-booking/
│   │   │   ├── manage-court/
│   │   │   ├── manage-user/
│   │   │   ├── page.jsx             # Dashboard home redirect
│   │   │   └── layout.jsx           # Dashboard shell (sidebar + header)
│   │   │
│   │   ├── error.js                 # App Router error boundary
│   │   ├── not-found.jsx            # 404 page
│   │   ├── globals.css              # Tailwind base + design tokens + dark inputs
│   │   └── layout.js                # Root layout (fonts, providers, metadata)
│   │
│   ├── assets/                      # Images, Lottie JSONs
│   │
│   ├── components/
│   │   ├── announcement/            # AnnouncementCard, AddModal, UpdateModal, etc.
│   │   ├── booking/                 # Table components per booking state
│   │   ├── coupon/                  # CouponCard, Add/Update modals
│   │   ├── court/                   # CourtCard, BookingModal, Add/Update modals
│   │   ├── dashboard/               # AdminLineChart, ProfileCard, UsersTable
│   │   ├── home/                    # Hero, ServicesSection, LocationSection, LeafletMap, etc.
│   │   ├── layout/                  # Navbar, Footer
│   │   ├── payment/                 # PaymentForm (Stripe Elements), PaymentHistoryCard
│   │   ├── service/                 # ServiceCard, ServiceFormModal
│   │   └── ui/                      # Loading (tennis ball SVG), Logo, Skeleton, Pagination, ImageInput
│   │
│   ├── firebase/
│   │   └── firebase.config.js       # Firebase app initialization
│   │
│   ├── hooks/
│   │   ├── useAuth.jsx              # Reads user/loading from Redux auth slice
│   │   └── useUserRole.jsx          # Reads role/roleLoading from Redux
│   │
│   ├── provider/
│   │   ├── AuthProvider.jsx         # Firebase onAuthStateChanged → JWT → role → Redux dispatch
│   │   └── Providers.jsx            # StoreProvider + AuthProvider + ToastContainer
│   │
│   ├── proxy.js                     # Next.js middleware — server-side /dashboard/* gate
│   │
│   ├── redux/
│   │   ├── api/
│   │   │   ├── apiSlice.js          # Base RTK Query createApi (fetchBaseQuery, 401/403 redirect)
│   │   │   ├── announcementsApi.js
│   │   │   ├── bookingsApi.js
│   │   │   ├── couponsApi.js
│   │   │   ├── courtsApi.js
│   │   │   ├── paymentsApi.js
│   │   │   ├── reviewsApi.js
│   │   │   ├── servicesApi.js
│   │   │   ├── statsApi.js
│   │   │   └── usersApi.js
│   │   ├── features/
│   │   │   ├── auth/authSlice.js    # user, loading, role state
│   │   │   └── ui/uiSlice.js
│   │   ├── store.js
│   │   └── StoreProvider.jsx
│   │
│   ├── routes/
│   │   ├── AdminRoute.jsx           # Client-side admin role guard
│   │   └── MemberRoute.jsx          # Client-side member role guard
│   │
│   └── utils/
│       └── parseMongoDate.js
│
├── .env.local                       # ← NOT committed (see setup below)
├── .gitignore
├── next.config.mjs                  # API proxy rewrites + image remotePatterns
├── package.json
└── postcss.config.mjs
```

---

## ⚙️ Local Setup

### Prerequisites
- Node.js **v18+**
- npm **v9+**
- A running instance of the [CourtNest Backend](https://github.com/saidebinsabid/courtnest-backend)

### 1. Clone the repository

```bash
git clone https://github.com/saidebinsabid/courtnest-client-next.git
cd courtnest-client-next
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the root directory:

```env
# ── Firebase (Client SDK) ─────────────────────────────────────────────────
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# ── Stripe (Publishable Key — safe for client) ────────────────────────────
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# ── Backend URL (defaults to http://localhost:5000 if omitted) ────────────
BACKEND_URL=http://localhost:5000
```

> **Note:** Firebase config values can be found in your Firebase Console → Project Settings → Web App.
> Stripe publishable key is found in Stripe Dashboard → Developers → API Keys.

### 4. Start the development server

```bash
npm run dev
```

The app will be available at **[http://localhost:3000](http://localhost:3000)**

> ⚠️ **Important:** Make sure the backend server is running on port `5000` before starting the frontend. The `next.config.mjs` proxies all `/api/*` requests to the backend automatically.

---

## 🔑 Demo Credentials

Use the following accounts to explore the platform without registering:

| Role | Email | Password |
|------|-------|----------|
| 🔴 **Admin** | `admin@courtnest.com` | `Admin@123` |
| 🏅 **Member** | `member@courtnest.com` | `Member@123` |
| 👤 **User** | `user@courtnest.com` | `User@123` |

> **Admin Panel** is accessible at `/dashboard` after login with an admin account.
> Role is determined server-side from the database — it cannot be spoofed client-side.

---

## 🚧 Development Challenges

Building CourtNest involved solving several non-trivial architectural and framework-level challenges:

### 1. 🔄 RTK Query + Auth Cookie (No Token in Request Headers)
The backend uses **httpOnly cookies** for JWT — not Authorization headers. RTK Query's `fetchBaseQuery` had to be configured with `credentials: 'include'` so cookies are automatically sent with every request. The 401/403 redirect logic was wired directly into the base query's `onQueryStarted` error handler.

### 2. 🧩 Server Components + `"use client"` Boundary (Next.js 16)
Next.js 16 enforces that `export const metadata` can only exist in **Server Components**, but RTK Query hooks and Framer Motion animations require `"use client"`. The solution was a **server wrapper + client child pattern**: every public page (`page.jsx`) is a thin server component that exports metadata and renders a `*Client.jsx` child that holds all interactive logic.

This also meant `next/dynamic({ ssr: false })` (used for Leaflet and Recharts) could NOT live in a Server Component — it must be in a `"use client"` file. Violating this caused a cascading 500 error across all routes.

### 3. 💀 Dead DaisyUI Modal Pattern
After removing DaisyUI, the booking modal silently broke — it used `<input type="checkbox" className="modal-toggle">`, a DaisyUI-specific pattern. The modal never opened, so booking requests were never submitted. The fix was replacing it with a proper controlled `isOpen` state: `if (!isOpen) return null; return <div className="modal modal-open">`.

### 4. ⚡ Node.js Module Cache Poisoning (Email Not Sending)
The email utility had module-level `const { EMAIL_USER } = process.env` — if the process started before `.env` was fully loaded, the value cached as `undefined` and all emails were silently skipped. The fix: a `getTransporter()` function that reads `process.env` **lazily at call time**, so nodemon restarts always pick up fresh values.

### 5. 👻 Orphaned Backend Processes
When multiple `npm start` (not nodemon) processes were running on port 5000, stale code served requests. This caused email failures and missing bookings that appeared to be code bugs. The fix: always use `npm run dev` (nodemon) on the backend, and check for orphaned processes with `netstat`.

### 6. 🗓️ Calendar Icon Invisible on Dark Inputs
Browser-native `<input type="date">` calendar icons use the OS theme. On a dark background they became invisible. Fixed with CSS `color-scheme: dark` + a `filter: invert(...) sepia(...) hue-rotate(...)` transform on `::-webkit-calendar-picker-indicator` to tint the icon lime-green to match the design system.

### 7. ⚛️ React Compiler Incompatibility (`react-hook-form watch()`)
Calling `watch()` inside a component render violated React Compiler's rules (re-renders triggered inside rendering). The fix was switching to `useWatch({ control, name })` which is a proper React hook and safe for the compiler.

### 8. 🔒 ESLint `set-state-in-effect` Violations
Several modals synced prop → state via `useEffect` — an anti-pattern flagged by the Next.js ESLint ruleset. Each was refactored: `UpdateCourtModal` and `UpdateAnnouncementModal` now use lazy `useState` initializers, and their parents pass `key={record._id}` to force a remount on record change instead of manual sync.

---

<div align="center">

**Built with 🎾 by [Saidebin Sabid](https://github.com/saidebinsabid)**

</div>
