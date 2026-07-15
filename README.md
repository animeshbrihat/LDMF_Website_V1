# Lagni Devi Memorial Foundation (LDMF) Website Project

This is the monorepo workspace for the Lagni Devi Memorial Foundation.

## Monorepo Structure
- `apps/web`: Next.js 14 public-facing bilingual website.
- `apps/admin`: Next.js 14 administrator dashboard.
- `packages/api`: NestJS REST backend API.
- `packages/db`: Prisma schema & PostgreSQL migrations.
- `packages/ui`: Shared layout & UI components (shadcn/ui style).
- `packages/types`: Shared TypeScript interfaces.

---

## Getting Started

### 1. Prerequisite Installations
Ensure you have Node.js 18+ and `pnpm` installed globally.

### 2. Configuration & Environment Variables

Copy the `.env.example` configurations to `.env` files in their respective folders:

#### Backend API (`packages/api/.env`)
Create a `.env` file under `packages/api/` with:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/lagnidevi?schema=public"
JWT_SECRET="your-jwt-auth-token-secret"
CLOUDINARY_CLOUD_NAME="your-cloudinary-name"
CLOUDINARY_API_KEY="your-cloudinary-key"
CLOUDINARY_API_SECRET="your-cloudinary-secret"
RAZORPAY_KEY_ID="rzp_test_placeholder" # Replace with real test key
RAZORPAY_KEY_SECRET="rzp_test_secret"   # Replace with real test secret
RAZORPAY_WEBHOOK_SECRET="rzp_webhook_secret_placeholder"
```

#### Public Website (`apps/web/.env`)
Create a `.env` file under `apps/web/` with:
```env
NEXT_PUBLIC_API_URL="http://localhost:4000/api/v1"
NEXT_PUBLIC_SITE_URL="https://lagnidevi.org"
```

---

## Commands & Development

Install dependencies:
```bash
pnpm install
```

Generate Prisma Client and apply migrations:
```bash
pnpm --filter @ldmf/db prisma migrate dev
```

Run all services in development mode:
```bash
pnpm dev
```
- Public Website: http://localhost:3000
- Admin Panel: http://localhost:3001
- Backend REST API: http://localhost:4000/api/v1
