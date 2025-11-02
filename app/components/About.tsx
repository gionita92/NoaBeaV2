'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Leaf, Heart, Sparkle, Users } from '@phosphor-icons/react'
import { Card } from '~/components/ui/card'
import { Separator } from '~/components/ui/separator'

export function About() {
  const prefersReducedMotion = useReducedMotion()

  const fadeInUp = {
    initial: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" },
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }
  }

  const values = [
    {
      icon: Leaf,
      title: "100% Natural",
      description: "Every ingredient comes from nature. We source the finest botanical extracts and organic oils for pure, effective skincare."
    },
    {
      icon: Heart,
      title: "Made with Care",
      description: "Small-batch crafting ensures quality and freshness. Each jar receives the attention it deserves."
    },
    {
      icon: Sparkle,
      title: "Proven Results",
      description: "Experience visible improvement in skin texture, hydration, and radiance. Beautiful skin, naturally."
    },
    {
      icon: Users,
      title: "Sustainable Choice",
      description: "From packaging to sourcing, we're committed to protecting the planet while caring for your skin."
    }
  ]

  return (
    <section id="about" className="py-16 md:py-32 lg:py-44 bg-background relative overflow-hidden" aria-labelledby="about-heading">
      <div className="absolute inset-0 opacity-8" aria-hidden="true">
        <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-secondary rounded-full blur-[100px] md:blur-[170px] gentle-pulse" />
        <div className="absolute bottom-1/4 right-1/3 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-primary rounded-full blur-[100px] md:blur-[170px] gentle-pulse animation-delay-2-5s" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-16 relative z-10">
        <motion.div
          {...fadeInUp}
          className="text-center max-w-4xl mx-auto mb-16 md:mb-32"
        >
          <h2 id="about-heading" className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-8xl mb-6 md:mb-10 text-foreground tracking-tight leading-tight text-shadow-elegant">
            Our Story
          </h2>
          <p className="text-lg md:text-2xl text-muted-foreground leading-relaxed font-medium tracking-wide px-4">
            Born from a passion for pure, effective skincare that honors both body and earth.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 lg:gap-28 items-center mb-24 md:mb-48">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative group"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative glow-effect border border-border/30 bg-background/50">
              <motion.img
                src="/images/product-main.svg"
                alt="NoaBea - Crafted with Intention"
                className="w-full h-full object-cover"
                whileHover={prefersReducedMotion ? {} : { scale: 1.1, rotate: 2 }}
                transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/15"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
              <motion.div
                className="absolute bottom-8 left-0 right-0 text-center z-10"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <p className="text-sm font-bold text-foreground tracking-[0.3em] uppercase bg-background/95 backdrop-blur-sm inline-block px-8 py-3 rounded-full border-2 border-border/40 shadow-lg">
                  Est. 2024
                </p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="space-y-6 md:space-y-10"
          >
            <h3 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground tracking-tight leading-tight">
              Crafted with Intention
            </h3>

            <motion.p
              className="text-base md:text-xl text-muted-foreground leading-relaxed font-medium tracking-wide"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              NoaBea began with a simple question: What if skincare could be both luxurious and completely natural? Our founder spent years researching botanical ingredients, discovering the perfect combination that would deliver visible results without compromise.
            </motion.p>

            <motion.p
              className="text-base md:text-xl text-muted-foreground leading-relaxed font-medium tracking-wide"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Working with sustainable farms and trusted suppliers worldwide, we source only the finest ingredients at their peak potency. Each batch is crafted in small quantities to ensure freshness and maintain our commitment to quality over quantity.
            </motion.p>

            <motion.p
              className="text-base md:text-xl text-muted-foreground leading-relaxed font-medium tracking-wide"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              The name <em className="font-display text-foreground not-italic text-xl md:text-2xl">NoaBea</em> embodies our philosophy: revealing natural beauty through gentle care. We believe beautiful skin begins with nourishment, not transformation.
            </motion.p>
          </motion.div>
        </div>

        <Separator className="mb-16 md:mb-32 opacity-15" />

        <motion.div
          {...fadeInUp}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-24"
        >
          <h3 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-6 md:mb-10 text-foreground tracking-tight leading-tight text-shadow-elegant">
            Our Values
          </h3>
          <p className="text-lg md:text-2xl text-muted-foreground leading-relaxed font-medium tracking-wide px-4">
            The principles that guide everything we create.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-10 mb-24 md:mb-48">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Card className="group p-8 md:p-12 h-full frosted-glass hover:shadow-2xl active:scale-100 transition-all duration-300 md:hover:scale-105 relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden="true"
                />
                <motion.div
                  whileHover={prefersReducedMotion ? {} : { rotate: [0, 12, -12, 0], scale: 1.25 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <value.icon className="w-12 h-12 md:w-16 md:h-16 text-primary mb-4 md:mb-8 relative z-10" weight="duotone" aria-hidden="true" />
                </motion.div>
                <h4 className="text-2xl md:text-3xl font-semibold mb-4 md:mb-6 text-foreground tracking-wide relative z-10">
                  {value.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed font-medium text-base md:text-lg tracking-wide relative z-10">
                  {value.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          {...fadeInUp}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary via-accent to-secondary p-12 md:p-20 lg:p-28 text-center shadow-2xl subtle-glow"
        >
          <div className="absolute inset-0 opacity-20">
            <motion.div
              className="absolute top-10 right-10 w-60 h-60 md:w-80 md:h-80 bg-white rounded-full blur-[100px] md:blur-[120px]"
              animate={prefersReducedMotion ? {} : {
                scale: [1, 1.2, 1],
                x: [0, 20, 0],
                y: [0, -20, 0]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-10 left-10 w-72 h-72 md:w-96 md:h-96 bg-white rounded-full blur-[120px] md:blur-[140px]"
              animate={prefersReducedMotion ? {} : {
                scale: [1, 1.3, 1],
                x: [0, -20, 0],
                y: [0, 20, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto">
            <h3 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-6 md:mb-10 text-primary-foreground tracking-tight leading-tight text-shadow-elegant">
              Be Part of Something Beautiful
            </h3>
            <p className="text-lg md:text-2xl lg:text-3xl text-primary-foreground/100 mb-8 md:mb-12 leading-relaxed font-medium tracking-wide px-4 drop-shadow-md">
              Join thousands who&apos;ve discovered the transformative power of truly natural skincare. When you choose NoaBea, you&apos;re choosing quality, sustainability, and radiant skin.
            </p>
            <motion.a
              href="#purchase"
              whileHover={prefersReducedMotion ? {} : { scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center px-8 py-4 md:px-12 md:py-6 bg-white text-primary rounded-full font-bold text-base md:text-lg tracking-widest hover:bg-primary-foreground/95 transition-all duration-300 shadow-2xl relative overflow-hidden"
              aria-label="Go to purchase section to experience NoaBea"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
                initial={{ x: '-100%' }}
                whileHover={prefersReducedMotion ? {} : { x: '100%' }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                aria-hidden="true"
              />
              <span className="relative z-10">Experience NoaBea</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
