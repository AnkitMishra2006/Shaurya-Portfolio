"use client"

import { Button } from "@/components/ui/button"
import { Mail, MapPin, BookOpen } from "lucide-react"
import { PERSONAL_INFO, RESUME_CONFIG, COLORS } from "@/lib/constants"
import { useEffect, useState } from "react"

function TypingText({ speed = 50 }: { speed?: number }) {
  const phrases = ["Student of Law", "Learner", "Enthusiast"]
  const [displayedText, setDisplayedText] = useState("")
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayedText.length < currentPhrase.length) {
            setDisplayedText(currentPhrase.slice(0, displayedText.length + 1))
          } else {
            // Typing complete, wait 1 second before deleting
            setTimeout(() => setIsDeleting(true), 1000)
          }
        } else {
          if (displayedText.length > 0) {
            setDisplayedText(displayedText.slice(0, displayedText.length - 1))
          } else {
            // Deleting complete, move to next phrase
            setIsDeleting(false)
            setPhraseIndex((prev) => (prev + 1) % phrases.length)
          }
        }
      },
      isDeleting ? 30 : speed,
    )

    return () => clearTimeout(timeout)
  }, [displayedText, phraseIndex, isDeleting])

  return (
    <span>
      {displayedText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

export default function HeroSection() {
  const handleResumeClick = () => {
    try {
      window.open(RESUME_CONFIG.driveLink, "_blank", "noopener,noreferrer")
    } catch (error) {
      console.error("Error opening resume:", error)
      window.location.href = RESUME_CONFIG.driveLink
    }
  }

  return (
    <section className="py-16 px-20 md:py-24" style={{ backgroundColor: COLORS.heroBg }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-16 lg:gap-20">
          {/* Left Side - Text Content */}
          <div className="w-full md:w-1/2 flex flex-col justify-end animate-fade-in-up">
            {/* Name */}
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy mb-4"
              style={{ animationDelay: "100ms" }}
            >
              {PERSONAL_INFO.name}
            </h1>

            {/* Typing Animation - Motto/Title */}
            <p
              className="text-2xl md:text-3xl lg:text-4xl font-black text-navy mb-6 min-h-[3rem] animate-fade-in-up"
              style={{ animationDelay: "300ms" }}
            >
              <TypingText speed={40} />
            </p>

            {/* Tagline */}
            <p
              className="text-base md:text-lg text-slate mb-6 leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "600ms" }}
            >
              Passionate about legal research, justice, and building a strong foundation in law. Committed to making a
              positive impact through legal practice and community service.
            </p>

            {/* College Location */}
            <p
              className="flex items-center gap-2 text-base md:text-lg text-navy font-medium mb-8 animate-fade-in-up"
              style={{ animationDelay: "800ms" }}
            >
              <MapPin className="w-5 h-5 flex-shrink-0" style={{ color: COLORS.brass }} />
              {PERSONAL_INFO.location}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "1000ms" }}>
              <Button
                size="lg"
                className="text-white transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform"
                style={{
                  backgroundColor: COLORS.brass,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = COLORS.brass)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = COLORS.brass)}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Mail className="w-5 h-5 mr-2" />
                Get In Touch
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="transition-all duration-300 hover:scale-105 transform bg-transparent"
                // style={{
                //   borderColor: COLORS.navy,
                //   color: COLORS.navy,
                // }}
                onClick={handleResumeClick}
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Resume
              </Button>
            </div>
          </div>

          {/* Right Side - Image */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-center animate-fade-in-up">
            <div className="w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 relative">
              <img
                src="/images/shaurya.jpeg"
                alt="Shaurya Shandilya - Law Student"
                className="h-full object-cover border-6 rounded-full shadow-2xl hover:scale-105 transition-transform duration-500 hover:shadow-3xl w-full leading-7"
                style={{ borderColor: COLORS.brass }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
