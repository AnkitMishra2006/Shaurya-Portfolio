# Shaurya Shandilya - Law Student Portfolio

A modern, responsive portfolio website showcasing Shaurya Shandilya's academic journey, professional experience, and legal expertise. Built with Next.js 15, TypeScript, and Tailwind CSS, featuring a professional design with smooth animations and interactive components.

## 📋 Table of Contents

- [Demo](#demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Customization](#customization)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### 🎨 Design & User Experience

- **Responsive Design**: Fully responsive layout optimized for desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with a sophisticated color palette
- **Smooth Animations**: Fade-in animations and hover effects for enhanced user interaction
- **Accessible Components**: Built with accessibility in mind using Radix UI primitives

### 📱 Sections

- **Hero Section**: Professional profile with photo, name, title, and key information
- **About Section**: Detailed personal description with philosophy cards and badges
- **Education Section**: Academic background and coursework details
- **Skills Section**: Legal and technical competencies with categorized skill lists
- **Projects Section**: Professional experience including internships and volunteer work
- **Contact Section**: Multiple contact methods with interactive form
- **Footer**: Professional branding and copyright information

### 🛠 Functionality

- **Interactive Contact Form**: Functional contact form with validation
- **Resume Download**: Direct link to Google Drive hosted resume
- **Dark/Light Theme**: Theme switching capability with next-themes
- **Smooth Scrolling**: Navigation with smooth scroll to sections
- **Toast Notifications**: User feedback for form submissions and interactions

## 🚀 Tech Stack

### Frontend Framework

- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe JavaScript

### Styling & UI

- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful, customizable icons
- **Geist Font** - Modern typography

### Key Dependencies

- **React Hook Form** - Form state management and validation
- **Zod** - Schema validation
- **Next Themes** - Theme switching
- **Sonner** - Toast notifications
- **Class Variance Authority** - Component styling variants

## 📁 Project Structure

```
law-student-portfolio/
├── app/                          # Next.js App Router
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout component
│   └── page.tsx                 # Main portfolio page
├── components/                   # React components
│   ├── sections/                # Portfolio sections
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   ├── ui/                      # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── form.tsx
│   │   └── ... (30+ components)
│   └── theme-provider.tsx       # Theme context provider
├── lib/                         # Utilities and configuration
│   ├── constants.ts             # Portfolio data and configuration
│   ├── email-service.ts         # Email functionality
│   └── utils.ts                 # Utility functions
├── public/                      # Static assets
│   ├── images/
│   │   └── shaurya.jpeg        # Profile photo
│   └── placeholder assets
├── styles/                      # Additional styles
│   └── globals.css
├── package.json                 # Dependencies and scripts
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── next.config.mjs             # Next.js configuration
```

## 🏁 Getting Started

### Prerequisites

- **Node.js** (version 18 or higher)
- **pnpm** (recommended) or npm/yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/AnkitMishra2006/Shaurya-Portfolio.git
   cd law-student-portfolio
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start the development server**

   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the portfolio.

### Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## ⚙️ Customization

### Personal Information

Edit `lib/constants.ts` to update:

- Personal details (name, title, location, contact info)
- Education information
- Skills and competencies
- Projects and experience
- Resume link

### Styling

- **Colors**: Modify the color palette in `lib/constants.ts`
- **Fonts**: Update font configuration in `tailwind.config.ts`
- **Components**: Customize UI components in `components/ui/`

### Profile Photo

Replace `public/images/shaurya.jpeg` with your own professional photo.

### Content Sections

Each section component can be customized:

- `components/sections/AboutSection.tsx` - Personal description and philosophy
- `components/sections/EducationSection.tsx` - Academic background
- `components/sections/SkillsSection.tsx` - Professional skills
- `components/sections/ProjectsSection.tsx` - Experience and projects

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with one click

### Netlify

1. Build the project: `pnpm build`
2. Deploy the `out` folder to [Netlify](https://netlify.com)

### Other Platforms

The portfolio is a static Next.js application and can be deployed to any platform that supports Node.js or static hosting.

## 🎯 Key Features Explained

### Professional Color Scheme

- **Navy (#1A2633)**: Primary brand color for headings and key elements
- **Gold (#C1A15C)**: Accent color for highlights and borders
- **Taupe (#E4DED7)**: Background gradient for warmth
- **White (#F7F7F8)**: Clean background for content areas

### Responsive Design

- Mobile-first approach with Tailwind CSS breakpoints
- Optimized layouts for all screen sizes
- Touch-friendly interfaces on mobile devices

### Performance Optimizations

- Next.js 15 with App Router for optimal performance
- Image optimization with next/image
- Lazy loading for smooth scrolling experience
- Optimized bundle size with tree shaking

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ for the legal profession | © 2024 Shaurya Shandilya Portfolio**
