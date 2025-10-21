# WELLSTEAD

> One trusted team for life's transitions.

A production-ready, premium home services web application built with Next.js 14, TypeScript, and Tailwind CSS. WELLSTEAD offers deep cleaning, handyman services, and comprehensive move-ready packages in Seattle, WA.

![WELLSTEAD](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss)

## Features

- 🎨 **Premium Dark Theme** - Sophisticated design with custom color palette and design tokens
- ♿ **Accessible** - WCAG AA+ compliant with keyboard navigation and screen reader support
- 📱 **Responsive** - Mobile-first design optimized for all devices
- 🚀 **Performance** - Optimized for Core Web Vitals (Lighthouse 90+)
- 🔍 **SEO Ready** - Complete metadata, JSON-LD schemas, and sitemap
- 📝 **Multi-step Booking** - Intuitive 5-step booking form with validation
- 🎭 **Animations** - Subtle Framer Motion animations with reduced motion support
- 🧪 **Tested** - E2E tests with Playwright

## Tech Stack

### Core
- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)

### Libraries
- **Forms:** React Hook Form + Zod validation
- **Icons:** Lucide React
- **Animation:** Framer Motion
- **Analytics:** Vercel Analytics
- **Images:** Next/Image with AVIF/WebP support

### Testing
- **E2E:** Playwright
- **Unit:** Vitest + React Testing Library

## Getting Started

### Prerequisites

- Node.js 18+ or 20+
- npm, pnpm, or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/wellstead.git
cd wellstead
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development

### Project Structure

```
wellstead/
├── app/                          # Next.js App Router
│   ├── components/              # Shared components
│   │   ├── BeforeAfterSlider.tsx
│   │   ├── BookingForm.tsx
│   │   ├── ContactCard.tsx
│   │   ├── CtaBanner.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── ServiceCard.tsx
│   │   └── TestimonialCarousel.tsx
│   ├── api/                     # API routes
│   │   └── book/route.ts        # Booking endpoint
│   ├── services/page.tsx        # Services page
│   ├── work/page.tsx            # Gallery page
│   ├── testimonials/page.tsx    # Testimonials page
│   ├── book/page.tsx            # Booking page
│   ├── contact/page.tsx         # Contact page
│   ├── legal/                   # Legal pages
│   │   ├── privacy/page.tsx
│   │   └── terms/page.tsx
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles + design tokens
│   └── sitemap.ts               # Sitemap generator
├── components/ui/               # shadcn/ui components
├── lib/                         # Utilities
├── tests/e2e/                   # Playwright tests
├── public/                      # Static assets
└── README.md
```

### Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Testing
npm run test         # Run unit tests (Vitest)
npm run test:e2e     # Run E2E tests (Playwright)
npm run type-check   # TypeScript type checking
```

### Design Tokens

Custom CSS variables are defined in `app/globals.css`:

```css
--bg: #0A0D1A           /* Deep navy background */
--surface: #111424      /* Card/surface color */
--text: #F5F7FA         /* Primary text */
--muted: #C8CFDA        /* Muted text */
--accent: #7CA9FF       /* Primary accent */
--accent-600: #5F8FEF   /* Accent hover state */
--line: rgba(255,255,255,0.06)  /* Borders */
```

### Typography

- **Headings:** Montserrat (600-700 weight)
- **Body/UI:** Inter (400-500 weight)
- **Letter spacing:** +0.02em on headings

## Key Components

### BeforeAfterSlider
Accessible image comparison slider with:
- Mouse/touch drag support
- Keyboard navigation (arrow keys)
- ARIA labels for screen readers

### BookingForm
Multi-step form with:
- 5 steps: Service → Property → Schedule → Contact → Review
- Zod schema validation
- Inline error messages
- Progress indicator
- Data persistence across steps

### TestimonialCarousel
Auto-playing carousel with:
- Auto-advance (5s interval)
- Pause on hover
- Manual navigation
- Touch/swipe support
- Keyboard accessible

## API Routes

### POST /api/book

Book a service. Validates request with Zod schema.

**Request Body:**
```json
{
  "service": "cleaning" | "handyman" | "move-ready",
  "address": "string",
  "bedrooms": number,
  "bathrooms": number,
  "sqft": number,
  "pets": boolean,
  "date": "ISO date string",
  "timeWindow": "9-11" | "1-3" | "3-5",
  "notes": "string",
  "name": "string",
  "phone": "string",
  "email": "string",
  "source": "web" | "qr"
}
```

**Response:**
```json
{
  "ok": true,
  "message": "Booking received successfully",
  "bookingId": "WELL-1234567890"
}
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy (zero configuration needed)

### Environment Variables

For production, set these optional variables:

```env
# Email (Nodemailer)
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-password

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Build Command

```bash
npm run build
```

### Start Command

```bash
npm run start
```

## Performance

Target metrics (Lighthouse):
- **Performance:** ≥ 90
- **Accessibility:** ≥ 95
- **Best Practices:** ≥ 95
- **SEO:** ≥ 95

Optimizations:
- Next/Image with AVIF/WebP
- Font optimization with next/font
- Route prefetching
- Static page generation where possible
- CSS-in-JS with zero runtime
- Code splitting

## Accessibility

- ✅ WCAG AA+ color contrast
- ✅ Keyboard navigation throughout
- ✅ Focus indicators on all interactive elements
- ✅ ARIA labels on complex components
- ✅ Semantic HTML
- ✅ `prefers-reduced-motion` support

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android 10+)

## Testing

### Run E2E Tests

```bash
# Install Playwright browsers (first time only)
npx playwright install

# Run tests
npm run test:e2e

# Run in headed mode
npx playwright test --headed

# Run specific test
npx playwright test booking
```

### Coverage

The test suite covers:
- ✅ Full booking flow (happy path)
- ✅ Form validation
- ✅ Navigation between pages
- ✅ Keyboard accessibility
- ✅ BeforeAfterSlider interaction

## Future Enhancements

- [ ] Integrate with scheduling system (Calendly/ResOS)
- [ ] Email notifications (Nodemailer)
- [ ] SMS confirmations (Twilio)
- [ ] Payment processing (Stripe)
- [ ] Admin dashboard
- [ ] Customer portal
- [ ] Review/rating system
- [ ] Blog/CMS integration

## License

© 2025 WELLSTEAD. All rights reserved.

## Support

For questions or issues, please contact:
- Email: info@wellstead.com
- Phone: (206) 555-1234

---

**Built with ❤️ in Seattle**
