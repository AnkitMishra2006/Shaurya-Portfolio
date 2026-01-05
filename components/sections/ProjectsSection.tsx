"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PROJECTS, SECTION_HEADINGS, COLORS } from "@/lib/constants"

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 px-4" style={{ backgroundColor: COLORS.projectsBg }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-navy animate-fade-in-up">
          {SECTION_HEADINGS.projects}
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => {
            const iconColors = ["text-gold", "text-burgundy", "text-navy", "text-gray-custom"]
            return (
              <Card
                key={project.title}
                className="border-gold shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up group"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardHeader className="bg-white-custom">
                  <CardTitle className="flex items-center gap-2 text-navy">
                    <project.icon
                      className={`w-5 h-5 ${iconColors[index]} transition-transform duration-300 group-hover:scale-110`}
                    />
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-gray-custom">{project.subtitle}</CardDescription>
                </CardHeader>
                <CardContent className="bg-white-custom">
                  <p className="text-gray-custom mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.badges.map((badge, badgeIndex) => (
                      <Badge
                        key={badge}
                        variant="outline"
                        className="border-gold text-navy hover:bg-gold hover:text-navy transition-all duration-300 hover:scale-105 animate-fade-in-up"
                        style={{ animationDelay: `${200 + index * 200 + badgeIndex * 50}ms` }}
                      >
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
