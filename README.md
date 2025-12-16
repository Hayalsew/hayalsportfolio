# Hayal's Portfolio

Premium personal portfolio website for Hayalsew Asrat, Alemu - Elite Full-Stack Developer.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Email:** Nodemailer
- **Deployment:** Vercel

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
hayalsportfolio/
├── app/
│   ├── api/
│   │   └── contact/          # Contact form API route
│   ├── contact/               # Contact page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── sections/             # Page sections
│   ├── contact-form.tsx      # Contact form component
│   ├── footer.tsx            # Footer component
│   ├── header.tsx            # Header component
│   └── theme-provider.tsx    # Theme provider
├── lib/
│   └── utils.ts              # Utility functions
└── public/
    └── images/               # Images folder (add your images here)
```

## 🖼️ Images Setup

Add your images to the `public/images/` directory:
- `profile.jpg` - Your profile picture for the About section
- `portfolio.jpg` - Portfolio project screenshot
- Add other project images as needed

## ✨ Features

- ✅ Dark mode with light mode toggle
- ✅ Responsive design (mobile-first)
- ✅ SEO optimized
- ✅ Contact form with email integration
- ✅ Smooth animations
- ✅ Professional UI/UX

## 📧 Email Configuration

For Gmail:
1. Enable 2-Step Verification
2. Generate an App Password
3. Use the App Password in `.env.local`

## 🚀 Deployment

Deploy to Vercel:
1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

## ⚙️ Configuration

All site configuration is centralized in `lib/config.ts`. Update the following:

- **Social Media Links**: Update your GitHub, LinkedIn, Instagram, and Telegram URLs
- **Contact Information**: Update email and phone number
- **Site URL**: Update for production deployment
- **Navigation Links**: Customize navigation menu items

## ✨ Advanced Features

- ✅ **Scroll Animations**: Smooth fade-in animations on scroll
- ✅ **Scroll-to-Top Button**: Appears after scrolling 300px
- ✅ **Structured Data (JSON-LD)**: Enhanced SEO with schema.org markup
- ✅ **Accessibility**: ARIA labels, keyboard navigation, focus states
- ✅ **Performance Optimized**: Image optimization, lazy loading
- ✅ **Responsive Design**: Mobile-first, works on all devices
- ✅ **Theme Toggle**: Dark/light mode support

## 📝 Notes

- Replace placeholder content with your actual projects and testimonials
- Update social media links in `lib/config.ts`
- Add your actual project images to `public/images/`
- Configure email settings in `.env.local` for contact form
- Update structured data in `components/structured-data.tsx` if needed

