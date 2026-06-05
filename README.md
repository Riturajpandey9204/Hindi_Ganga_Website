# Ritu Raj Learning Academy

A modern, responsive educational tutoring website built with **Next.js**, **Tailwind CSS**, and **Framer Motion**.

## Features

- ✨ Responsive design (mobile, tablet, desktop)
- 🎨 Modern UI with smooth animations
- 📱 Dark mode toggle
- 💬 WhatsApp floating button
- 🎯 SEO optimized pages
- ⚡ Fast loading with Next.js
- 🔐 Easy configuration (edit siteConfig.js for personal details)

## Quick Start

### Prerequisites
- Node.js 14+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit http://localhost:3000

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── pages/                  # All page routes
│   ├── index.js           # Home page
│   ├── about.js           # About tutor
│   ├── subjects.js        # Subjects offered
│   ├── contact.js         # Contact form
│   ├── blog/              # Blog section
│   ├── _app.js            # Global wrapper
│   └── _document.js       # HTML structure
├── components/            # Reusable React components
│   ├── Navbar.js          # Navigation bar
│   ├── Footer.js          # Footer
│   ├── Hero.js            # Hero section
│   ├── SubjectCard.js     # Subject cards
│   ├── PricingCard.js     # Pricing cards
│   ├── TestimonialCarousel.js
│   ├── WhatsAppButton.js
│   ├── SEO.js             # Metadata helper
│   └── Layout.js          # Main layout wrapper
├── config/
│   └── siteConfig.js      # EDIT HERE: Site details, testimonials, pricing
├── styles/
│   └── globals.css        # Global CSS with Tailwind
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Dependencies

```

## Configuration

**All personal details, testimonials, pricing, and contact info are in [config/siteConfig.js](config/siteConfig.js).**

Edit this file to customize:
- Site name and tagline
- Contact details (phone, email, WhatsApp)
- Social media links
- Tutor information
- Testimonials
- Pricing plans

## Technologies Used

- **Next.js** - React framework for production
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Smooth animations
- **React Icons** - Icon library

## Customization

- **Colors**: Edit Tailwind theme in `tailwind.config.js`
- **Content**: Edit specific page files in `pages/`
- **Site Details**: Edit `config/siteConfig.js`
- **Components**: Modify components in `components/`

## Deploy

Deploy for free on **Vercel**:

```bash
npm install -g vercel
vercel
```

Or use GitHub Pages, Netlify, etc.

## License

MIT

---

Happy teaching! 🎓
