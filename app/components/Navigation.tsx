'use client'

import { useState, useEffect } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ShoppingBag, Leaf } from '@phosphor-icons/react'

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const { scrollY } = useScroll()
  
  const navOpacity = useTransform(scrollY, [0, 100], [0, 0.8])
  const navBlur = useTransform(scrollY, [0, 100], [0, 16])
  const bgColor = useTransform(navOpacity, (v) => `rgba(255, 255, 255, ${v})`)
  const backdropBlur = useTransform(navBlur, (v) => `blur(${v}px)`)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={prefersReducedMotion ? {} : {
        backgroundColor: bgColor,
        backdropFilter: backdropBlur,
      }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div 
        className={`border-b transition-all duration-300 ${
          isScrolled ? 'border-border/20' : 'border-transparent'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">
            <motion.a
              href="#"
              className="flex items-center gap-2 md:gap-3 font-display text-xl md:text-2xl text-foreground tracking-tight hover:text-primary transition-colors duration-300 group"
              whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Leaf 
                weight="fill" 
                className="w-6 h-6 md:w-7 md:h-7 text-primary group-hover:text-accent transition-colors duration-300" 
                aria-hidden="true" 
              />
              <span>NoaBea</span>
            </motion.a>

            <div className="hidden md:flex items-center gap-8 lg:gap-12">
              <a
                href="#about"
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors duration-200 tracking-wide"
              >
                About
              </a>
              <a
                href="#details"
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors duration-200 tracking-wide"
              >
                Product
              </a>
              <a
                href="#newsletter"
                className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors duration-200 tracking-wide"
              >
                Newsletter
              </a>
            </div>

            <motion.a
              href="#purchase"
              whileHover={prefersReducedMotion ? {} : { scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground transition-all duration-300"
              aria-label="View shopping basket"
            >
              <ShoppingBag weight="bold" className="w-5 h-5 md:w-6 md:h-6" aria-hidden="true" />
            </motion.a>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
