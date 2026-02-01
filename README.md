# Bhumika Tewari - Portfolio Website

A modern, fully responsive portfolio website showcasing the work and expertise of Bhumika Tewari, a Full-Stack & AI Engineer.

## 🚀 Features

- **Modern Design**: Clean, professional aesthetic with smooth animations and transitions
- **Fully Responsive**: Mobile-first approach ensuring perfect display on all devices
- **Performance Optimized**: Built with Next.js 15 for optimal speed and SEO
- **Smooth Animations**: Powered by Framer Motion for engaging user experience
- **Accessible**: ARIA labels, semantic HTML, and keyboard navigation support
- **SEO Friendly**: Comprehensive meta tags, sitemap, and robots.txt

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📋 Sections

1. **Hero/Landing** - Animated introduction with name, title, and call-to-action buttons
2. **About** - Professional summary and key highlights
3. **Skills** - Categorized technical skills with visual cards
4. **Projects** - Featured projects with descriptions, tech stacks, and features
5. **Experience** - Work history in timeline format
6. **Education & Certifications** - Academic background and professional certifications
7. **Contact** - Contact information and form for reaching out

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd project
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Build for Production

```bash
npm run build
npm run start
```

## 🎨 Customization

All content is centralized in `/src/lib/data.ts` for easy updates:
- Personal information
- Skills and technologies
- Projects
- Work experience
- Education and certifications

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔧 Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout with metadata
│   ├── page.tsx          # Home page
│   ├── globals.css       # Global styles
│   └── sitemap.ts        # SEO sitemap
├── components/
│   ├── Navbar.tsx        # Navigation component
│   ├── Hero.tsx          # Hero section
│   ├── About.tsx         # About section
│   ├── Skills.tsx        # Skills showcase
│   ├── Projects.tsx      # Projects portfolio
│   ├── Experience.tsx    # Work experience timeline
│   ├── Education.tsx     # Education & certifications
│   ├── Contact.tsx       # Contact section
│   └── Footer.tsx        # Footer component
├── lib/
│   ├── data.ts           # Portfolio content data
│   └── utils.ts          # Utility functions
└── styles/
    └── animations.css    # Custom animations
```

## 🌐 Deployment

This project is optimized for deployment on Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 📄 License

This project is open source and available under the MIT License.

## 👤 Contact

**Bhumika Tewari**
- Email: bhumikatewariit@gmail.com
- Phone: +91 8420399560
- Location: Kolkata, India
- GitHub: [github.com/bhumikatewari](https://github.com/bhumikatewari)
- LinkedIn: [linkedin.com/in/bhumikatewari](https://linkedin.com/in/bhumikatewari)

---

Built with ❤️ using Next.js, React, TypeScript & Tailwind CSS
