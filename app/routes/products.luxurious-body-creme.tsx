import { useLoaderData } from 'react-router';
import type { Route } from './+types/products.luxurious-body-creme';
import { PRODUCT_QUERY } from '~/lib/queries';
import { ProductHero } from '~/components/ProductHero';
import { ProductDetails } from '~/components/ProductDetails';
import { PurchaseSection } from '~/components/PurchaseSection';
import { About } from '~/components/About';
import { Newsletter } from '~/components/Newsletter';
import { Footer } from '~/components/Footer';
import { Navigation } from '~/components/Navigation';
import { FloatingPreorderButton } from '~/components/FloatingPreorderButton';
import { Toaster } from '~/components/ui/sonner';

export const meta: Route.MetaFunction = ({ data }) => {
  const product = data?.product;

  return [
    { title: product ? `${product.title} | NoaBea` : 'NoaBea - Luxurious Body Crème' },
    {
      name: 'description',
      content: product?.description ||
        'Experience natural luxury with NoaBea Body Crème. Handcrafted with 100% natural ingredients for silky-smooth, radiant skin.',
    },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },

    // Open Graph
    { property: 'og:title', content: product?.title || 'NoaBea - Luxurious Body Crème' },
    { property: 'og:description', content: product?.description || 'Experience natural luxury with NoaBea Body Crème' },
    { property: 'og:type', content: 'product' },
    { property: 'og:image', content: product?.featuredImage?.url || '/images/product-main.svg' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },

    // Twitter Card
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: product?.title || 'NoaBea - Luxurious Body Crème' },
    { name: 'twitter:description', content: product?.description || 'Experience natural luxury' },
    { name: 'twitter:image', content: product?.featuredImage?.url || '/images/product-main.svg' },

    // Additional SEO
    { name: 'keywords', content: 'natural skincare, body cream, organic, luxury skincare, botanical' },
    { name: 'author', content: 'NoaBea' },
  ];
};

export async function loader({ context }: Route.LoaderArgs) {
  const { storefront } = context;

  try {
    const { product } = await storefront.query(PRODUCT_QUERY, {
      variables: {
        handle: 'luxurious-body-creme',
        selectedOptions: [], // Default to first variant
      },
    });

    if (!product) {
      throw new Response('Product not found', { status: 404 });
    }

    return { product };
  } catch (error) {
    console.error('Error loading product:', error);
    return { product: null };
  }
}

export default function LuxuriousBodyCreme() {
  const { product } = useLoaderData<typeof loader>();

  // Structured data for SEO
  const structuredData = product ? {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.featuredImage?.url,
    offers: {
      '@type': 'Offer',
      price: product.priceRange.minVariantPrice.amount,
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      availability: product.variants.nodes[0]?.availableForSale
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
    brand: {
      '@type': 'Brand',
      name: 'NoaBea',
    },
  } : null;

  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:shadow-xl focus:font-semibold focus:tracking-wide"
      >
        Skip to main content
      </a>
      <Navigation />
      <div className="min-h-screen bg-background font-sans">
        <ProductHero />
        <main id="main-content">
          <div id="details">
            <ProductDetails />
          </div>
          <div id="purchase">
            <PurchaseSection product={product} />
          </div>
          <div id="about">
            <About />
          </div>
          <div id="newsletter">
            <Newsletter />
          </div>
        </main>
        <Footer />
        <FloatingPreorderButton />
        <Toaster position="bottom-right" />
      </div>
    </>
  );
}
