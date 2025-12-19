# 🚀 Zenvexia Solutions - Digital Services Website

A modern, professional website for **Zenvexia Solutions**, a leading provider of digital transformation and technology services.

## 📋 About

Zenvexia Solutions is a comprehensive digital services platform offering:
- **Web Development** - Custom web applications with modern technologies
- **Mobile App Development** - Native and cross-platform mobile solutions
- **UI/UX Design** - Beautiful, user-centered interface design
- **IT Consulting** - Strategic technology consulting and transformation

## 🛠️ Tech Stack

### Frontend Framework & Runtime
- **Next.js 16.0.10** - React meta-framework with Turbopack
- **React 19.2.0** - UI library
- **TypeScript** - Type-safe development

### Styling & UI
- **Tailwind CSS 4.1.9** - Utility-first CSS framework
- **Radix UI** - Headless component library
  - Accordion, Alert Dialog, Avatar, Badge, Button, Card, Carousel, Checkbox, Dialog, Drawer, Dropdown Menu, Form, Hover Card, Input, Label, Menubar, Navigation Menu, Pagination, Popover, Progress, Radio Group, Scroll Area, Select, Sheet, Sidebar, Skeleton, Slider, Switch, Table, Tabs, Toast, Toggle, Tooltip
- **Lucide React** - Beautiful icon library

### Forms & Validation
- **React Hook Form 7.60.0** - Performant form management
- **Zod 3.25.76** - TypeScript-first schema validation
- **@hookform/resolvers** - Integration between React Hook Form and validation schemas

### Additional Libraries
- **Next Themes** - Dark/Light mode support
- **Sonner** - Toast notifications
- **date-fns** - Date manipulation
- **Recharts** - Data visualization
- **Input OTP** - OTP input component
- **Embla Carousel** - Carousel component
- **Vaul** - Drawer component
- **Vercel Analytics** - Analytics integration

## 📁 Project Structure

```
zenvexia-solutions-website/
├── app/                          # Next.js app directory
│   ├── page.tsx                  # Home page
│   ├── layout.tsx                # Root layout with metadata
│   ├── globals.css               # Global styles
│   ├── about/                    # About page
│   │   └── page.tsx
│   ├── blog/                     # Blog section
│   │   ├── page.tsx              # Blog listing
│   │   ├── loading.tsx           # Loading skeleton
│   │   └── [id]/                 # Dynamic blog post
│   │       └── page.tsx
│   ├── contact/                  # Contact form page
│   │   └── page.tsx
│   ├── portfolio/                # Portfolio/Projects showcase
│   │   └── page.tsx
│   ├── services/                 # Services detail page
│   │   └── page.tsx
│   ├── technologies/             # Tech stack showcase
│   │   └── page.tsx
│   ├── testimonials/             # Client testimonials
│   │   └── page.tsx
│   └── api/                      # API routes
│       └── contact/              # Contact form API endpoint
│           └── route.ts
├── components/                   # React components
│   ├── navbar.tsx                # Navigation bar
│   ├── footer.tsx                # Footer component
│   ├── theme-provider.tsx        # Dark mode provider
│   └── ui/                       # Reusable UI components
│       ├── button.tsx
│       ├── card.tsx
│       ├── form.tsx
│       ├── input.tsx
│       └── ...more components
├── hooks/                        # Custom React hooks
│   ├── use-mobile.ts             # Mobile detection hook
│   └── use-toast.ts              # Toast notification hook
├── lib/                          # Utility functions
│   └── utils.ts                  # Helper utilities (cn for classnames)
├── public/                       # Static assets
├── styles/                       # Global styles
│   └── globals.css
├── next.config.mjs               # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.mjs           # Tailwind CSS configuration
├── postcss.config.mjs            # PostCSS configuration
├── components.json               # Shadcn/ui configuration
└── package.json                  # Dependencies and scripts
```

## 🎯 Key Pages

### 1. **Home Page** (`/`)
- Hero section showcasing company value proposition
- Service highlights with icons
- CTA buttons for conversions
- Professional branding

### 2. **Services** (`/services`)
- Detailed breakdown of all service offerings
- Feature lists for each service
- Benefits and capabilities
- Call-to-action sections

### 3. **Portfolio** (`/portfolio`)
- Showcase of completed projects
- Case studies and project details
- Client success stories

### 4. **Blog** (`/blog`)
- Blog post listing
- Dynamic blog post pages with `[id]` routing
- Loading states with skeleton screens

### 5. **About** (`/about`)
- Company story and mission
- Team information
- Core values

### 6. **Testimonials** (`/testimonials`)
- Client testimonials and reviews
- Success metrics

### 7. **Technologies** (`/technologies`)
- Tech stack showcase
- Technology expertise
- Tools and frameworks used

### 8. **Contact** (`/contact`)
- Contact form with validation
- API integration for form submission
- Success/error handling

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (or compatible version)
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd zenvexia-solutions-website
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Run development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
pnpm build
pnpm start
# or
npm run build
npm start
```

### Linting

```bash
pnpm lint
# or
npm run lint
```

## 🎨 Design System

### Colors
- Uses Tailwind CSS default color palette
- Light and dark mode support via next-themes

### Typography
- **Primary Font**: Inter
- **Secondary Font**: Space Grotesk
- Responsive typography scales

### Components
All UI components are built with:
- Radix UI primitives (unstyled, accessible)
- Tailwind CSS for styling
- TypeScript for type safety

## 📱 Features

✅ **Responsive Design** - Mobile-first approach
✅ **Dark Mode** - Light/Dark theme toggle
✅ **SEO Optimized** - Metadata, structured data
✅ **Fast Performance** - Next.js with Turbopack
✅ **Type Safe** - Full TypeScript support
✅ **Accessible** - WCAG compliant components (Radix UI)
✅ **Form Validation** - React Hook Form + Zod
✅ **Analytics** - Vercel Analytics integration
✅ **Beautiful UI** - Tailwind CSS + custom components

## 🔗 API Endpoints

### Contact Form
- **POST** `/api/contact` - Submit contact form
  - Request body:
    ```json
    {
      "name": "string",
      "email": "string",
      "message": "string",
      "phone": "string (optional)"
    }
    ```

## 📦 Dependencies Overview

| Package | Version | Purpose |
|---------|---------|---------|
| next | 16.0.10 | React framework |
| react | 19.2.0 | UI library |
| typescript | ^5 | Type safety |
| tailwindcss | ^4.1.9 | Styling |
| @radix-ui/* | Various | Accessible components |
| react-hook-form | ^7.60.0 | Form management |
| zod | 3.25.76 | Schema validation |
| next-themes | ^0.4.6 | Theme management |

## 🔐 Best Practices

- ✅ Component-based architecture
- ✅ Type-safe with TypeScript
- ✅ Accessible with Radix UI
- ✅ Validated forms with Zod
- ✅ SEO optimized metadata
- ✅ Responsive design
- ✅ Error handling
- ✅ Loading states

## 🚦 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Add any required environment variables here
# Example:
# NEXT_PUBLIC_API_URL=https://api.example.com
```

## 📄 SEO

The website includes:
- Meta descriptions for all pages
- Open Graph tags for social sharing
- Structured metadata in `layout.tsx`
- Sitemap support (auto-generated by Next.js)
- Robots.txt configuration

## 🎯 Performance

- **Turbopack** for faster builds
- **Optimized images** with Next.js Image component
- **Code splitting** and lazy loading
- **CSS optimization** with Tailwind
- **Font optimization** with next/font

## 💡 Development Tips

### Adding a New Page
1. Create folder in `app/` directory
2. Add `page.tsx` file
3. Wrap with Navbar and Footer components
4. Add metadata if needed

### Adding a New Component
1. Create in `components/` or `components/ui/`
2. Use TypeScript for props
3. Follow naming conventions
4. Export from index if needed

### Styling with Tailwind
- Use utility classes directly
- Use `cn()` utility for conditional classes
- Maintain consistent spacing and colors

## 🐛 Troubleshooting

**Port 3000 already in use?**
```bash
pnpm dev -- -p 3001
```

**Build issues?**
```bash
rm -rf .next
pnpm build
```

**Module not found?**
```bash
pnpm install
```

## 📞 Contact & Support

For issues or questions related to the website, please use the contact form at `/contact` or reach out through the website channels.

## 📄 License

This project is private and proprietary to Zenvexia Solutions.

---

**Last Updated**: December 19, 2025  
**Status**: ✅ Production Ready
