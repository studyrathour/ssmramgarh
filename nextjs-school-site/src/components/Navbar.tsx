"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { Moon, Sun, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"

// Correcting the next-themes import
import { useTheme as useNextTheme } from "next-themes"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Courses", href: "/courses" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
  { name: "Disclosure", href: "/mandatory-public-disclosure" },
]

export default function Navbar() {
  const pathname = usePathname()
  const { theme, setTheme } = useNextTheme()
  const [mounted, setMounted] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full z-50 px-4 py-3"
    >
      <div className="max-w-7xl mx-auto rounded-2xl glass-panel px-6 py-4 flex items-center justify-between border border-white/20 dark:border-white/10 shadow-[0_0_15px_rgba(0,255,255,0.3)] dark:shadow-[0_0_20px_rgba(255,0,255,0.3)]">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="Logo" width={40} height={40} className="rounded-full neon-border" />
          <span className="font-bold text-xl tracking-tight hidden md:block lg:block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 dark:from-fuchsia-400 dark:to-purple-600 drop-shadow-[0_0_8px_rgba(0,255,255,0.8)] dark:drop-shadow-[0_0_8px_rgba(255,0,255,0.8)]">
            Sarswati Shishu Mandir
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative px-3 py-1.5 text-sm font-medium transition-colors hover:text-cyan-500 dark:hover:text-fuchsia-400",
                pathname === link.href ? "text-cyan-600 dark:text-fuchsia-500" : "text-gray-700 dark:text-gray-300"
              )}
            >
              {pathname === link.href && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute inset-0 bg-cyan-100/50 dark:bg-fuchsia-900/30 rounded-lg -z-10 shadow-[0_0_10px_rgba(0,255,255,0.4)] dark:shadow-[0_0_10px_rgba(255,0,255,0.4)]"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {link.name}
            </Link>
          ))}

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full glass-button hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            {mounted && theme === 'dark' ? <Sun size={20} className="text-yellow-400 drop-shadow-[0_0_5px_rgba(255,255,0,0.8)]" /> : <Moon size={20} className="text-cyan-600 drop-shadow-[0_0_5px_rgba(0,255,255,0.8)]" />}
          </button>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-full glass-button"
          >
            {mounted && theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-full glass-button">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-24 left-4 right-4 glass-panel rounded-2xl p-4 flex flex-col gap-4 lg:hidden border border-white/20 shadow-[0_0_15px_rgba(0,255,255,0.3)]"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "px-4 py-2 rounded-lg text-center font-medium transition-colors",
                pathname === link.href ? "bg-cyan-500/20 text-cyan-600 dark:bg-fuchsia-500/20 dark:text-fuchsia-400" : "hover:bg-black/5 dark:hover:bg-white/5"
              )}
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.nav>
  )
}
