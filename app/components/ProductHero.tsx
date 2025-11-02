'use client'

// eslint-disable-next-line eslint-comments/disable-enable-pair
/* eslint-disable react/no-array-index-key */
import { useState, useEffect } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Sparkle } from '@phosphor-icons/react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '~/components/ui/carousel'
const heroBackground = '/images/hero-background.svg'
const productMain = '/images/product-main.svg'

const carouselSlides = [
  {
    gradient: 'from-primary/40 via-secondary/30 to-accent/40',
    title: 'NoaBea',
    subtitle: 'Luxurious Body Crème',
    description: 'Experience the perfect blend of nature and luxury. Our handcrafted body crème delivers deep nourishment and radiant skin with every application.',
  },
  {
    gradient: 'from-secondary/40 via-accent/30 to-primary/40',
    title: 'Natural Beauty',
    subtitle: 'Crafted with 100% Natural Ingredients',
    description: 'From sustainable farms to your skin. Every ingredient is carefully selected for its purity, potency, and ethical sourcing.',
  },
  {
    gradient: 'from-accent/40 via-primary/30 to-secondary/40',
    title: 'Transform Your Ritual',
    subtitle: 'Silky-Smooth Hydration',
    description: 'Turn your daily skincare routine into a moment of indulgence. Our rich formula absorbs quickly, leaving skin soft and supple.',
  },
]

export function ProductHero() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const { scrollY } = useScroll()

  const backgroundY = useTransform(scrollY, [0, 1000], [0, 300])
  const gradientY = useTransform(scrollY, [0, 1000], [0, 150])
  const orb1Y = useTransform(scrollY, [0, 1000], [0, -200])
  const orb2Y = useTransform(scrollY, [0, 1000], [0, 250])
  const orb3Y = useTransform(scrollY, [0, 1000], [0, -100])
  const contentY = useTransform(scrollY, [0, 800], [0, -150])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  useEffect(() => {
    if (!api) return

    setCurrent(api.selectedScrollSnap())

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  useEffect(() => {
    if (!api) return

    const interval = setInterval(() => {
      api.scrollNext()
    }, 5000)

    return () => clearInterval(interval)
  }, [api])

  return (
    <section className="relative w-full" aria-label="Product hero carousel">
      <Carousel
        setApi={setApi}
        className="w-full"
        opts={{
          align: 'start',
          loop: true,
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Product showcase"
      >
        <CarouselContent className="-ml-0">
          {carouselSlides.map((slide, index) => (
            <CarouselItem key={index} className="pl-0" role="group" aria-roledescription="slide" aria-label={`Slide ${index + 1} of ${carouselSlides.length}`}>
              <div className="relative h-[100svh] min-h-[600px] md:min-h-[700px] w-full overflow-hidden">
                <motion.div
                  className="absolute inset-0"
                  style={prefersReducedMotion ? {} : { y: backgroundY }}
                >
                  <img
                    src={heroBackground}
                    alt=""
                    className="w-full h-full object-cover opacity-60"
                  />
                </motion.div>

                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} opacity-70 mix-blend-overlay`}
                  style={prefersReducedMotion ? {} : { y: gradientY }}
                />

                <div className="absolute inset-0 opacity-20">
                  <motion.div
                    className="absolute top-20 right-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-primary/40 rounded-full blur-[100px] md:blur-[150px] gentle-pulse"
                    style={prefersReducedMotion ? {} : { y: orb1Y }}
                  />
                  <motion.div
                    className="absolute bottom-20 left-1/4 w-[250px] h-[250px] md:w-[450px] md:h-[450px] bg-accent/35 rounded-full blur-[100px] md:blur-[140px] gentle-pulse"
                    style={prefersReducedMotion ? {} : { y: orb2Y, animationDelay: '2s' }}
                  />
                  <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] md:w-[350px] md:h-[350px] bg-secondary/30 rounded-full blur-[80px] md:blur-[120px] gentle-pulse"
                    style={prefersReducedMotion ? {} : { y: orb3Y, animationDelay: '4s' }}
                  />
                </div>

                <div className="absolute inset-0" style={{
                  background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(0,0,0,0.03) 100%)'
                }} />

                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  style={prefersReducedMotion ? {} : { y: contentY, opacity }}
                >
                  <div className="container mx-auto px-4 sm:px-6 lg:px-16">
                    <motion.div
                      key={index}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -30 }}
                      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                      className="max-w-4xl mx-auto text-center relative z-10"
                    >
                      <motion.div
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                        className="inline-flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 rounded-full backdrop-blur-md bg-white/85 text-foreground text-xs md:text-sm font-semibold mb-6 md:mb-10 shadow-xl border-2 border-white/50"
                        role="status"
                        aria-label="Product feature"
                      >
                        <Sparkle weight="fill" className="w-3 h-3 md:w-4 md:h-4 text-primary bounce-subtle" aria-hidden="true" />
                        <span className="tracking-wide">100% Natural Ingredients</span>
                      </motion.div>

                      <motion.h1
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                        className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-9xl mb-4 md:mb-8 text-foreground leading-[0.9] tracking-tighter text-shadow-elegant"
                      >
                        {slide.title}
                      </motion.h1>

                      <motion.p
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="font-display text-xl sm:text-2xl md:text-3xl lg:text-5xl mb-6 md:mb-10 text-foreground/85 font-light italic tracking-tight"
                      >
                        {slide.subtitle}
                      </motion.p>

                      <motion.p
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="text-base md:text-lg lg:text-xl text-foreground/80 mb-8 md:mb-12 leading-relaxed max-w-2xl mx-auto font-medium tracking-wide px-4 drop-shadow-md"
                      >
                        {slide.description}
                      </motion.p>

                      <motion.div
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="flex flex-col sm:flex-row gap-3 md:gap-5 justify-center px-4"
                      >
                        <motion.a
                          href="#purchase"
                          whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                          whileTap={{ scale: 0.98 }}
                          className="group relative inline-flex items-center justify-center px-8 py-4 md:px-12 md:py-5 bg-primary text-primary-foreground rounded-full font-semibold text-sm md:text-base tracking-widest hover:bg-accent transition-all duration-500 cta-glow overflow-hidden"
                          aria-label="Pre-order NoaBea body crème now"
                        >
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                            initial={{ x: '-100%' }}
                            whileHover={prefersReducedMotion ? {} : { x: '100%' }}
                            transition={{ duration: 0.7, ease: 'easeInOut' }}
                            aria-hidden="true"
                          />
                          <span className="relative">Pre-Order Now</span>
                        </motion.a>
                        <motion.a
                          href="#about"
                          whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                          whileTap={{ scale: 0.98 }}
                          className="group inline-flex items-center justify-center px-8 py-4 md:px-12 md:py-5 backdrop-blur-md bg-white/85 border-2 border-white/60 text-foreground rounded-full font-semibold text-sm md:text-base tracking-widest hover:bg-white/95 hover:border-white/80 transition-all duration-500 shadow-xl overflow-hidden relative"
                          aria-label="Learn about our story"
                        >
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
                            initial={{ x: '-100%' }}
                            whileHover={prefersReducedMotion ? {} : { x: '100%' }}
                            transition={{ duration: 0.7, ease: 'easeInOut' }}
                            aria-hidden="true"
                          />
                          <span className="relative">Our Story</span>
                        </motion.a>
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-2 md:left-8 lg:left-16 backdrop-blur-sm bg-white/80 border-2 border-white/60 hover:bg-white/95 hover:border-white/80 active:scale-95 transition-all duration-300 md:hover:scale-105 w-9 h-9 md:w-10 md:h-10 shadow-lg text-foreground" aria-label="Previous slide" />
        <CarouselNext className="right-2 md:right-8 lg:right-16 backdrop-blur-sm bg-white/80 border-2 border-white/60 hover:bg-white/95 hover:border-white/80 active:scale-95 transition-all duration-300 md:hover:scale-105 w-9 h-9 md:w-10 md:h-10 shadow-lg text-foreground" aria-label="Next slide" />

        <div className="absolute bottom-8 md:bottom-16 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 z-10" role="group" aria-label="Slide navigation">
          {carouselSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`h-1.5 md:h-2 rounded-full transition-all duration-500 active:scale-90 overflow-hidden relative ${current === index
                ? 'w-8 md:w-12 bg-primary shadow-xl shadow-primary/60 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:animate-[shimmer_2s_ease-in-out_infinite]'
                : 'w-1.5 md:w-2 bg-foreground/30 hover:bg-foreground/50 md:hover:w-8'
                }`}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={current === index ? 'true' : 'false'}
            />
          ))}
        </div>
      </Carousel>
    </section>
  )
}
