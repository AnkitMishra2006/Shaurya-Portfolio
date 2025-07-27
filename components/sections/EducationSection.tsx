"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { GraduationCap, MapPin, BookOpen, Calendar } from "lucide-react"
import { EDUCATION, PERSONAL_INFO, SECTION_HEADINGS } from "@/lib/constants"

export default function EducationSection() {
  return (
    <section id="education" className="py-16 px-4 bg-taupe">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-navy animate-fade-in-up">
          {SECTION_HEADINGS.education}
        </h2>
        <Card
          className="max-w-4xl mx-auto border-gold shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in-up"
          style={{ animationDelay: "200ms" }}
        >
          <CardHeader className="bg-gradient-to-r from-navy to-gray-custom text-white-custom">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gold rounded-lg flex items-center justify-center transition-transform duration-300 hover:scale-110">
                <GraduationCap className="w-6 h-6 text-navy" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-navy font-bold bg-white-custom px-2 py-1 rounded">
                  {EDUCATION.degree}
                </CardTitle>
                <CardDescription className="text-navy font-semibold bg-white-custom px-2 py-1 rounded mt-2">
                  {EDUCATION.institution}
                </CardDescription>
                <p className="text-navy font-medium bg-white-custom px-2 py-1 rounded mt-1">{EDUCATION.duration}</p>
              </div>
              <Badge
                variant="outline"
                className="text-sm border-gold text-gold bg-white-custom hover:bg-gold hover:text-navy transition-colors duration-300"
              >
                <Calendar className="w-4 h-4 mr-1" />
                {EDUCATION.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="bg-white-custom">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-gray-custom hover:text-navy transition-colors duration-300">
                <MapPin className="w-4 h-4" />
                <span>{PERSONAL_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-custom hover:text-navy transition-colors duration-300">
                <GraduationCap className="w-4 h-4" />
                <span>Previous Education: {EDUCATION.previousEducation}</span>
              </div>
              <Separator className="bg-gold" />
              <div>
                <h4 className="font-semibold text-navy mb-3">Key Subjects & Areas of Study:</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="space-y-2 text-gray-custom">
                    {EDUCATION.subjects.slice(0, 4).map((subject, index) => (
                      <li
                        key={subject}
                        className="flex items-center gap-2 hover:text-navy transition-colors duration-300 animate-fade-in-up"
                        style={{ animationDelay: `${400 + index * 100}ms` }}
                      >
                        <BookOpen className="w-4 h-4 text-gold" />
                        {subject}
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2 text-gray-custom">
                    {EDUCATION.subjects.slice(4).map((subject, index) => (
                      <li
                        key={subject}
                        className="flex items-center gap-2 hover:text-navy transition-colors duration-300 animate-fade-in-up"
                        style={{ animationDelay: `${800 + index * 100}ms` }}
                      >
                        <BookOpen className="w-4 h-4 text-gold" />
                        {subject}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
