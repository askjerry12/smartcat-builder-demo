# SmartCat × Builder.io Demo

A Builder.io Publish demo app recreating [SmartCat.com](https://www.smartcat.com/) with fully editable custom components in Builder's Visual Editor.

Built for customer demo/POC purposes using Builder.io Gen 1 SDK, following the [VCP Sample App](https://github.com/BuilderIO/vcp-sample-app/) patterns.

## Custom Components (12)

| Component | Description |
|-----------|-------------|
| **SmartcatHero** | Main hero with animated content type tabs, dual CTAs |
| **LogoCloud** | Trusted-by logo strip |
| **DepartmentCards** | Team solutions cards (L&D, Marketing, Product, Legal, Ecommerce) |
| **ProductTabs** | Product feature tabs (AI Translation, Content Gen, Human Workflows, Procurement) |
| **ContentTypeShowcase** | Content type grid (File, Website, Software, eLearning, Video, etc.) |
| **MetricsBar** | Stats with customer quotes (70% savings, 85% accuracy, 400% faster) |
| **IntegrationGrid** | Integration partner logos grid |
| **TestimonialCarousel** | Customer testimonial carousel with dot navigation |
| **FAQAccordion** | Expandable FAQ section |
| **SmartcatCTA** | Purple gradient CTA section with G2 rating |
| **SmartcatHeader** | Navigation header |
| **SmartcatFooter** | Multi-column footer |

All components are registered with `Builder.registerComponent()` and appear in the Visual Editor's Insert tab, organized into categories: Heroes, Sections, Social Proof, Layout.

## Setup

```bash
npm install
cp .env.local.example .env.local  # or use existing .env.local
npm run dev
```

### Environment Variables

```
NEXT_PUBLIC_BUILDER_API_KEY=your_builder_api_key
```

### Builder.io Configuration

1. Set your Page model's **Preview URL** to your dev/deployment URL
2. Open Builder Visual Editor → Insert tab → find SmartCat components
3. Drag and drop to build pages

## Tech Stack

- Next.js 14 (App Router)
- Builder.io Gen 1 SDK (`@builder.io/react` + `@builder.io/sdk` + `@builder.io/widgets`)
- Tailwind CSS
- TypeScript

## Project Structure

```
├── app/
│   ├── [...page]/page.tsx    # Catch-all Builder page route
│   ├── layout.tsx            # Root layout with header/footer
│   ├── page.tsx              # Homepage route
│   └── globals.css           # Design tokens + Tailwind
├── components/
│   ├── builder.tsx           # RenderBuilderContent wrapper
│   ├── SmartcatHero.tsx
│   ├── SmartcatHeader.tsx
│   ├── SmartcatFooter.tsx
│   ├── DepartmentCards.tsx
│   ├── ProductTabs.tsx
│   ├── MetricsBar.tsx
│   ├── TestimonialCarousel.tsx
│   ├── IntegrationGrid.tsx
│   ├── LogoCloud.tsx
│   ├── FAQAccordion.tsx
│   ├── SmartcatCTA.tsx
│   └── ContentTypeShowcase.tsx
├── builder-registry.ts       # Component registrations + design tokens
└── .env.local                # API key
```

## Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Then update your Builder Page model Preview URL to the Vercel deployment URL.
