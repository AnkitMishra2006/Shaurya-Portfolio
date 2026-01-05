"use client"

import Header from "@/components/sections/Header"
import HeroSection from "@/components/sections/HeroSection"
import AboutSection from "@/components/sections/AboutSection"
import EducationSection from "@/components/sections/EducationSection"
import SkillsSection from "@/components/sections/SkillsSection"
import ExperienceSection from "@/components/sections/ExperienceSection"
import ProjectsSection from "@/components/sections/ProjectsSection"
import ContactSection from "@/components/sections/ContactSection"
import Footer from "@/components/sections/Footer"
import { ToastProvider } from "@/components/ui/toast"

export default function Portfolio() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-gradient-to-br from-taupe to-white-custom">
        <Header />
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <SkillsSection />
        {/* <ProjectsSection /> */}
        <ContactSection />
        <Footer />
      </div>
    </ToastProvider>
  )
}
