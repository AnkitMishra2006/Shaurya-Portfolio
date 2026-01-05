"use client"

import { NAV_LINKS } from "@/lib/constants"

export default function Header() {
  return (
    <header className="bg-navy shadow-lg border-b border-gold sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-taupe hover:text-gold transition-colors duration-300 animate-fade-in">
          Shaurya Shandilya
        </h1>
        <nav className="hidden md:flex space-x-6">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className="text-taupe hover:text-gold transition-all duration-300 hover:scale-105 animate-fade-in cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={(e) => {
                e.preventDefault()
                document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
