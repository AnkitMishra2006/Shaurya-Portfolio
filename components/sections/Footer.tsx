"use client"

import { FOOTER_TEXT, COLORS } from "@/lib/constants"

export default function Footer() {
  return (
    <footer className="text-white-custom py-8 px-4 border-t-4 border-gold" style={{ backgroundColor: COLORS.footerBg }}>
      <div className="max-w-6xl mx-auto text-center animate-fade-in-up">
        <p className="text-taupe">{FOOTER_TEXT}</p>
      </div>
    </footer>
  )
}
