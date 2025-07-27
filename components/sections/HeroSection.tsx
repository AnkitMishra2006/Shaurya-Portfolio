"use client"

import { Button } from "@/components/ui/button"
import { Mail, MapPin, BookOpen } from "lucide-react"
import { PERSONAL_INFO, ABOUT_CONTENT, RESUME_CONFIG } from "@/lib/constants"

export default function HeroSection() {
  const handleResumeClick = () => {
    try {
      window.open(RESUME_CONFIG.driveLink, "_blank", "noopener,noreferrer")
    } catch (error) {
      console.error("Error opening resume:", error)
      // Fallback: try to navigate to the link
      window.location.href = RESUME_CONFIG.driveLink
    }
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mb-8">
          <div className="w-56 h-56 md:w-64 md:h-64 mx-auto mb-8 relative animate-fade-in-up">
            <img
              src="/images/shaurya.jpeg"
              alt="Shaurya Shandilya - Law Student"
              className="w-full h-full object-cover border-6 border-gold rounded-full shadow-2xl hover:scale-105 transition-transform duration-500 hover:shadow-3xl"
            />
          </div>
          <h1
            className="text-4xl md:text-6xl font-bold text-navy mb-4 animate-fade-in-up"
            style={{ animationDelay: "200ms" }}
          >
            {PERSONAL_INFO.name}
          </h1>
          <p className="text-xl text-gray-custom mb-2 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
            {PERSONAL_INFO.title}
          </p>
          <p
            className="text-lg text-gray-custom flex items-center justify-center gap-2 animate-fade-in-up"
            style={{ animationDelay: "600ms" }}
          >
            <MapPin className="w-5 h-5" />
            {PERSONAL_INFO.location}
          </p>
        </div>
        <p
          className="text-lg text-gray-custom max-w-2xl mx-auto mb-8 animate-fade-in-up"
          style={{ animationDelay: "800ms" }}
        >
          {ABOUT_CONTENT.heroDescription}
        </p>
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
          style={{ animationDelay: "1000ms" }}
        >
          <Button
            size="lg"
            className="bg-gold hover:bg-burgundy text-navy hover:text-white-custom transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 transform"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            <Mail className="w-5 h-5 mr-2" />
            Get In Touch
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-navy text-navy hover:bg-navy hover:text-white-custom bg-transparent transition-all duration-300 hover:scale-105 transform"
            onClick={handleResumeClick}
          >
            <BookOpen className="w-5 h-5 mr-2" />
            Resume
          </Button>
        </div>
      </div>
    </section>
  )
}
