"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="Loom and Living" width={120} height={60} className="h-12 w-auto" />
          </div>
          <div className="flex items-center gap-8">
            <a href="#about" className="text-sm hover:text-secondary transition-colors">
              About
            </a>
            <a href="#studio" className="text-sm hover:text-secondary transition-colors">
              Studio
            </a>
            <a href="#process" className="text-sm hover:text-secondary transition-colors">
              Process
            </a>
            <a href="#gallery" className="text-sm hover:text-secondary transition-colors">
              Gallery
            </a>
            <a href="#contact" className="text-sm hover:text-secondary transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
