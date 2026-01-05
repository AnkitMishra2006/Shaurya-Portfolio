"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SKILLS, SECTION_HEADINGS, COLORS } from "@/lib/constants"

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 px-4" style={{ backgroundColor: COLORS.skillsBg }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-navy animate-fade-in-up">{SECTION_HEADINGS.skills}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {Object.values(SKILLS).map((skillCategory, index) => {
            const colors = ["text-gold", "text-burgundy", "text-navy"]
            const bgColors = ["bg-gold", "bg-burgundy", "bg-navy"]
            return (
              <Card
                key={skillCategory.title}
                className="border-gold shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up group"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardHeader
                  className={`${bgColors[index]} text-white-custom transition-transform duration-300 group-hover:scale-105`}
                >
                  <CardTitle className="flex items-center gap-2">
                    <skillCategory.icon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
                    {skillCategory.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="bg-white-custom">
                  <ul className="space-y-3 text-gray-custom">
                    {skillCategory.skills.map((skill, skillIndex) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 hover:text-navy transition-colors duration-300 animate-fade-in-up"
                        style={{ animationDelay: `${200 + index * 200 + skillIndex * 50}ms` }}
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${bgColors[index]} transition-transform duration-300 hover:scale-150`}
                        ></div>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
