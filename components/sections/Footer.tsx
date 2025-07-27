"use client"

import { FOOTER_TEXT } from "@/lib/constants"

export default function Footer() {
  return (
    <footer className="bg-navy text-white-custom py-8 px-4 border-t-4 border-gold">
      <div className="max-w-6xl mx-auto text-center animate-fade-in-up">
        <p className="text-taupe">{FOOTER_TEXT}</p>
      </div>
    </footer>
  )
}
