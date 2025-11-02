'use client'

// eslint-disable-next-line eslint-comments/disable-enable-pair
/* eslint-disable react/no-array-index-key */
import { Card } from '~/components/ui/card'
import { Separator } from '~/components/ui/separator'
import { Badge } from '~/components/ui/badge'
import { CheckCircleIcon, LeafIcon, SparkleIcon, DropIcon } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'framer-motion'

const benefits = [
  { icon: DropIcon, title: 'Deep Hydration', description: 'Intensive moisture that lasts all day, keeping skin soft and supple' },
  { icon: SparkleIcon, title: 'Natural Radiance', description: 'Reveals your skin\'s inner glow with gentle botanical nourishment' },
  { icon: LeafIcon, title: 'Pure Botanicals', description: 'Carefully selected organic ingredients that work in harmony with your skin' },
]

const ingredients = [
  'Organic Shea Butter',
  'Jojoba Oil',
  'Vitamin E',
  'Aloe Vera',
  'Chamomile Extract',
  'Lavender Oil',
]

const features = [
  'Cruelty-Free',
  'Vegan',
  'Paraben-Free',
  'Organic',
  'Sustainable',
]

export function ProductDetails() {
  const prefersReducedMotion = useReducedMotion()

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1
      }
    }
  }

  const item = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  }
  return (
    <section id="details" className="py-16 md:py-32 lg:py-44 bg-background relative overflow-hidden" aria-labelledby="details-heading">
      <div className="absolute inset-0 opacity-8" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-primary rounded-full blur-[100px] md:blur-[180px] gentle-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-accent rounded-full blur-[100px] md:blur-[180px] gentle-pulse animation-delay-3s" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-16 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-12 md:mb-24"
        >
          <h2 id="details-heading" className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-4 md:mb-8 text-foreground tracking-tight leading-tight text-shadow-elegant px-4">
            The Science of Beautiful Skin
          </h2>
          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed tracking-wide px-4">
            Discover the power of botanicals, blended with precision to reveal your skin&apos;s natural radiance
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-6 md:gap-10 mb-12 md:mb-24"
          role="list"
          aria-label="Product benefits"
        >
          {benefits.map((benefit, index) => (
            <motion.div key={index} variants={item} role="listitem">
              <Card className="group p-8 md:p-12 h-full hover:shadow-2xl active:scale-100 transition-all duration-300 frosted-glass md:hover:scale-105 relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
                <motion.div
                  whileHover={prefersReducedMotion ? {} : { rotate: [0, 6, -6, 0], scale: 1.25 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  <benefit.icon className="w-12 h-12 md:w-16 md:h-16 text-primary mb-4 md:mb-8 relative z-10" weight="duotone" aria-hidden="true" />
                </motion.div>
                <h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4 text-foreground tracking-wide relative z-10">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-medium text-base md:text-lg relative z-10">{benefit.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-2 gap-8 md:gap-14 items-start"
        >
          <Card className="p-8 md:p-12 lg:p-14 frosted-glass hover:shadow-2xl active:scale-100 transition-all duration-300 md:hover:scale-[1.02] relative overflow-hidden">
            <motion.div
              className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"
              animate={prefersReducedMotion ? {} : { scale: [1, 1.2, 1], rotate: [0, 90, 180, 270, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            />
            <h3 className="text-2xl md:text-3xl font-display font-semibold mb-6 md:mb-10 text-foreground tracking-wide relative z-10">
              Key Ingredients
            </h3>
            <ul className="space-y-4 md:space-y-6 relative z-10" aria-label="List of key ingredients">
              {ingredients.map((ingredient, index) => (
                <motion.li
                  key={index}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: prefersReducedMotion ? 0 : index * 0.05, duration: 0.4 }}
                  className="flex items-center gap-3 md:gap-5 group cursor-default"
                >
                  <motion.div
                    whileHover={prefersReducedMotion ? {} : { scale: 1.25, rotate: 12 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <CheckCircleIcon className="w-5 h-5 md:w-6 md:h-6 text-primary flex-shrink-0" weight="fill" aria-hidden="true" />
                  </motion.div>
                  <span className="text-foreground font-medium text-base md:text-lg tracking-wide">{ingredient}</span>
                </motion.li>
              ))}
            </ul>
          </Card>

          <div className="space-y-6 md:space-y-10">
            <Card className="p-8 md:p-12 lg:p-14 frosted-glass hover:shadow-2xl active:scale-100 transition-all duration-300 md:hover:scale-[1.02] relative overflow-hidden">
              <motion.div
                className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent/10 rounded-full blur-2xl"
                animate={prefersReducedMotion ? {} : { scale: [1, 1.3, 1], rotate: [360, 270, 180, 90, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                aria-hidden="true"
              />
              <h3 className="text-2xl md:text-3xl font-display font-semibold mb-6 md:mb-10 text-foreground tracking-wide relative z-10">
                How to Use
              </h3>
              <ol className="space-y-6 md:space-y-8 relative z-10" aria-label="Application instructions">
                <li className="flex gap-4 md:gap-6 group">
                  <motion.span
                    whileHover={prefersReducedMotion ? {} : { scale: 1.1, rotate: 360 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm md:text-base border-2 border-primary/30 shadow-lg shadow-primary/20 cursor-default"
                  >
                    1
                  </motion.span>
                  <p className="text-muted-foreground pt-2 md:pt-2.5 font-medium text-base md:text-lg tracking-wide">
                    Apply to clean, dry skin after bathing
                  </p>
                </li>
                <li className="flex gap-4 md:gap-6 group">
                  <motion.span
                    whileHover={prefersReducedMotion ? {} : { scale: 1.1, rotate: 360 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm md:text-base border-2 border-primary/30 shadow-lg shadow-primary/20 cursor-default"
                  >
                    2
                  </motion.span>
                  <p className="text-muted-foreground pt-2 md:pt-2.5 font-medium text-base md:text-lg tracking-wide">
                    Massage gently in circular motions
                  </p>
                </li>
                <li className="flex gap-4 md:gap-6 group">
                  <motion.span
                    whileHover={prefersReducedMotion ? {} : { scale: 1.1, rotate: 360 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm md:text-base border-2 border-primary/30 shadow-lg shadow-primary/20 cursor-default"
                  >
                    3
                  </motion.span>
                  <p className="text-muted-foreground pt-2 md:pt-2.5 font-medium text-base md:text-lg tracking-wide">
                    Allow to absorb fully for best results
                  </p>
                </li>
              </ol>
            </Card>

            <div className="flex flex-wrap gap-3 md:gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: prefersReducedMotion ? 0 : index * 0.05, duration: 0.3 }}
                  whileHover={prefersReducedMotion ? {} : { scale: 1.1, rotate: [-2, 2, -2, 0] }}
                >
                  <Badge
                    variant="secondary"
                    className="px-4 py-2 md:px-6 md:py-3 text-sm md:text-base bg-secondary/30 text-secondary-foreground border-2 border-secondary/50 hover:bg-secondary/40 active:scale-100 transition-all duration-300 font-medium tracking-wider shadow-lg hover:shadow-xl cursor-default"
                  >
                    {feature}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
