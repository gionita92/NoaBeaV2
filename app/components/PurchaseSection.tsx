'use client'

// eslint-disable-next-line eslint-comments/disable-enable-pair
/* eslint-disable react/no-array-index-key */
import { useState } from 'react'
import { Card } from '~/components/ui/card'
import { Button } from '~/components/ui/button'
import { Separator } from '~/components/ui/separator'
import { MinusIcon, PlusIcon, ShoppingCartIcon, HeartIcon, TruckIcon, ShieldIcon } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'framer-motion'
import { toast } from 'sonner'
import { CartForm } from '@shopify/hydrogen'
import type { FetcherWithComponents } from 'react-router'
import type { ProductFragmentFragment } from 'storefrontapi.generated'

const PRICE = 48

interface PurchaseSectionProps {
  product: ProductFragmentFragment | null
}

export function PurchaseSection({ product }: PurchaseSectionProps) {
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity)
    } else if (newQuantity > 10) {
      toast.info('Maximum quantity is 10. Contact us for bulk orders.')
    }
  }

  const handleAddToCart = () => {
    toast.success(`Added ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart`, {
      description: `Total: $${totalPrice.toFixed(2)}`
    })
    setQuantity(1)
  }

  const handleToggleFavorite = () => {
    const newState = !isFavorite
    setIsFavorite(newState)

    if (newState) {
      toast.success('Added to favorites')
    } else {
      toast.info('Removed from favorites')
    }
  }

  // Use product data if available, otherwise fallback to static price
  const price = product ? parseFloat(product.priceRange.minVariantPrice.amount) : PRICE
  const totalPrice = quantity * price
  const productTitle = product?.title || 'NoaBea Body Crème'
  const productDescription = product?.description || 'Luxurious botanical blend for deeply nourished, radiant skin. 200ml of pure indulgence.'

  // Use product images if available, otherwise use placeholders
  const mainImage = product?.featuredImage?.url || '/images/product-main.svg'
  const detailImages = product?.images.nodes.slice(1, 4).map((img: { url: string }) => img.url) || [
    '/images/product-detail-1.svg',
    '/images/product-detail-2.svg',
    '/images/product-detail-3.svg'
  ]

  return (
    <section id="purchase" className="py-16 md:py-32 lg:py-44 bg-gradient-to-b from-background via-card/20 to-background relative overflow-hidden" aria-labelledby="purchase-heading">
      <div className="absolute inset-0 opacity-8" aria-hidden="true">
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-primary rounded-full blur-[120px] md:blur-[180px] gentle-pulse" />
        <div className="absolute bottom-1/3 left-1/4 w-[350px] h-[350px] md:w-[500px] md:h-[500px] bg-accent rounded-full blur-[100px] md:blur-[160px] gentle-pulse animation-delay-2s" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-16 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <Card className="max-w-5xl mx-auto p-6 md:p-12 lg:p-20 shadow-2xl frosted-glass hover:shadow-3xl active:scale-100 transition-all duration-500 glow-effect">
            <div className="grid lg:grid-cols-2 gap-10 md:gap-20">
              <div>
                <div className="aspect-square rounded-3xl overflow-hidden relative group shadow-xl bg-background/50 border border-border/30">
                  <motion.img
                    src={mainImage}
                    alt={`${productTitle} - Premium Bottle`}
                    className="w-full h-full object-cover"
                    whileHover={prefersReducedMotion ? {} : { scale: 1.1, rotate: 3 }}
                    transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-10">
                  {detailImages.map((img: string, i: number) => (
                    <motion.div
                      key={i}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ delay: prefersReducedMotion ? 0 : i * 0.1, duration: 0.4 }}
                      whileHover={prefersReducedMotion ? {} : { scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className="aspect-square rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 border border-border/30 hover:border-primary/50 bg-background/50 shadow-md hover:shadow-xl"
                    >
                      <img
                        src={img}
                        alt={`${productTitle} Detail ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col">
                <div className="mb-6 md:mb-10">
                  <h2 id="purchase-heading" className="font-display text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 text-foreground tracking-tight leading-tight text-shadow-elegant">
                    {productTitle}
                  </h2>
                  <p className="text-muted-foreground text-base md:text-xl leading-relaxed font-medium tracking-wide">
                    {productDescription}
                  </p>
                </div>

                <div className="mb-6 md:mb-10">
                  <motion.div
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 md:mb-4 tracking-tight"
                    key={totalPrice}
                    initial={prefersReducedMotion ? { opacity: 1 } : { scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    ${totalPrice.toFixed(2)}
                  </motion.div>
                  <p className="text-sm md:text-base text-muted-foreground font-medium tracking-wide">
                    ${price.toFixed(2)} per bottle • Free shipping over $75
                  </p>
                </div>

                <Separator className="my-6 md:my-10 opacity-20" />

                <div className="mb-8 md:mb-12">
                  <label htmlFor="quantity-display" className="text-sm md:text-base font-medium text-foreground mb-4 md:mb-5 block tracking-wider">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="flex items-center border-2 border-border/60 rounded-2xl overflow-hidden backdrop-blur-sm bg-background/80 shadow-lg" role="group" aria-label="Quantity selector">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                        className="h-12 w-12 md:h-16 md:w-16 rounded-none hover:bg-secondary/25 transition-all duration-300 before:hidden group"
                        aria-label="Decrease quantity"
                      >
                        <motion.div whileTap={{ scale: 0.8 }}>
                          <MinusIcon className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
                        </motion.div>
                      </Button>
                      <motion.div
                        id="quantity-display"
                        className="w-16 h-12 md:w-24 md:h-16 flex items-center justify-center font-bold text-xl md:text-2xl border-x-2 border-border/60"
                        key={quantity}
                        initial={prefersReducedMotion ? { opacity: 1 } : { scale: 1.3, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        role="status"
                        aria-live="polite"
                        aria-label={`Quantity: ${quantity}`}
                      >
                        {quantity}
                      </motion.div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleQuantityChange(1)}
                        disabled={quantity >= 10}
                        className="h-12 w-12 md:h-16 md:w-16 rounded-none hover:bg-secondary/25 transition-all duration-300 before:hidden group"
                        aria-label="Increase quantity"
                      >
                        <motion.div whileTap={{ scale: 0.8 }}>
                          <PlusIcon className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
                        </motion.div>
                      </Button>
                    </div>
                    <motion.div whileHover={prefersReducedMotion ? {} : { scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={handleToggleFavorite}
                        className="h-12 w-12 md:h-16 md:w-16 rounded-2xl border-2 border-border/60 hover:border-primary/60 hover:bg-primary/10 transition-all duration-500 backdrop-blur-sm bg-background/80 shadow-lg"
                        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                        aria-pressed={isFavorite}
                      >
                        <motion.div
                          animate={isFavorite && !prefersReducedMotion ? { scale: [1, 1.3, 1] } : {}}
                          transition={{ duration: 0.3 }}
                        >
                          <HeartIcon
                            className={`w-6 h-6 md:w-7 md:h-7 transition-all duration-500 ${isFavorite ? 'text-primary' : ''}`}
                            weight={isFavorite ? 'fill' : 'regular'}
                            aria-hidden="true"
                          />
                        </motion.div>
                      </Button>
                    </motion.div>
                  </div>
                </div>

                {product && product.variants.nodes.length > 0 && (
                  <CartForm
                    route="/cart"
                    action={CartForm.ACTIONS.LinesAdd}
                    inputs={{
                      lines: [{
                        merchandiseId: product.variants.nodes[0].id,
                        quantity,
                      }]
                    }}
                  >
                    {(fetcher: FetcherWithComponents<any>) => (
                      <>
                        <motion.div whileHover={prefersReducedMotion ? {} : { scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            type="submit"
                            size="lg"
                            disabled={fetcher.state !== 'idle' || !product.variants.nodes[0].availableForSale}
                            onClick={handleAddToCart}
                            className="w-full h-16 md:h-20 text-base md:text-lg font-bold tracking-widest bg-primary hover:bg-accent text-primary-foreground transition-all duration-700 rounded-2xl cta-glow mb-8 md:mb-12 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label={`Add ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart for $${totalPrice.toFixed(2)}`}
                          >
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                              initial={{ x: '-100%' }}
                              whileHover={prefersReducedMotion ? {} : { x: '100%' }}
                              transition={{ duration: 0.6, ease: 'easeInOut' }}
                              aria-hidden="true"
                            />
                            <motion.div
                              animate={prefersReducedMotion ? {} : { rotate: [0, -6, 0] }}
                              transition={{ duration: 0.3 }}
                              className="inline-block"
                            >
                              <ShoppingCartIcon className="w-6 h-6 md:w-7 md:h-7 mr-3 md:mr-4 relative z-10 inline" weight="bold" aria-hidden="true" />
                            </motion.div>
                            <span className="relative z-10">
                              {fetcher.state !== 'idle' ? 'Adding...' : !product.variants.nodes[0].availableForSale ? 'Out of Stock' : 'Add to Cart'}
                            </span>
                          </Button>
                        </motion.div>
                      </>
                    )}
                  </CartForm>
                )}

                {(!product || product.variants.nodes.length === 0) && (
                  <motion.div whileHover={prefersReducedMotion ? {} : { scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      size="lg"
                      onClick={handleAddToCart}
                      className="w-full h-16 md:h-20 text-base md:text-lg font-bold tracking-widest bg-primary hover:bg-accent text-primary-foreground transition-all duration-700 rounded-2xl cta-glow mb-8 md:mb-12 relative overflow-hidden group"
                      aria-label={`Add ${quantity} ${quantity === 1 ? 'item' : 'items'} to cart for $${totalPrice.toFixed(2)}`}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        initial={{ x: '-100%' }}
                        whileHover={prefersReducedMotion ? {} : { x: '100%' }}
                        transition={{ duration: 0.6, ease: 'easeInOut' }}
                        aria-hidden="true"
                      />
                      <motion.div
                        animate={prefersReducedMotion ? {} : { rotate: [0, -6, 0] }}
                        transition={{ duration: 0.3 }}
                        className="inline-block"
                      >
                        <ShoppingCartIcon className="w-6 h-6 md:w-7 md:h-7 mr-3 md:mr-4 relative z-10 inline" weight="bold" aria-hidden="true" />
                      </motion.div>
                      <span className="relative z-10">Add to Cart</span>
                    </Button>
                  </motion.div>
                )}

                <div className="grid grid-cols-2 gap-4 md:gap-8">
                  <div className="flex items-center gap-3 md:gap-4 text-sm md:text-base text-muted-foreground font-medium">
                    <TruckIcon className="w-6 h-6 md:w-7 md:h-7 text-primary flex-shrink-0" weight="duotone" aria-hidden="true" />
                    <span className="tracking-wide">Free Shipping</span>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4 text-sm md:text-base text-muted-foreground font-medium">
                    <ShieldIcon className="w-6 h-6 md:w-7 md:h-7 text-primary flex-shrink-0" weight="duotone" aria-hidden="true" />
                    <span className="tracking-wide">Secure Checkout</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-12 md:mt-24 text-center px-4"
        >
          <p className="text-muted-foreground font-medium tracking-widest text-sm md:text-lg">
            30-day money-back guarantee • Made with love in small batches
          </p>
        </motion.div>
      </div>
    </section>
  )
}
