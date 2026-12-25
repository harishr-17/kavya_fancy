# Kavya Fancy Store — Full-Stack Boutique Web App

A modern, responsive Indian fancy store website built with **React + Vite + Tailwind CSS** on the frontend and **Node.js + Express.js** on the backend. Uses local JSON file storage via a clean repository abstraction layer so **MongoDB** can be integrated cleanly in Phase 2 without rewriting controllers or routes.

## Project Structure

```
kavya_fancy/
├── backend/       # Node.js + Express REST API, JWT auth, Multer local uploads, JSON repositories
└── frontend/      # React + Vite + Tailwind CSS storefront & protected /admin panel
```

## Quick Start

### 1. Start the Backend API (port 5000)
```bash
cd backend
npm install
npm run dev
```
Backend runs at `http://localhost:5000`. Configure settings in `backend/.env` (see `backend/.env.example`).

### 2. Start the Frontend (port 5173)
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`. Configure API URL and WhatsApp number in `frontend/.env` (see `frontend/.env.example`).

## Admin Panel

- **URL:** `http://localhost:5173/admin`
- **Default Email:** `admin@kavyafancy.com`
- **Default Password:** `KavyaAdmin@123` (configurable in `backend/.env`)

## Key Features

### Customer Website
- No login required to browse or order
- Editorial pastel pink, cream, white & soft gold boutique design
- Hero carousel & special offer promotional banners
- All 8 categories: Bangles, Earrings, Jewellery, Cosmetics, Hair Accessories, Toys, Gift Items, Other Fancy Items
- Live search, category filtering, featured/new/in-stock toggles & price sorting
- Product detail pages with gallery, specs, stock status & related items
- Shopping bag with quantity management & pre-filled **WhatsApp ordering**

### Admin Dashboard (`/admin`)
- JWT-protected authentication with middleware
- Overview statistics & category distribution chart
- Full Product CRUD with local image upload & live preview
- Quick toggles for Availability, Featured & New Arrival labels
- Category management & Promotional Banner manager

### Phase 2 MongoDB Readiness
All data access lives inside `backend/src/repositories/` (`productRepository.js`, `categoryRepository.js`, `bannerRepository.js`, `adminRepository.js`). Swap their internals to Mongoose models without modifying Express routes or frontend code.
