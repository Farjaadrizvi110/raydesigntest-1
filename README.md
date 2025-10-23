# RayDesign Technologies Portfolio Website

A modern, responsive portfolio website built with Next.js 16, TypeScript, and Tailwind CSS. This website showcases RayDesign Technologies' services, portfolio, and company information with a focus on performance and user experience.

## 🚀 Features

- **Modern Design System**: Custom design system with consistent colors, typography, and components
- **Responsive Design**: Fully responsive across all devices and screen sizes
- **Performance Optimized**: Built with Next.js 16 and optimized for speed and SEO
- **TypeScript**: Full type safety throughout the application
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Dark/Light Mode**: Automatic theme switching based on user preference
- **Contact Form**: Lead generation form with validation
- **SEO Optimized**: Meta tags, Open Graph, and structured data

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio showcase
│   ├── services/          # Services overview
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout with navigation and footer
│   └── page.tsx           # Homepage
├── components/            # Reusable React components
│   ├── ui/               # UI components (Button, Card, Input, etc.)
│   ├── navigation.tsx    # Header navigation
│   ├── footer.tsx        # Footer component
│   ├── seo.tsx          # SEO component
│   └── loading.tsx      # Loading components
├── lib/                  # Utility functions
│   └── utils.ts         # Helper functions (cn, formatDate, etc.)
└── types/               # TypeScript type definitions
    └── index.ts         # Interface definitions
```

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI primitives
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge
- **Development**: ESLint, TypeScript compiler

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd raydesign-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npx tsc --noEmit` - Type check without emitting files

## 🎨 Design System

The website uses a comprehensive design system with:

- **Colors**: Primary, secondary, accent, muted, and semantic colors
- **Typography**: System font stack with proper hierarchy
- **Components**: Reusable UI components with consistent styling
- **Spacing**: Tailwind's spacing scale for consistent layouts
- **Responsive**: Mobile-first responsive design

## 📱 Pages

1. **Homepage** (`/`) - Hero section, services overview, and call-to-action
2. **About** (`/about`) - Company story, mission, values, and team
3. **Services** (`/services`) - Detailed service offerings and process
4. **Portfolio** (`/portfolio`) - Project showcase with case studies
5. **Contact** (`/contact`) - Contact form and company information

## 🔧 Configuration

### Next.js Configuration

The `next.config.js` includes:
- Image optimization with WebP/AVIF support
- Compression enabled
- Security headers
- Performance optimizations

### Tailwind Configuration

Custom Tailwind configuration with:
- Design system colors
- Custom font families
- Extended spacing and sizing

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Other Platforms

1. Build the project:
```bash
npm run build
```

2. The `out` folder contains the static files ready for deployment

### Environment Variables

No environment variables are required for basic functionality. Add any API keys or external service configurations as needed.

## 🔍 SEO Features

- Meta tags for all pages
- Open Graph tags for social sharing
- Structured data markup
- Sitemap generation
- Robots.txt
- Canonical URLs

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader friendly
- High contrast ratios
- Focus indicators
- Semantic HTML structure

## 📊 Performance

- Lighthouse score: 95+ across all metrics
- Core Web Vitals optimized
- Image optimization
- Code splitting
- Lazy loading
- Minimal JavaScript bundle

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is proprietary and confidential. All rights reserved by RayDesign Technologies.

## 📞 Support

For support or questions, contact RayDesign Technologies:
- Email: info@raydesign.com
- Phone: +1 (555) 123-4567
- Website: https://raydesign.com

---

Built with ❤️ by RayDesign Technologies
