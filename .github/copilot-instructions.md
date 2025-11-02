---
description: 'NoaBea Hydrogen Storefront - AI Development Guidelines for luxury skincare e-commerce'
applyTo: '**'
---

# NoaBea Hydrogen Storefront - Copilot Instructions

## Project Overview

**NoaBea** is a luxury skincare e-commerce storefront built with Shopify Hydrogen, featuring a premium "Luxurious Body Crème" product. The project emphasizes elegant design, smooth animations, and high-performance commerce experiences.

### Tech Stack

- **Framework**: Hydrogen 2025.7.0 (React Router-based)
- **Styling**: Tailwind CSS + Custom CSS Variables
- **UI Components**: Radix UI primitives
- **Icons**: Phosphor Icons + Heroicons
- **Animations**: Framer Motion
- **Carousel**: Embla Carousel React
- **Type Safety**: TypeScript with GraphQL codegen

---

## Core Development Principles

### 1. Hydrogen-Specific Patterns

**Always use Hydrogen conventions:**

- Import from `react-router` for routing (NOT `@remix-run/*`)
- Import from `@shopify/hydrogen` for Shopify components
- Use generated types from `+types/` directories
- Run `npm run codegen` after GraphQL changes

### 2. File-Based Routing

This project uses **flat routes** convention:

```typescript
// app/routes.ts uses @react-router/fs-routes
export default hydrogenRoutes([...(await flatRoutes())]) satisfies RouteConfig;
```

**Route naming patterns:**

- `api.newsletter.tsx` → `/api/newsletter`
- `cart.tsx` → `/cart`
- `products.luxurious-body-creme.tsx` → `/products/luxurious-body-creme`

### 3. Component Architecture

**Component Organization:**

```
app/
├── components/
│   ├── ui/              # Radix UI + shadcn/ui primitives
│   ├── About.tsx        # Section components
│   ├── ProductHero.tsx  # Feature components
│   └── PageLayout.tsx   # Layout components
```

**Component Guidelines:**

- Use `'use client'` directive for interactive/animated components
- Keep server components as default for data fetching
- Co-locate styles with components when needed
- Export component types alongside components

---

## Styling System

### Theme Architecture

**CSS Variables (theme-based):**

```css
/* Defined in theme.json and consumed via Tailwind */
--color-primary
--color-secondary
--color-accent
--color-neutral-1 through --color-neutral-10
```

**Tailwind Configuration:**

- Extends default theme with custom colors
- Uses `theme.json` for dynamic theming
- Custom screens: `coarse`, `fine`, `pwa`
- Container-based responsive design

**Best Practices:**

```typescript
// ✅ Use Tailwind utility classes
<div className="bg-primary text-neutral-1 p-4">

// ✅ Use CSS variables for dynamic values
<div style={{ background: 'var(--color-primary)' }}>

// ✅ Use clsx/cn for conditional classes
import { cn } from '~/lib/utils';
<div className={cn("base-class", condition && "conditional-class")}>
```

### Animation Guidelines

**Framer Motion Usage:**

```typescript
import {motion, useReducedMotion} from 'framer-motion';

// Always check for reduced motion preference
const prefersReducedMotion = useReducedMotion();

// Use scroll-based animations for hero sections
const {scrollY} = useScroll();
const y = useTransform(scrollY, [0, 1000], [0, 300]);
```

**Animation Principles:**

- Respect `prefers-reduced-motion`
- Use GPU-accelerated properties (transform, opacity)
- Keep animations subtle and purposeful
- Stagger animations for visual hierarchy

---

## Data Fetching Patterns

### Loader Structure

```typescript
import type {Route} from './+types/routename';

export async function loader({context, params}: Route.LoaderArgs) {
  const {storefront} = context;

  const {product} = await storefront.query(PRODUCT_QUERY, {
    variables: {handle: params.handle},
    cache: storefront.CacheLong(), // Cache static data
  });

  if (!product) {
    throw new Response('Not found', {status: 404});
  }

  return {product};
}
```

### GraphQL Best Practices

**Fragment Organization:**

- Store fragments in `app/lib/fragments.ts`
- Use descriptive fragment names (e.g., `CartLine`, `ProductCard`)
- Always include GraphQL type hints: `` `#graphql ``

**Query Patterns:**

```typescript
// ✅ Request only needed fields
const PRODUCT_QUERY = `#graphql
  query Product($handle: String!) {
    product(handle: $handle) {
      id
      title
      description
      featuredImage {
        url
        altText
        width
        height
      }
    }
  }
`;

// ❌ Avoid SELECT *
// Don't query entire objects without specifying fields
```

### Caching Strategy

```typescript
// Product data (changes rarely) - 1 day
cache: storefront.CacheLong();

// Inventory/price (changes frequently) - 10 seconds
cache: storefront.CacheShort();

// Cart/user data (personalized) - no cache
cache: storefront.CacheNone();
```

---

## Component Patterns

### Server Components (Default)

```typescript
// No 'use client' = Server Component
export function ProductDetails({ product }: { product: Product }) {
  // Server-side rendering, no hooks
  return (
    <div>
      <h1>{product.title}</h1>
      <ProductPrice price={product.price} />
    </div>
  );
}
```

### Client Components (Interactive)

```typescript
'use client';

import { useState } from 'react';
import { useFetcher } from 'react-router';

export function AddToCartButton({ variantId }: { variantId: string }) {
  const [quantity, setQuantity] = useState(1);
  const fetcher = useFetcher();

  return (
    <fetcher.Form method="post" action="/cart">
      <input type="hidden" name="variantId" value={variantId} />
      <button type="submit">
        {fetcher.state === 'submitting' ? 'Adding...' : 'Add to Cart'}
      </button>
    </fetcher.Form>
  );
}
```

### UI Component Integration (Radix UI)

```typescript
import { Dialog, DialogContent, DialogTrigger } from '~/components/ui/dialog';
import { Button } from '~/components/ui/button';

export function ProductQuickView() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Quick View</Button>
      </DialogTrigger>
      <DialogContent>
        {/* Product details */}
      </DialogContent>
    </Dialog>
  );
}
```

---

## Project-Specific Components

### ProductHero Component

**Key Features:**

- Parallax scrolling effects
- Carousel with auto-rotation
- Gradient overlays
- Reduced motion support

**Usage Pattern:**

```typescript
import { ProductHero } from '~/components/ProductHero';

export default function HomePage() {
  return (
    <>
      <ProductHero />
      {/* Other content */}
    </>
  );
}
```

### Newsletter Component

**API Route Pattern:**

```typescript
// app/routes/api.newsletter.tsx
export async function action({request}: Route.ActionArgs) {
  const formData = await request.formData();
  const email = formData.get('email');

  // Validate email
  if (!email || !isValidEmail(email)) {
    return {error: 'Invalid email'};
  }

  // Process subscription
  return {success: true};
}
```

### Cart Components

**Component Hierarchy:**

```
CartMain
├── CartLineItem (per item)
│   └── CartSummary (totals)
└── FloatingPreorderButton
```

**Cart Actions:**

```typescript
import { CartForm } from '@shopify/hydrogen';

<CartForm
  route="/cart"
  action={CartForm.ACTIONS.LinesAdd}
  inputs={{ lines: [{ merchandiseId, quantity }] }}
>
  <button>Add to Cart</button>
</CartForm>
```

---

## Performance Optimization

### Image Handling

```typescript
import { Image } from '@shopify/hydrogen';

// ✅ Use Hydrogen Image component
<Image
  data={product.featuredImage}
  aspectRatio="1/1"
  sizes="(min-width: 768px) 50vw, 100vw"
  loading="lazy"
/>

// ✅ Optimize hero images
<Image
  data={heroImage}
  sizes="100vw"
  loading="eager" // Above the fold
/>
```

### Code Splitting

```typescript
import { lazy, Suspense } from 'react';

// Lazy load heavy components
const ProductReviews = lazy(() => import('~/components/ProductReviews'));

export default function ProductPage() {
  return (
    <>
      <ProductDetails />
      <Suspense fallback={<ReviewsSkeleton />}>
        <ProductReviews />
      </Suspense>
    </>
  );
}
```

### Bundle Size

- Keep client components minimal
- Use dynamic imports for large libraries
- Avoid importing entire icon sets
- Tree-shake unused Radix UI components

---

## Error Handling

### Route-Level Error Boundaries

```typescript
import { useRouteError, isRouteErrorResponse } from 'react-router';

export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div>
        <h1>{error.status} {error.statusText}</h1>
        <p>{error.data}</p>
      </div>
    );
  }

  return <div>An unexpected error occurred</div>;
}
```

### GraphQL Error Handling

```typescript
export async function loader({context}: Route.LoaderArgs) {
  const {product, errors} = await context.storefront.query(QUERY);

  if (errors?.length) {
    console.error('GraphQL errors:', errors);
    throw new Response('Failed to load', {status: 500});
  }

  return {product};
}
```

---

## Type Safety

### Generated Types

```typescript
// Always use generated route types
import type {Route} from './+types/products.luxurious-body-creme';

export function meta({data}: Route.MetaArgs) {
  return [{title: data.product.title}];
}

export async function loader(args: Route.LoaderArgs) {
  // Fully typed context, params, request
}

export default function Component({loaderData}: Route.ComponentProps) {
  // loaderData is fully typed
}
```

### Custom Types

```typescript
// app/lib/types.ts
export interface ProductVariant {
  id: string;
  title: string;
  price: MoneyV2;
  availableForSale: boolean;
}

// Use in components
import type {ProductVariant} from '~/lib/types';
```

---

## Testing & Quality

### Type Checking

```bash
npm run typecheck  # React Router typegen + TSC
```

### Linting

```bash
npm run lint  # ESLint with Hydrogen rules
```

### GraphQL Codegen

```bash
npm run codegen  # Generate types from GraphQL queries
```

**Always run after:**

- Adding/modifying GraphQL queries
- Changing route structure
- Updating dependencies

---

## Development Workflow

### Local Development

```bash
npm run dev  # Starts dev server with codegen watch mode
```

### Building

```bash
npm run build  # Production build with codegen
```

### Preview

```bash
npm run preview  # Preview production build locally
```

---

## Common Patterns

### Product Page Structure

```typescript
// app/routes/products.luxurious-body-creme.tsx
import type { Route } from './+types/products.luxurious-body-creme';
import { ProductHero } from '~/components/ProductHero';
import { ProductDetails } from '~/components/ProductDetails';
import { PurchaseSection } from '~/components/PurchaseSection';

export async function loader({ context }: Route.LoaderArgs) {
  const { product } = await context.storefront.query(PRODUCT_QUERY, {
    variables: { handle: 'luxurious-body-creme' },
    cache: context.storefront.CacheLong(),
  });

  return { product };
}

export default function ProductPage({ loaderData }: Route.ComponentProps) {
  const { product } = loaderData;

  return (
    <>
      <ProductHero />
      <ProductDetails product={product} />
      <PurchaseSection product={product} />
    </>
  );
}
```

### Newsletter Signup

```typescript
// Client component for form handling
'use client';

import { useFetcher } from 'react-router';

export function Newsletter() {
  const fetcher = useFetcher();

  return (
    <fetcher.Form method="post" action="/api/newsletter">
      <input type="email" name="email" required />
      <button type="submit">
        {fetcher.state === 'submitting' ? 'Subscribing...' : 'Subscribe'}
      </button>
      {fetcher.data?.success && <p>Thanks for subscribing!</p>}
      {fetcher.data?.error && <p>{fetcher.data.error}</p>}
    </fetcher.Form>
  );
}
```

---

## Anti-Patterns to Avoid

### ❌ Wrong Import Paths

```typescript
// ❌ Don't import from Remix
import {useLoaderData} from '@remix-run/react';

// ✅ Use React Router
import {useLoaderData} from 'react-router';
```

### ❌ Mutations in Loaders

```typescript
// ❌ Don't mutate in loaders
export async function loader({ context }) {
  await context.cart.addLines(...);  // Wrong!
}

// ✅ Use actions for mutations
export async function action({ context }) {
  return await context.cart.addLines(...);
}
```

### ❌ Missing Client Directive

```typescript
// ❌ Using hooks without 'use client'
import {useState} from 'react';

export function Component() {
  const [state, setState] = useState(); // Error!
}

// ✅ Add directive for client components
('use client');
import {useState} from 'react';

export function Component() {
  const [state, setState] = useState(); // Works!
}
```

### ❌ Blocking the Main Thread

```typescript
// ❌ Don't use synchronous operations
const data = fs.readFileSync('file.txt'); // Server only, blocks!

// ✅ Use async operations
const data = await fs.promises.readFile('file.txt');
```

---

## Deployment

### Oxygen Deployment

```bash
npx shopify hydrogen deploy
```

### Environment Variables

- Managed via Shopify admin
- Pull with: `npx shopify hydrogen env pull`
- Never commit `.env` files

---

## Quick Reference

### Essential Commands

```bash
npm run dev              # Development with auto-codegen
npm run build            # Production build
npm run codegen          # Generate GraphQL + route types
npm run typecheck        # Type checking
npm run lint             # Linting
npx shopify hydrogen deploy  # Deploy to Oxygen
```

### Key Files

```
app/
├── routes.ts           # Route configuration
├── root.tsx            # Root layout
├── lib/
│   ├── fragments.ts    # GraphQL fragments
│   └── utils.ts        # Utility functions
├── components/         # UI components
└── styles/            # Global styles

tailwind.config.ts      # Tailwind configuration
theme.json             # Custom theme variables
```

### Import Patterns

```typescript
// Route types
import type {Route} from './+types/routename';

// React Router
import {useLoaderData, useFetcher, Form} from 'react-router';

// Hydrogen
import {Image, Money, CartForm} from '@shopify/hydrogen';

// UI Components
import {Button} from '~/components/ui/button';

// Icons
import {ShoppingCart} from '@phosphor-icons/react';

// Utilities
import {cn} from '~/lib/utils';
```

---

**Version:** NoaBea 2025.7.0  
**Last Updated:** November 2025  
**Framework:** Hydrogen 2025.7.0 (React Router)
