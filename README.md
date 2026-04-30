<div align="center">
  <h1>✨ SilkArt: Premium E-Commerce Platform</h1>
  <p><strong>Enterprise-grade digital boutique for authentic Dharmavaram, Banarasi, and Kanjeevaram silk sarees.</strong></p>
  
  [![React](https://img.shields.io/badge/React-18.x-blue?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
  [![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js)](https://nodejs.org/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  [![Stripe](https://img.shields.io/badge/Stripe-Payments-008CDD?style=for-the-badge&logo=stripe)](https://stripe.com/)
</div>

<br />

## 📖 Overview
SilkArt is a highly scalable, modern e-commerce platform designed to bring the authenticity and heritage of Indian silk weavers directly to consumers. Built with a focus on **premium UI/UX**, the platform features "Amazon-style" faceted search algorithms, AI-powered virtual try-ons, and a "Flipkart-style" multi-vendor dashboard that empowers local weavers to sell their inventory globally.

---

## 🚀 Key Features
*   **Faceted Catalog Search:** Instantaneous filtering across Fabric, Occasion, Color, and Price without page reloads.
*   **AI Virtual Try-On (AR):** Seamless bridging to Python/Stable Diffusion models allowing users to upload a selfie and digitally drape sarees.
*   **Multi-Vendor Architecture:** Dedicated `/vendor` dashboard for individual weavers to manage inventory, track shipping, and receive automated commission splits via Stripe Connect.
*   **Intelligent Bundling:** Algorithmic "Frequently Bought Together" engine to increase Average Order Value (AOV).
*   **PWA Ready:** Installable as a native application on iOS and Android devices for an offline-first mobile shopping experience.

---

## 💻 Tech Stack
### Frontend
*   **Framework:** React 18 + TypeScript (Powered by Vite)
*   **State Management:** Zustand (Global Cart, Wishlist, User Auth)
*   **Styling:** Tailwind CSS + Shadcn UI (Radix Primitives)
*   **Routing:** React Router v6

### Backend (Microservice Ready)
*   **Runtime:** Node.js + Express
*   **Payments:** Stripe Checkout & Stripe Connect API
*   **Notifications:** Twilio WhatsApp API
*   **AI Engine:** OpenAI SDK
*   **Database ORM:** Prisma

---

## 📂 Project Structure

```text
silkart/
├── server/                     # Backend Node.js Express Environment
│   ├── prisma/                 # Database schema and migrations
│   ├── src/
│   │   ├── ai.ts               # OpenAI Virtual Try-On & Recommendation Routes
│   │   ├── auth.ts             # JWT Authentication Controller
│   │   ├── stripe.ts           # Payment Gateway Controller
│   │   ├── whatsapp.ts         # Twilio Order Notification Controller
│   │   └── index.ts            # Main Express Server Entry
│   ├── .env                    # Backend API Keys (Stripe, Twilio, DB)
│   └── package.json            # Backend dependencies
│
├── src/                        # Frontend React Application
│   ├── assets/                 # High-resolution Saree Imagery & Logos
│   ├── components/             # Reusable UI Components
│   │   ├── ui/                 # Shadcn Radix Primitives
│   │   ├── Layout.tsx          # Global Layout Wrapper
│   │   ├── Header.tsx          # Mega-Menu & Wishlist Drawer Navbar
│   │   └── SareeCarousel.tsx   # Algorithmic Hero Carousel
│   ├── pages/                  # Route Components
│   │   ├── ExplorePage.tsx     # Faceted Search Catalog
│   │   ├── SareeDetailPage.tsx # Reviews, Bundles, and Q&A Engine
│   │   └── VendorDashboard.tsx # Multi-Weaver Inventory Portal
│   ├── store.ts                # Zustand Global State
│   └── App.tsx                 # Core Routing Engine
│
├── vite.config.ts              # Vite & PWA Configuration
├── tailwind.config.ts          # Fluid Typography & Design System
└── README.md                   # Documentation
```

---

## 🛠️ Getting Started
### Prerequisites
*   Node.js (v18+)
*   Stripe Account (For Test API Keys)
*   Twilio Account (For WhatsApp tracking)

### Running Locally
1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/silkart.git
   cd silkart
   ```

2. **Start the Frontend**
   ```bash
   npm install
   npm run dev
   ```

3. **Start the Backend**
   ```bash
   cd server
   npm install
   npm run dev
   ```

---

<div align="center">
  <i>Built with ❤️ for Indian Weavers</i>
</div>
