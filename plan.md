# Lagni Devi Memorial Foundation — Website Project Plan

> **Monorepo | Next.js 14 + NestJS + PostgreSQL + Cloudinary + Razorpay**
> Brand: `#690A10` (Deep Crimson) · `#C7A046` (Warm Gold) · `#FAF6F1` (Cream) · `#1A1A1A` (Near Black)

---

## Project Structure (Monorepo)

```
lagni-devi-foundation/
├── apps/
│   ├── web/          → Next.js 14 (App Router) — Public Website
│   └── admin/        → Next.js 14 (App Router) — Admin Panel
├── packages/
│   ├── api/          → NestJS REST API (backend)
│   ├── db/           → Prisma schema + migrations (PostgreSQL)
│   ├── ui/           → Shared component library (shadcn/ui base)
│   └── types/        → Shared TypeScript interfaces & DTOs
├── turbo.json
└── package.json
```

---

## Pages Overview

### Public Website (`apps/web`)
| Page | Type | Admin Managed |
|---|---|---|
| Home | Dynamic | ✅ Hero, numbers, news, gallery preview |
| About Us | Static | ❌ Written once |
| Updates / News | Dynamic | ✅ Full CRUD |
| Free Courses | Dynamic | ✅ Course cards + embedded Google Form |
| Activities & Programs | Dynamic | ✅ Cards + images |
| Photo Gallery | Dynamic | ✅ Cloudinary image manager |
| Highlights / Milestones | Dynamic | ✅ Timeline entries |
| Events (Upcoming) | Dynamic | ✅ Event cards |
| Donate | Semi-static | ❌ Bank details + QR + Razorpay + Wall of Donors |
| Testimonials | Static | ❌ Hardcoded initially |
| Volunteer / Join Us | Static | ❌ Form → stored in DB → viewable in admin |
| Annual Reports | Static | ❌ PDF links manually maintained |
| Media Coverage | Static | ❌ Press cards |
| Contact | Static | ❌ Form → stored in DB → viewable in admin |

### Admin Panel (`apps/admin`)
| Section | Features |
|---|---|
| Dashboard | Stats: donations, volunteers, course signups, page views |
| News / Updates | Create, edit, delete posts with image upload |
| Courses | Add courses, embed Google Form URL, toggle visibility |
| Activities | CRUD for programs and camps |
| Photo Gallery | Upload images via Cloudinary, organize albums, reorder |
| Events | Create upcoming events with date, location, banner image |
| Highlights | Add/edit milestone timeline entries |
| Donations | View donor list, amounts, transaction IDs (Razorpay webhook) |
| Volunteers | View all volunteer form submissions |
| Contact Submissions | View all contact form messages |
| Home Page Editor | Edit hero text, mission statement, key numbers |
| Settings | Change admin password, update bank details + UPI QR image |

---

## Tech Stack Decisions

| Layer | Technology | Reason |
|---|---|---|
| Frontend (web + admin) | Next.js 14 App Router | SSR/SSG, image optimization, i18n built-in |
| Backend API | NestJS (REST) | Structured, scalable, matches PostgreSQL well |
| Database | PostgreSQL (Supabase or Railway) | Relational, reliable, free tier available |
| ORM | Prisma | Type-safe queries, easy migrations |
| Image Storage | Cloudinary | Transform, optimize, CDN delivery for all images |
| Auth (admin) | JWT + bcrypt (NestJS Guards) | Simple single-admin email + password |
| Payments | Razorpay | UPI, cards, webhooks for donation tracking |
| i18n | next-intl | English + Hindi bilingual toggle |
| Monorepo | Turborepo | Caching, parallel builds across apps/packages |
| Styling | Tailwind CSS + shadcn/ui | Consistent, fast, accessible |
| Email Notifications | Nodemailer / Resend | Admin notified on form submissions |
| Deployment | Vercel (web + admin) + Railway (NestJS + DB) | Cost-effective, scalable |

---

## 10 Phases

---

### Phase 1 — Monorepo Setup & Design System
**Goal:** Scaffold the entire monorepo, install dependencies, configure Turborepo, and establish the brand design system shared across web and admin.

**Tasks:**
- Initialize Turborepo monorepo with `apps/web`, `apps/admin`, `packages/api`, `packages/db`, `packages/ui`, `packages/types`
- Configure `turbo.json` with build/dev/lint pipelines
- Set up Tailwind CSS in all apps with shared config
- Create `packages/ui` with brand tokens:
  - Colors: `#690A10`, `#C7A046`, `#FAF6F1`, `#1A1A1A`, supporting shades
  - Typography: Playfair Display (display/headings) + Inter (body) + Noto Sans Devanagari (Hindi)
  - Shared Button, Card, Badge, Input, Modal, Navbar components
- Add logo assets (uploaded PNG) to shared package
- Configure `next-intl` in `apps/web` for EN/HI toggle
- Set up ESLint, Prettier, TypeScript strict mode across all packages
- Create `.env.example` files for all apps

**Deliverable:** `pnpm dev` starts both web and admin with shared UI components rendering correctly with brand colors.

---

### Phase 2 — Database Schema & Prisma Setup
**Goal:** Design and implement the complete PostgreSQL database schema covering all dynamic content and form submissions.

**Tasks:**
- Install Prisma in `packages/db`, configure PostgreSQL connection
- Design and write full schema:

```prisma
// Core content models
model NewsPost { id, title, titleHi, body, bodyHi, coverImage, publishedAt, isPublished }
model Course { id, title, titleHi, description, descriptionHi, googleFormUrl, bannerImage, isActive }
model Activity { id, title, titleHi, description, coverImage, date, images[] }
model GalleryAlbum { id, name, nameHi, coverImage, photos[] }
model GalleryPhoto { id, albumId, cloudinaryUrl, caption, captionHi, sortOrder }
model Event { id, title, titleHi, description, date, location, bannerImage, isUpcoming }
model Highlight { id, year, title, titleHi, description, image, sortOrder }

// Home page editable content
model HomeContent { id, heroHeading, heroHeadingHi, missionText, missionTextHi, keyNumbers(JSON) }

// Forms & submissions
model VolunteerSubmission { id, name, email, phone, city, skills, message, submittedAt }
model ContactSubmission { id, name, email, phone, subject, message, submittedAt, isRead }

// Donations
model Donation { id, donorName, email, phone, amount, razorpayOrderId, razorpayPaymentId, status, createdAt }

// Admin
model AdminUser { id, email, passwordHash, lastLogin }
```

- Run initial migration
- Seed script with sample data for all models
- Export Prisma client from `packages/db`

**Deliverable:** Database running with all tables, seed data queryable via Prisma Studio.

---

### Phase 3 — NestJS Backend API
**Goal:** Build the complete REST API in `packages/api` (NestJS) covering all CRUD operations, auth, file uploads, and Razorpay integration.

**Tasks:**
- Scaffold NestJS app with modules: `auth`, `news`, `courses`, `activities`, `gallery`, `events`, `highlights`, `home`, `donations`, `volunteers`, `contact`, `uploads`
- **Auth Module:** POST `/auth/login` → JWT, Guard middleware for protected routes
- **Upload Module:** Cloudinary integration — `POST /upload/image` returns secure URL; support single + multiple image upload
- **News Module:** Full CRUD (admin only for write), list + single post (public)
- **Courses Module:** CRUD + toggle active status
- **Activities Module:** CRUD + multiple image upload per activity
- **Gallery Module:** Album CRUD + photo upload + reorder (sortOrder)
- **Events Module:** CRUD + filter upcoming vs past
- **Highlights Module:** CRUD + sortOrder
- **Home Module:** GET + PATCH for editable home content
- **Donations Module:**
  - `POST /donations/create-order` → Razorpay order
  - `POST /donations/verify` → verify payment signature
  - Razorpay webhook handler → update donation status
  - `GET /donations` (admin) → list all with filters
- **Volunteers Module:** `POST /volunteers` (public) → save + send email to admin
- **Contact Module:** `POST /contact` (public) → save + send email to admin
- **Email:** Nodemailer/Resend notification on volunteer + contact submissions
- Swagger API docs at `/api/docs`
- Global validation pipes, error filters, CORS config

**Deliverable:** All API endpoints tested via Swagger. Razorpay test mode working.

---

### Phase 4 — Admin Panel: Auth + Dashboard + Layout
**Goal:** Build the admin panel shell — login page, protected layout, sidebar navigation, and the stats dashboard.

**Tasks:**
- Admin login page: email + password → JWT stored in httpOnly cookie
- Protected layout: collapsible sidebar with all section links + logout
- Sidebar sections: Dashboard, News, Courses, Activities, Gallery, Events, Highlights, Home Editor, Donations, Volunteers, Contact, Settings
- Dashboard page with stat cards:
  - Total donations (amount + count)
  - New volunteer submissions (this month)
  - Published news posts
  - Upcoming events
  - Total gallery photos
- Recent activity feed (last 5 donations, last 5 volunteer signups)
- Responsive sidebar (collapses to icon-only on smaller screens)
- Breadcrumb navigation on all pages

**Deliverable:** Admin login works, dashboard loads with real data from API.

---

### Phase 5 — Admin Panel: Content Management Modules
**Goal:** Build all content management pages inside the admin panel.

**Tasks:**
- **News/Updates:** Table with search/filter, Create/Edit rich text form (with Hindi field), cover image upload via Cloudinary, publish toggle
- **Courses:** Card view, add/edit form with Google Form URL embed preview, banner upload, active toggle
- **Activities:** List + form with multiple image upload (drag & drop), Hindi title/description
- **Gallery:** Album management → click album → photo grid → drag to reorder → bulk upload → delete photos → set cover photo
- **Events:** Form with date picker, location, banner image, past/upcoming auto-detection
- **Highlights:** Timeline list + inline add/edit + drag to reorder sortOrder
- **Home Page Editor:** Live-edit hero heading, mission text (EN + HI), key numbers (e.g. "500+ Students", "10 Districts")
- **Settings:** Change admin password form, upload UPI QR image, update bank account details text

**Deliverable:** Admin can fully manage all dynamic content. Changes reflect on public site immediately.

---

### Phase 6 — Public Website: Core Layout + Home Page
**Goal:** Build the public website shell and the full Home page with all sections.

**Tasks:**
- **Shared Layout:** Navbar (logo, nav links, EN/HI toggle, Donate CTA button), Footer (links, address, social icons)
- **Mobile responsive hamburger menu**
- **EN/HI toggle:** switches all text site-wide via next-intl
- **Home Page sections:**
  - Hero: full-width image/video background, headline, mission tagline, two CTAs (Donate, Learn More) — content from HomeContent API
  - Mission Strip: 3 pillars — Remembering | Honouring | Serving with icons
  - Key Numbers: animated count-up (students helped, villages reached, courses offered, years active)
  - Latest News: 3 most recent news cards with Read More
  - Upcoming Events: next 2-3 events
  - Free Courses strip: course cards with enroll CTA
  - Photo Carousel: latest gallery photos in auto-scrolling carousel
  - Testimonials strip: 3 featured quotes
  - Donate CTA banner: full-width with Razorpay button
  - Footer

**Deliverable:** Home page live, responsive, bilingual, pulling real data from API.

---

### Phase 7 — Public Website: Dynamic Pages
**Goal:** Build all admin-managed dynamic pages on the public site.

**Tasks:**
- **Updates / News:** Grid of news cards + individual post page (slug-based, SSG), share buttons
- **Free Courses:** Course cards grid → click → course detail page with description + embedded Google Form iframe for sign-up
- **Activities & Programs:** Masonry grid of activity cards → detail page with image carousel, description, date
- **Photo Gallery:** Album grid → click album → photo lightbox viewer (full-screen, swipe-enabled)
- **Events:** Upcoming events cards (date, location, banner) + past events archive tab
- **Highlights / Milestones:** Animated vertical timeline with year markers and images
- All pages: bilingual (EN/HI toggle applies), SEO meta tags, Open Graph images

**Deliverable:** All 7 dynamic pages live and pulling data from API.

---

### Phase 8 — Public Website: Static Pages + Forms
**Goal:** Build all static pages and functional forms with submission handling.

**Tasks:**
- **About Us:** Story of Smt. Lagni Devi (rich text + portrait), Vision & Mission, Board Members grid with photos, animated founding timeline
- **Testimonials:** Quote cards with student photos and stories, carousel on mobile
- **Annual Reports:** Card list with PDF download links, year-wise organized
- **Media Coverage:** Press mention cards (outlet logo, headline, date, external link)
- **Volunteer / Join Us:** Multi-field form (name, email, phone, city, skills, message) → POST to API → success screen → email notification to admin
- **Contact:** Address, embedded Google Map, contact form → POST to API → email to admin
- **Donate:**
  - Static bank details section (account name, number, IFSC, branch)
  - UPI QR code image (managed via admin settings)
  - Razorpay payment button (custom amount input)
  - Wall of Donors: list of donor names from database
  - 80G note / tax disclaimer text

**Deliverable:** All static pages live. Both forms submit and store data. Admin receives email. Donate page fully functional.

---

### Phase 9 — Razorpay Integration + Donations Flow
**Goal:** Complete end-to-end donation flow with Razorpay, webhook, and donor wall.

**Tasks:**
- Donation form: name, email, phone, amount (preset options: ₹500, ₹1000, ₹2500, ₹5000 + custom)
- `POST /donations/create-order` → Razorpay order ID returned
- Razorpay checkout modal opens in browser
- On success: `POST /donations/verify` → validate signature → mark donation as successful in DB
- Razorpay webhook: backup confirmation handler
- Success page: thank you message, donor name, amount, transaction ID
- Wall of Donors: public list of successful donor names (opt-in checkbox on form)
- Admin donations panel: table with donor name, amount, date, status, Razorpay payment ID, export to CSV

**Deliverable:** Full donation flow working in Razorpay test mode. Admin sees all donations. Wall of Donors updates live.

---

### Phase 10 — SEO, Performance, i18n Polish, Deployment
**Goal:** Production-ready — optimized, bilingual, deployed, and documented.

**Tasks:**
- **i18n Polish:** Audit all pages for missing Hindi translations, finalize all EN/HI string files in `messages/en.json` and `messages/hi.json`
- **SEO:** 
  - `next/metadata` on every page (title, description, OG image, keywords)
  - `sitemap.xml` and `robots.txt` auto-generated
  - Schema.org JSON-LD for organization and events
- **Performance:**
  - All images via `next/image` with Cloudinary loader
  - Lazy loading for gallery and carousel sections
  - Static generation (SSG) for news/course/activity detail pages
  - ISR (Incremental Static Regeneration) — revalidate every 60s for dynamic pages
- **Accessibility:** ARIA labels, keyboard navigation, focus rings, reduced-motion support
- **PWA:** Add `manifest.json` + icons for mobile home screen install
- **Security:** Rate limiting on API (NestJS throttler), CORS lock, Helmet.js headers, input sanitization
- **Deployment:**
  - `apps/web` → Vercel
  - `apps/admin` → Vercel (separate deployment, protected)
  - `packages/api` (NestJS) → Railway
  - PostgreSQL → Railway or Supabase
  - Environment variables configured in all platforms
- **Documentation:** `README.md` with setup, env vars, deployment guide, how to add content

**Deliverable:** Both websites live on production URLs. All environment variables set. Client walkthrough of admin panel. README complete.

---

## Summary of What Each Phase Builds

| Phase | What AI Will Build |
|---|---|
| 1 | Monorepo scaffold + design system + brand tokens |
| 2 | PostgreSQL schema + Prisma + seed data |
| 3 | NestJS REST API + Cloudinary + Razorpay + email |
| 4 | Admin login + dashboard + layout |
| 5 | Admin content management (news, gallery, events, etc.) |
| 6 | Public website shell + Home page (all sections) |
| 7 | Dynamic public pages (news, courses, gallery, events, etc.) |
| 8 | Static public pages + contact/volunteer forms + donate page |
| 9 | Full Razorpay donation flow + webhook + Wall of Donors |
| 10 | SEO + i18n polish + performance + deployment |

---

## Notes for AI Executing Each Phase

- Always import shared types from `packages/types`
- Always import Prisma client from `packages/db`
- Always import shared UI components from `packages/ui`
- Brand colors are ONLY `#690A10`, `#C7A046`, `#FAF6F1`, `#1A1A1A` — no other palette
- Logo file is at `packages/ui/assets/logo.png`
- Every content model must have both English and Hindi fields (e.g. `title` + `titleHi`)
- All API routes are prefixed `/api/v1/`
- Admin routes require `Authorization: Bearer <JWT>` header
- Cloudinary returns a `secure_url` — always store this in DB, never a local path
- Razorpay is always in **test mode** until Phase 10 deployment sign-off

---

*Generated for: Lagni Devi Memorial Foundation Website Project*
*Stack: Next.js 14 + NestJS + PostgreSQL + Prisma + Cloudinary + Razorpay + Turborepo*
