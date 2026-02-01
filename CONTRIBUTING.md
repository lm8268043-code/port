# Contributing Guide

Thank you for your interest in improving this portfolio website! This guide will help you understand how to customize and extend the site.

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   ├── icon.tsx           # Favicon generator
│   ├── apple-icon.tsx     # Apple touch icon
│   ├── opengraph-image.tsx # OG image for social sharing
│   ├── robots.ts          # Robots.txt configuration
│   └── sitemap.ts         # Sitemap configuration
├── components/            # React components
│   ├── Navbar.tsx        # Navigation bar
│   ├── Hero.tsx          # Landing section
│   ├── About.tsx         # About section
│   ├── Skills.tsx        # Skills showcase
│   ├── Projects.tsx      # Projects portfolio
│   ├── Experience.tsx    # Work experience
│   ├── Education.tsx     # Education & certifications
│   ├── Contact.tsx       # Contact section
│   └── Footer.tsx        # Footer
├── lib/
│   ├── data.ts           # Portfolio content (EDIT THIS!)
│   └── utils.ts          # Utility functions
└── styles/
    └── animations.css    # Custom animations
```

## Customization Guide

### 1. Update Personal Information

Edit `/src/lib/data.ts` to update:

- Personal details (name, email, phone, etc.)
- About section text
- Skills and technologies
- Projects and descriptions
- Work experience
- Education and certifications

Example:
```typescript
export const personalInfo = {
  name: "Your Name",
  title: "Your Title",
  email: "your@email.com",
  // ...
};
```

### 2. Modify Colors and Styling

The color scheme is defined in `/src/app/globals.css`:

```css
@theme {
  --color-primary: #3b82f6;    /* Blue */
  --color-secondary: #8b5cf6;  /* Purple */
  --color-accent: #f43f5e;     /* Pink */
}
```

### 3. Add New Sections

To add a new section:

1. Create a new component in `/src/components/YourSection.tsx`
2. Import and add it to `/src/app/page.tsx`
3. Add a corresponding navigation link in `Navbar.tsx`

Example component structure:
```typescript
'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function YourSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="your-section" ref={ref} className="py-20">
      {/* Your content */}
    </section>
  );
}
```

### 4. Update SEO Metadata

Edit `/src/app/layout.tsx` to modify:

- Page title
- Description
- Keywords
- Open Graph tags
- Twitter card data

### 5. Add Custom Animations

Add new animations in `/src/styles/animations.css`:

```css
@keyframes your-animation {
  from { /* initial state */ }
  to { /* final state */ }
}

.animate-your-animation {
  animation: your-animation 1s ease;
}
```

## Development Workflow

### Running Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

### Code Style

- Use TypeScript for type safety
- Follow existing component patterns
- Use Tailwind CSS utilities for styling
- Keep components modular and reusable
- Add comments for complex logic

### Component Guidelines

1. **Use Client Components for Interactivity**
   ```typescript
   'use client';
   ```

2. **Implement Animations with Framer Motion**
   ```typescript
   import { motion } from 'framer-motion';
   ```

3. **Make Responsive Design a Priority**
   - Mobile-first approach
   - Test on multiple screen sizes
   - Use Tailwind responsive utilities (sm:, md:, lg:)

4. **Optimize Performance**
   - Use `useInView` for scroll-triggered animations
   - Lazy load heavy components
   - Optimize images

## Testing

Before submitting changes:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Check for TypeScript errors**
   ```bash
   npm run lint
   ```

3. **Test responsive design**
   - Mobile (< 640px)
   - Tablet (640px - 1024px)
   - Desktop (> 1024px)

4. **Verify SEO**
   - Check meta tags in browser dev tools
   - Validate sitemap.xml
   - Test robots.txt

## Common Customizations

### Change the Color Scheme

1. Edit `globals.css` theme variables
2. Update gradient colors in components
3. Modify hover states and accent colors

### Add a Blog Section

1. Create `Blog.tsx` component
2. Add blog data to `data.ts`
3. Import in `page.tsx`
4. Add to navigation

### Integrate a CMS

Consider using:
- Contentful
- Sanity
- Strapi
- Ghost

### Add Analytics

Popular options:
- Vercel Analytics (built-in)
- Google Analytics
- Plausible
- Fathom

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## Questions or Issues?

If you encounter any problems or have questions:

1. Check existing documentation
2. Review the code comments
3. Search for similar issues
4. Create a new issue with details

## License

This project is open source and available under the MIT License.
