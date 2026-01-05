"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ABOUT_CONTENT, SECTION_HEADINGS, COLORS } from "@/lib/constants"

export default function AboutSection() {
  return (
    <section id="about" className="py-16 px-4" style={{ backgroundColor: COLORS.aboutBg }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-navy animate-fade-in-up">{SECTION_HEADINGS.about}</h2>

        {/* Main About Content */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="text-center mb-8 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            <p className="text-lg text-navy leading-relaxed mb-6">{ABOUT_CONTENT.description1}</p>
            <p className="text-lg text-navy leading-relaxed">{ABOUT_CONTENT.description2}</p>
          </div>

          {/* Skills Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {ABOUT_CONTENT.badges.map((badge, index) => (
              <Badge
                key={badge}
                className="bg-gold text-navy border-gold px-4 py-2 text-sm hover:bg-burgundy hover:text-white hover:scale-105 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${400 + index * 100}ms` }}
              >
                {badge}
              </Badge>
            ))}
          </div>
        </div>

        {/* Philosophy Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {ABOUT_CONTENT.philosophyCards.map((card, index) => (
            <Card
              key={card.title}
              className="border-gold shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up group bg-white"
              style={{ animationDelay: `${600 + index * 200}ms` }}
            >
              <CardContent className="p-8 text-center">
                <div className="mb-4">
                  <div
                    className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${index === 0 ? "bg-gold" : "bg-burgundy"}`}
                  >
                    <card.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="font-bold text-xl text-navy mb-3">{card.title}</h3>
                <p className="text-navy text-lg leading-relaxed">{card.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
