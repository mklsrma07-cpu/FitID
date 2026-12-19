# FitID — Your Universal Size Profile

> **One profile. Multiple brands. Zero guesswork. Zero returns.**

🌐 **Live Production App:** [https://fitid-beta.vercel.app](https://fitid-beta.vercel.app)  
📦 **GitHub Repository:** [https://github.com/mklsrma07-cpu/FitID](https://github.com/mklsrma07-cpu/FitID)

FitID is a mobile-first web app built with **React, Vite, Tailwind CSS, and Framer Motion**. Users enter their body measurements once and instantly see their recommended clothing size across every major fashion brand, with dedicated **Women's and Men's sections** driven by official brand datasets.

---

## ✨ Features

- **Adaptive Editorial Color Theme**: Velvet midnight backdrop (`#08090F`) with translucent glass cards and dynamic section palettes — **Velvet Rose & Royal Indigo** for Women's and **Midnight Sapphire & Arctic Cyan** for Men's — with emerald match-confidence accents.
- **Mobile-First Vector Topology**: Interactive body silhouette that scrolls naturally on mobile (no sticky occlusion) and stays pinned beside the form on desktop, plus real `CM` ↔ `IN` unit conversion.
- **Dedicated Women's & Men's Sections**:
  - **Women's Section**: Includes female anatomical silhouette with **Bust**, **Waist**, and **Hips** measurement guides, feminine presets, and dress/skirt support.
  - **Men's Section**: Includes male anatomical silhouette with **Chest**, **Waist**, and **Shoulder** guides.
- **Official Online Brand Datasets**: Sourced directly from official brand size guides:
  - **ZARA** (European Slim & Tailored)
  - **MANGO** (Mediterranean Chic)
  - **H&M** (Scandinavian Standard)
  - **UNIQLO** (Clean Minimalist Cut)
  - **LEVI'S** (Authentic Denim Heritage)
  - **URBANIC** (Youth Fast-Fashion)
  - **ASOS DESIGN** (Contemporary London Trend)
  - **BEWAKOOF** (Relaxed Casual Streetwear)
  - **SNITCH** (Tailored Fast-Fashion Slim)
  - **NIKE** (Performance Athletic)
- **Precision Vector Topology**: Interactive line-art body silhouettes that dynamically highlight the active measurement zone in real-time.
- **Size Matching Engine**: Real-time multi-brand tolerance algorithm calibrating bust/chest, waist, and hip ratios with fit preference adjustments (**Fitted / Slim**, **Regular**, **Relaxed**).
- **India Store Product Picks (₹ INR)**: No fake simulations — every brand links straight to its real Indian storefront (**Zara India, H&M India, Uniqlo India, Mango on Myntra, Levi's India, Urbanic on Myntra, ASOS DESIGN on AJIO, Bewakoof, Snitch, Nike India**) with curated tee suggestions, typical INR pricing, personalized fit notes, and direct buy links.
- **Digital Pass & Storage**: Stores profile locally via `localStorage` with a shareable digital pass modal.

---

## 🛠 Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/) + Custom SVG Vector Anatomy
- **Effects**: [Canvas Confetti](https://github.com/catdad/canvas-confetti)

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/mklsrma07-cpu/FitID.git
cd FitID
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production
```bash
npm run build
```

---

## 📄 License

MIT © [Mukul Sharma](https://github.com/mklsrma07-cpu)
