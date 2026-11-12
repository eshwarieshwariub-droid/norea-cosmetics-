# NORYAE / Norea Cosmetics — Haute MERN E-Commerce Web Application

A full-stack luxury editorial e-commerce experience inspired by `eshwarieshwariub-droid/norea-cosmetics-`. Designed with a serene cream/alabaster canvas, dusty rose accents, charcoal typography, glassmorphism, and responsive micro-interactions.

---

## ✨ Features & Architecture

### Client Architecture (`/client` — Vite + React 18 + Tailwind CSS)
- **Navbar**: Sticky frosted glass navigation with brand typography, live category links, search bar, and Vanity Bag trigger.
- **Hero**: Editorial cosmetics spotlight featuring the Rose Gold Radiance Elixir with clinical rating pills and trust badges.
- **11 Dynamic Skin Concern Filter Pills**: Filter formulations across:
  1. *Fine Lines & Wrinkles*
  2. *Hyperpigmentation & Dark Spots*
  3. *Loss of Firmness*
  4. *Dehydration & Dryness*
  5. *Uneven Skin Tone*
  6. *Enlarged Pores*
  7. *Dullness & Lack of Radiance*
  8. *Sensitivity & Redness*
  9. *Blemish-Prone & Texture*
  10. *Compromised Barrier*
  11. *Sun Damage & Environmental Stress*
- **Best Sellers**: Luxury product grid with image hover zoom, INR (₹) prices, savings % tags, and Quick View modals.
- **Complexion Gradient Spectrum**: Interactive multi-tone slider spanning Fair Alabaster, Warm Sand, Golden Honey, and Midnight Espresso with matching undertone profiles.
- **AM/PM Routine Architect**: Interactive regimen builder with live bundle discounts (15% for 3 items, 20% for 4 items, 25% for 5 items) and 1-click "Add Regimen to Bag".
- **Clean Active Ingredient Library**: 4 expandable glass cards highlighting 24K Bio-Gold, Quad-Ceramides, Copper Peptides, and Plant Bakuchiol.
- **Clinical Results Section**: Interactive Before/After drag slider comparing 14-day barrier restoration.
- **Customer Reviews**: Testimonials with star ratings, skin tags, helpful upvotes, and an interactive "Write a Review" modal.
- **Cart Drawer & Checkout**: Slide-over drawer with free shipping progress bar (complimentary over ₹2,500), voucher privilege codes (`NOREA10`), and complete checkout flow with instant order confirmation.
- **Editorial Footer**: 4-column luxury layout with newsletter privilege subscription.

### Server Architecture (`/server` — Node.js + Express + MongoDB)
- **Dual-Mode High Availability**: If MongoDB is connected, uses Mongoose models (`Product`, `Order`). If MongoDB is offline, automatically activates the high-fidelity in-memory catalog and order mock store so the app operates flawlessly without interruption.
- **REST Endpoints**:
  - `GET /api/products` — Filter products by `concern`, `category`, `search`, and `sort`.
  - `GET /api/products/:id` — Retrieve product details.
  - `POST /api/products/seed` — Seed or reseed MongoDB database.
  - `POST /api/orders` — Process orders and generate bespoke order receipts.
  - `GET /api/orders` — List order records.
  - `GET /api/health` — Check server & database status.

---

## 🚀 Quick Start Guide

### 1. Installation
In the root directory:
```bash
npm install
npm install --prefix client
npm install --prefix server
```

### 2. Running the Full Stack Application
To start both server (Port 5000) and client (Port 5173) concurrently:
```bash
npm run dev
```

Or run them individually in separate terminals:
```bash
# Terminal 1 - Backend Server
cd server
npm run dev

# Terminal 2 - Frontend Client
cd client
npm run dev
```

Open your browser at `http://localhost:5173` to experience the NORYAE boutique.

---

## 🎨 Design System
- **Alabaster / Cream**: `#FAF7F2`, `#F4EFEA`, `#DECDBD`
- **Dusty Rose**: `#D4A59A`, `#C38D82`, `#9E675E`
- **Charcoal**: `#1F1D1D`, `#2E2A2A`, `#4A4543`
- **Champagne Gold**: `#D4AF37`, `#E5C378`
- **Typography**: Playfair Display (Serif) & Plus Jakarta Sans (Sans-serif)
