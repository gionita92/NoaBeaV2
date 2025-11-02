'use client'

import { useState, useEffect } from 'react'
import { Button } from '~/components/ui/button'
import { ShoppingCartIcon } from '@phosphor-icons/react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { toast } from 'sonner'

export function FloatingPreorderButton() {
  const [isVisible, setIsVisible] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight

      setIsVisible(scrollPosition > windowHeight * 0.5)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handlePreorder = () => {
    // Scroll to purchase section
    const purchaseSection = document.getElementById('purchase')
    if (purchaseSection) {
      purchaseSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed bottom-4 right-4 md:bottom-10 md:right-10 z-50"
        >
          <motion.div
            whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              onClick={handlePreorder}
              className="relative h-12 px-6 text-xs md:h-14 md:px-10 md:text-base font-bold tracking-widest bg-primary hover:bg-accent text-primary-foreground transition-all duration-500 rounded-full cta-glow overflow-hidden group"
              aria-label="Pre-order NoaBea body crème"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%' }}
                animate={prefersReducedMotion ? {} : { x: ['100%', '-100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                aria-hidden="true"
              />
              <motion.div
                animate={prefersReducedMotion ? {} : { rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block"
              >
                <ShoppingCartIcon className="w-4 h-4 md:w-5 md:h-5 mr-2 relative z-10 inline" weight="bold" aria-hidden="true" />
              </motion.div>
              <span className="relative z-10">Pre-Order Now</span>
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
