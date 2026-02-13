# agus-portfolio

Portfolio by Agus Mahendra

A modern portfolio website built with Next.js 14 and integrated with Vercel Web Analytics.

## Features

- ⚡ Built with Next.js 14 App Router
- 📊 Vercel Web Analytics integration
- 🎨 Modern and responsive design
- 📝 TypeScript support
- 🚀 Optimized for performance

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Vercel Web Analytics

This project includes Vercel Web Analytics integration, which allows you to track:

- Page views
- Visitor statistics
- Performance metrics
- Custom events (available on Pro and Enterprise plans)

### How it works

The `<Analytics />` component from `@vercel/analytics/next` is integrated in the root layout (`app/layout.tsx`), which automatically tracks page views and provides seamless integration with Next.js routing.

### Viewing Analytics Data

Once deployed to Vercel:

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project
3. Click the **Analytics** tab
4. Enable Web Analytics if not already enabled

After deployment, analytics data will start appearing in your dashboard within a few minutes of receiving traffic.

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/AGUSMAHENDRAA/agus-portfolio)

Or using the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Analytics Documentation](https://vercel.com/docs/analytics)
- [Vercel Analytics Package](https://vercel.com/docs/analytics/package)
