# Soryn Labs AI

A modern, animated marketing site for **Soryn Labs AI**, an agency delivering intelligent automation and AI solutions. Built with [React](https://react.dev) (Vite), [Tailwind CSS](https://tailwindcss.com), [Framer Motion](https://www.framer.com/motion/), and [React Hook Form](https://react-hook-form.com).

## ✨ Features

- Hero section with parallax background, animated floating tags, and bold CTA
- Animated metrics with counters highlighting business impact
- Services grid with reusable card components and hover states
- Benefits and use cases sections with scroll-triggered animations
- Fully validated contact form powered by React Hook Form and Formspree
- Dark theme, glassmorphism elements, gradient accents, and smooth transitions
- Responsive layout with mobile navigation and smooth scrolling

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

> **Note:** If `npm create vite@latest` is blocked in your environment, this repo already contains a Vite configuration so you can install dependencies and start developing immediately.

## 🛠 Configuration

1. **Formspree** – Replace the placeholder ID in `src/components/ContactForm.jsx`:
   ```js
   const formId = 'your-formspree-id';
   ```
   Visit [Formspree](https://formspree.io/) to create a form, then update the ID.

2. **Brand Content** – Update copy, imagery, or links in the section components as needed. Images are sourced from Unsplash and load lazily.

3. **SEO** – Customize the meta description and title in `index.html`.

## 📁 Project Structure

```
soryn-labs-ai/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── components/
│       ├── BenefitsSection.jsx
│       ├── ContactForm.jsx
│       ├── ContactSection.jsx
│       ├── Footer.jsx
│       ├── Hero.jsx
│       ├── Logo.jsx
│       ├── Navbar.jsx
│       ├── ServiceCard.jsx
│       ├── ServicesSection.jsx
│       ├── StatsCounter.jsx
│       ├── StatsSection.jsx
│       └── UseCasesSection.jsx
└── README.md
```

## 📄 License

This project is provided as a portfolio-ready marketing site starter. Customize it freely for your own AI services brand.
