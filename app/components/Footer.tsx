'use client'

import { Separator } from '~/components/ui/separator'
import { InstagramLogo, EnvelopeSimple } from '@phosphor-icons/react'
import { motion, useReducedMotion } from 'framer-motion'

export function Footer() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <footer className="border-t border-border/10 bg-background/50 backdrop-blur-sm relative overflow-hidden" role="contentinfo" aria-label="Site footer">
      <div className="container mx-auto px-4 sm:px-6 lg:px-16 py-8 md:py-12 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-10"
        >
          <div>
            <h3 className="font-display text-xl md:text-2xl mb-3 md:mb-4 text-foreground/80 tracking-tight">NoaBea</h3>
            <p className="text-muted-foreground/70 leading-relaxed font-normal text-sm md:text-base tracking-wide">
              Luxury skincare crafted with nature&apos;s finest ingredients.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-foreground/70 tracking-wide text-sm md:text-base">Links</h4>
            <ul className="space-y-2 text-muted-foreground/60 font-normal text-sm">
              <li>
                <a href="#about" className="hover:text-foreground/80 transition-colors duration-200 inline-block">
                  About Us
                </a>
              </li>
              <li>
                <a href="/pages/shipping-returns" className="hover:text-foreground/80 transition-colors duration-200 inline-block">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="/pages/faqs" className="hover:text-foreground/80 transition-colors duration-200 inline-block">
                  FAQs
                </a>
              </li>
              <li>
                <a href="/pages/contact" className="hover:text-foreground/80 transition-colors duration-200 inline-block">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 md:mb-4 text-foreground/70 tracking-wide text-sm md:text-base">Connect</h4>
            <div className="flex gap-3" role="list" aria-label="Social media links">
              <motion.a
                href="https://instagram.com/noabea"
                whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="w-9 h-9 rounded-full bg-muted/30 flex items-center justify-center text-muted-foreground hover:bg-primary/20 hover:text-foreground transition-all duration-200"
                aria-label="Follow us on Instagram"
              >
                <InstagramLogo className="w-5 h-5" weight="regular" aria-hidden="true" />
              </motion.a>
              <motion.a
                href="mailto:hello@noabea.com"
                whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="w-9 h-9 rounded-full bg-muted/30 flex items-center justify-center text-muted-foreground hover:bg-primary/20 hover:text-foreground transition-all duration-200"
                aria-label="Contact us via email"
              >
                <EnvelopeSimple className="w-5 h-5" weight="regular" aria-hidden="true" />
              </motion.a>
            </div>
          </div>
        </motion.div>

        <Separator className="mb-6 opacity-10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs md:text-sm text-muted-foreground/60 font-normal">
          <p className="tracking-wide">© 2024 NoaBea. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/policies/privacy-policy" className="hover:text-foreground/70 transition-colors duration-200 inline-block">
              Privacy
            </a>
            <a href="/policies/terms-of-service" className="hover:text-foreground/70 transition-colors duration-200 inline-block">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
