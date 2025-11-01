# Rajniti News - Politics News Website

A modern, responsive news website built with Next.js 16, TypeScript, and Tailwind CSS, focused on political news and updates.

## Features

- **Modern Design**: Clean, professional interface with responsive layout
- **News Categories**: National, International, State, Analysis, and Opinion sections
- **Featured News**: Highlighted articles on the homepage
- **Trending Section**: Popular and trending news articles
- **Article Pages**: Detailed news article pages with related content
- **Category Pages**: Browse news by specific categories
- **Mobile Responsive**: Fully responsive design that works on all devices
- **SEO Optimized**: Built with Next.js for optimal search engine performance

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Font**: Inter (Google Fonts)
- **Image Optimization**: Next.js Image component

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd rajniti-news
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
rajniti-news/
├── app/
│   ├── category/[slug]/    # Category pages
│   ├── news/[id]/          # Individual news article pages
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Homepage
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Site footer
│   ├── Hero.tsx            # Hero section
│   ├── FeaturedNews.tsx    # Featured news section
│   ├── NewsCard.tsx        # News card component
│   ├── CategorySection.tsx # Category browsing section
│   └── TrendingNews.tsx    # Trending news section
├── public/                 # Static assets
└── package.json
```

## Available Routes

- `/` - Homepage with featured and trending news
- `/news/[id]` - Individual news article pages
- `/category/national` - National news category
- `/category/international` - International news category
- `/category/state` - State news category
- `/category/analysis` - Political analysis category
- `/category/opinion` - Opinion and editorial category

## Customization

### Colors

The primary color scheme uses red/saffron tones suitable for political news. You can customize colors in `app/globals.css`:

```css
@theme {
  --color-primary-600: #ed1c0f;
  /* Add more custom colors */
}
```

### Content

News articles are currently stored as static data in the components. To add a CMS or database:

1. Create an API route in `app/api/`
2. Fetch data in server components
3. Update components to use dynamic data

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Deploy with one click

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## License

ISC

## Author

Created for Rajniti News - Politics News Platform
