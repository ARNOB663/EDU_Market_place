# East Delta Marketplace — Implementation Plan

A full-stack multi-vendor e-commerce platform for East Delta University, built with **Next.js 15 (App Router)**, vanilla CSS, and mock data for the frontend MVP.

> [!IMPORTANT]
> This is a **frontend-only MVP**. All data is mocked via static JSON/JS files. Backend integration (API routes, database, auth) will be a later phase. The goal now is to build every page, component, and layout with full interactivity (client-side state for cart, filters, etc.) and stunning visual design.

---

## Brand & Design System

| Token | Value |
|---|---|
| **Primary (Maroon)** | `#5C0029` — deep burgundy/maroon |
| **Primary Dark** | `#3D001B` — darker maroon for hover/active states |
| **Primary Light** | `#7A1043` — lighter maroon for subtle backgrounds |
| **Accent (Gold)** | `#D4A017` — amber/gold for CTAs, highlights, badges |
| **Accent Light** | `#F0C850` — lighter gold for hover, backgrounds |
| **Surface** | `#FFFFFF` — card backgrounds |
| **Background** | `#F8F5F2` — warm off-white page background |
| **Text Primary** | `#1A1A2E` — near-black for body text |
| **Text Secondary** | `#6B7280` — muted gray for captions |
| **Success** | `#10B981` |
| **Warning** | `#F59E0B` |
| **Error** | `#EF4444` |
| **Border** | `#E5E7EB` |
| **Font Family** | `Inter` (Google Fonts) — clean, modern, highly readable |
| **Border Radius** | `8px` cards, `6px` inputs, `24px` pills/badges |
| **Shadows** | Soft `0 2px 12px rgba(0,0,0,0.06)` |

---

## Technology Choices

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, `src/` directory) |
| Language | TypeScript |
| Styling | Vanilla CSS with CSS custom properties (no Tailwind) |
| Fonts | Inter via Google Fonts (`next/font`) |
| Icons | Lucide React |
| Charts | Recharts (for dashboard analytics) |
| State | React Context (cart, auth simulation) |
| Images | `next/image` + generated placeholder images |
| Package Manager | npm |

---

## Project Structure

```
e:\EDU e-com\
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # Root layout (font, global CSS)
│   │   ├── page.tsx                    # Home / Landing
│   │   ├── globals.css                 # Design system + global styles
│   │   │
│   │   ├── (public)/                   # Route group: public pages
│   │   │   ├── shop/page.tsx
│   │   │   ├── product/[id]/page.tsx
│   │   │   ├── category/[slug]/page.tsx
│   │   │   ├── store/[slug]/page.tsx
│   │   │   ├── search/page.tsx
│   │   │   ├── cart/page.tsx
│   │   │   ├── checkout/page.tsx
│   │   │   ├── order-success/page.tsx
│   │   │   ├── become-seller/page.tsx
│   │   │   ├── seller-application/page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── faq/page.tsx
│   │   │   ├── terms/page.tsx
│   │   │   └── privacy/page.tsx
│   │   │
│   │   ├── (auth)/                     # Route group: auth pages
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   ├── forgot-password/page.tsx
│   │   │   └── reset-password/page.tsx
│   │   │
│   │   ├── (dashboard)/                # Route group: customer dashboard
│   │   │   └── dashboard/
│   │   │       ├── layout.tsx
│   │   │       ├── page.tsx            # Overview
│   │   │       ├── profile/page.tsx
│   │   │       ├── addresses/page.tsx
│   │   │       ├── orders/page.tsx
│   │   │       ├── orders/[id]/page.tsx
│   │   │       ├── wishlist/page.tsx
│   │   │       ├── reviews/page.tsx
│   │   │       └── notifications/page.tsx
│   │   │
│   │   ├── (seller)/                   # Route group: seller dashboard
│   │   │   └── seller/
│   │   │       ├── layout.tsx
│   │   │       ├── page.tsx            # Overview
│   │   │       ├── store/page.tsx
│   │   │       ├── products/page.tsx
│   │   │       ├── products/new/page.tsx
│   │   │       ├── products/[id]/edit/page.tsx
│   │   │       ├── orders/page.tsx
│   │   │       ├── orders/[id]/page.tsx
│   │   │       ├── analytics/page.tsx
│   │   │       ├── earnings/page.tsx
│   │   │       ├── reviews/page.tsx
│   │   │       └── notifications/page.tsx
│   │   │
│   │   └── (admin)/                    # Route group: admin panel
│   │       └── admin/
│   │           ├── layout.tsx
│   │           ├── page.tsx            # Overview
│   │           ├── users/page.tsx
│   │           ├── sellers/page.tsx
│   │           ├── products/page.tsx
│   │           ├── categories/page.tsx
│   │           ├── orders/page.tsx
│   │           ├── payments/page.tsx
│   │           ├── commission/page.tsx
│   │           ├── reports/page.tsx
│   │           ├── reviews/page.tsx
│   │           ├── homepage/page.tsx
│   │           ├── notifications/page.tsx
│   │           ├── settings/page.tsx
│   │           ├── roles/page.tsx
│   │           └── analytics/page.tsx
│   │
│   ├── components/
│   │   ├── ui/                         # Reusable primitives
│   │   │   ├── Button.tsx / Button.module.css
│   │   │   ├── Card.tsx / Card.module.css
│   │   │   ├── Input.tsx / Input.module.css
│   │   │   ├── Badge.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Table.tsx
│   │   │   ├── Tabs.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Rating.tsx
│   │   │   └── Pagination.tsx
│   │   ├── layout/
│   │   │   ├── Navbar.tsx / Navbar.module.css
│   │   │   ├── Footer.tsx / Footer.module.css
│   │   │   ├── DashboardSidebar.tsx
│   │   │   ├── SellerSidebar.tsx
│   │   │   └── AdminSidebar.tsx
│   │   └── sections/                   # Page-specific sections
│   │       ├── HeroSection.tsx
│   │       ├── FeaturedProducts.tsx
│   │       ├── FeaturedCategories.tsx
│   │       ├── TopSellers.tsx
│   │       ├── HowItWorks.tsx
│   │       ├── Testimonials.tsx
│   │       └── ProductCard.tsx
│   │
│   ├── data/                           # Mock data
│   │   ├── products.ts
│   │   ├── categories.ts
│   │   ├── sellers.ts
│   │   ├── orders.ts
│   │   ├── users.ts
│   │   └── reviews.ts
│   │
│   ├── context/                        # React Context
│   │   ├── CartContext.tsx
│   │   └── AuthContext.tsx
│   │
│   └── lib/                            # Utility functions
│       ├── utils.ts
│       └── constants.ts
│
├── public/
│   └── images/                         # Generated images & assets
│
├── package.json
├── tsconfig.json
└── next.config.ts
```

---

## Proposed Changes

### Phase 1: Project Foundation

#### [NEW] Next.js project initialization
- Run `npx -y create-next-app@latest ./ --typescript --eslint --src-dir --app --no-tailwind --import-alias "@/*"`
- Install additional deps: `lucide-react`, `recharts`

#### [NEW] [globals.css](file:///e:/EDU%20e-com/src/app/globals.css)
Complete design system with all CSS custom properties, utility classes, responsive breakpoints, animations, and component base styles.

#### [NEW] UI Components (`src/components/ui/`)
All reusable primitives: Button, Card, Input, Badge, Modal, Table, Tabs, Select, Rating, Pagination — each with CSS module styling using the design system tokens.

#### [NEW] Layout Components (`src/components/layout/`)
Navbar, Footer, DashboardSidebar, SellerSidebar, AdminSidebar — responsive, with mobile hamburger menu, role-aware navigation.

---

### Phase 2: Public Pages

#### [NEW] [page.tsx](file:///e:/EDU%20e-com/src/app/page.tsx) — Home / Landing
Hero section, search, featured categories carousel, featured products grid, verified sellers, how-it-works steps, testimonials, promotional banners.

#### [NEW] Shop, Product Detail, Category, Store Profile, Search, Cart, Checkout, Order Success pages
Full e-commerce flow with filters, sort, gallery, reviews, cart management, checkout form, and confirmation.

---

### Phase 3: Auth Pages
Login, Register, Forgot/Reset Password — clean centered card layouts with form validation UI.

---

### Phase 4: Become a Seller Flow
Seller landing page with benefits + Seller application form with all fields (name, student ID, department, uploads).

---

### Phase 5: Static Pages
About, Contact, FAQ, Terms, Privacy — professionally laid-out informational pages.

---

### Phase 6: Customer Dashboard
Sidebar layout with overview widgets, profile management, address CRUD, order list/detail, wishlist, reviews, notifications.

---

### Phase 7: Seller Dashboard
Sidebar layout with revenue charts, store settings, product CRUD table, order management with status updates, analytics charts, earnings/payout view, review management.

---

### Phase 8: Admin Panel
Full admin sidebar with overview stats, user/seller/product/category/order/payment management tables, commission settings, reports & disputes, review moderation, homepage content management, system settings, role permissions, analytics dashboards.

---

### Phase 9: Context & Data

#### [NEW] Mock Data (`src/data/`)
Realistic mock products, categories, sellers, orders, users, reviews — enough to fill every page convincingly.

#### [NEW] Context Providers (`src/context/`)
- `CartContext` — add/remove/update cart items, persist in localStorage
- `AuthContext` — simulated login/role switching (guest → customer → seller → admin)

---

## Build Order

| Step | Pages | Est. Files |
|---|---|---|
| 1 | Project init + design system + UI components | ~20 |
| 2 | Navbar, Footer + Home page | ~10 |
| 3 | Shop + Product Detail + Category | ~8 |
| 4 | Cart + Checkout + Order Success | ~5 |
| 5 | Auth pages (Login, Register, Forgot, Reset) | ~5 |
| 6 | Become Seller + Seller Application | ~3 |
| 7 | Store Profile + Search Results | ~3 |
| 8 | Static pages (About, Contact, FAQ, Terms, Privacy) | ~5 |
| 9 | Customer Dashboard (all pages) | ~12 |
| 10 | Seller Dashboard (all pages) | ~15 |
| 11 | Admin Panel (all pages) | ~18 |
| 12 | Context providers + mock data + polish | ~10 |

---

## Verification Plan

### Automated
- Run `npm run build` after each phase to verify zero TypeScript/build errors
- Run `npm run dev` and verify pages load without console errors

### Browser Testing (via browser tool)
After each major phase:
1. Navigate to each new page and verify it renders correctly
2. Test responsive behavior (resize browser)
3. Verify navigation links work
4. Test interactive elements (filters, cart add/remove, form inputs)
5. Test role-based navigation visibility

### Manual Verification (User)
- Review visual design matches EDU brand colors (maroon + gold)
- Verify mobile responsiveness on actual mobile device
- Review overall UX flow: browse → product → cart → checkout
- Review dashboard layouts for customer, seller, and admin roles
