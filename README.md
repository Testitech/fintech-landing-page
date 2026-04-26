# Vaultly 💜

A modern fintech web app built for speed, security, and clarity. Vaultly helps users send, save, and manage their money smarter — all in one place.

---

## Tech Stack

- **React** + **TypeScript**
- **Tailwind CSS** — utility-first styling
- **GSAP** + **@gsap/react** — animations & marquee
- **Heroicons** — icon library
- **tailwind-merge** — conflict-free class merging
- **Vite** — build tool

---

## Getting Started

### Prerequisites

Make sure you have **Node.js** (v18+) and **npm** installed.

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/vaultly.git

# Navigate into the project
cd vaultly

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be running at `http://localhost:5173`

---

## Project Structure

```
vaultly/
├── public/
│   ├── favicon.svg
│   └── og-image.png
├── src/
│   ├── assets/
│   │   └── logo/         # Brand partner logos (SVGs)
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Features.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── Marquee.tsx
│   │   └── CTA.tsx
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── tailwind.config.ts
└── tsconfig.json
```

---

## Brand Colors

| Token       | Hex       | Usage                        |
|-------------|-----------|------------------------------|
| Primary     | `#1D164D` | Navbars, cards, surfaces     |
| Secondary   | `#6366F1` | Buttons, links, active states|
| Accent      | `#22D3EE` | Highlights, stats, hover     |
| Background  | `#0B0F19` | Page background              |

---

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

---

## License

MIT © Vaultly