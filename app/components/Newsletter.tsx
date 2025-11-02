'use client'

import { useState } from 'react'
import { Card } from '~/components/ui/card'
import { Button } from '~/components/ui/button'
import { Input } from '~/components/ui/input'
import { EnvelopeSimpleIcon, SparkleIcon } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'framer-motion'
import { toast } from 'sonner'
import { useFetcher } from 'react-router'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const fetcher = useFetcher()
  const prefersReducedMotion = useReducedMotion()

  const isSubmitting = fetcher.state === 'submitting'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address')
      return
    }

    // Submit to newsletter endpoint
    fetcher.submit({ email }, { method: 'post', action: '/api/newsletter' })

    // Show success toast immediately for better UX
    toast.success('Welcome to our community!', {
      description: 'Check your inbox for exclusive skincare tips'
    })

    setEmail('')
  }

  return (
    <section className="py-16 md:py-32 lg:py-44 bg-card/30 relative overflow-hidden" aria-labelledby="newsletter-heading">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-primary rounded-full blur-[120px] md:blur-[180px] gentle-pulse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-16 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <Card className="max-w-4xl mx-auto p-8 md:p-16 lg:p-20 shadow-2xl bg-gradient-to-br from-primary via-primary to-accent border-0 relative overflow-hidden subtle-glow gradient-shift">
            <motion.div
              className="absolute -top-20 md:-top-28 -right-20 md:-right-28 w-60 h-60 md:w-80 md:h-80 bg-primary-foreground/10 rounded-full blur-3xl"
              animate={prefersReducedMotion ? {} : { scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-20 md:-bottom-28 -left-20 md:-left-28 w-60 h-60 md:w-80 md:h-80 bg-primary-foreground/10 rounded-full blur-3xl"
              animate={prefersReducedMotion ? {} : { scale: [1, 1.3, 1], rotate: [360, 180, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative z-10">
              <motion.div
                className="flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-8"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.2, duration: 0.4 }}
                aria-hidden="true"
              >
                <motion.div
                  animate={prefersReducedMotion ? {} : { rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <SparkleIcon className="w-6 h-6 md:w-8 md:h-8 text-primary-foreground" weight="fill" aria-hidden="true" />
                </motion.div>
                <EnvelopeSimpleIcon className="w-8 h-8 md:w-10 md:h-10 text-primary-foreground" weight="duotone" aria-hidden="true" />
                <motion.div
                  animate={prefersReducedMotion ? {} : { rotate: [0, -360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <SparkleIcon className="w-6 h-6 md:w-8 md:h-8 text-primary-foreground" weight="fill" aria-hidden="true" />
                </motion.div>
              </motion.div>

              <h2 id="newsletter-heading" className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center mb-6 md:mb-8 text-primary-foreground tracking-tight leading-tight text-shadow-elegant">
                Stay Connected
              </h2>

              <p className="text-center text-primary-foreground/100 text-base md:text-xl mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed font-medium tracking-wide px-4 drop-shadow-md">
                Get exclusive access to new products, skincare tips, and special offers. Join our community of conscious beauty lovers.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 md:gap-5" aria-label="Newsletter subscription form">
                <Input
                  type="email"
                  id="newsletter-email"
                  name="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                  className="flex-1 h-14 md:h-16 px-6 md:px-8 bg-primary-foreground/95 border-2 border-primary-foreground/30 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary-foreground/60 rounded-2xl font-light text-base md:text-lg shadow-xl"
                  aria-label="Email address for newsletter"
                  aria-required="true"
                  required
                />
                <motion.div whileHover={prefersReducedMotion ? {} : { scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="h-14 md:h-16 px-8 md:px-12 bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold tracking-widest shadow-2xl transition-all duration-500 rounded-2xl relative overflow-hidden"
                    aria-label={isSubmitting ? "Subscribing to newsletter" : "Subscribe to newsletter"}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent"
                      initial={{ x: '-100%' }}
                      animate={isSubmitting && !prefersReducedMotion ? { x: ['100%', '-100%'] } : {}}
                      whileHover={prefersReducedMotion ? {} : { x: '100%' }}
                      transition={{ duration: 0.7, ease: 'easeInOut', repeat: isSubmitting ? Infinity : 0 }}
                      aria-hidden="true"
                    />
                    <span className="relative z-10">{isSubmitting ? 'Subscribing...' : 'Subscribe'}</span>
                  </Button>
                </motion.div>
              </form>

              <p className="text-center text-primary-foreground/95 text-sm md:text-base mt-8 md:mt-10 font-medium tracking-wider">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
