"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { BookOpen, Calendar, X } from "lucide-react"
import { EDUCATION, SECTION_HEADINGS, CERTIFICATES, COLORS } from "@/lib/constants"
import { useState } from "react"
import Image from "next/image"

export default function EducationSection() {
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null)

  return (
    <section id="education" className="py-16 px-4" style={{ backgroundColor: COLORS.educationBg }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-navy animate-fade-in-up">
          {SECTION_HEADINGS.education}
        </h2>

        {/* Degree Card */}
        <Card
          className="max-w-4xl mx-auto border-gold shadow-xl hover:shadow-2xl transition-all duration-500 animate-fade-in-up mb-8"
          style={{ animationDelay: "200ms" }}
        >
          <CardHeader className="bg-gradient-to-r from-navy to-gray-custom text-white-custom">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white-custom rounded-lg flex items-center justify-center transition-transform duration-300 hover:scale-110">
                <img src="/images/college_logo.png" alt="Asian Law College Logo" className="w-10 h-10 object-contain" />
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
                <BookOpen className="w-4 h-4" />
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

        {CERTIFICATES.length > 0 && (
          <div className="max-w-4xl mx-auto mt-8">
            <h3 className="text-2xl font-bold text-navy mb-6 animate-fade-in-up">Certifications</h3>
            {CERTIFICATES.map((cert, index) => (
              <Card
                key={cert.credentialId}
                className="border-gold shadow-lg hover:shadow-2xl transition-all duration-500 animate-fade-in-up mt-4"
                style={{ animationDelay: `${300 + index * 100}ms`, backgroundColor: COLORS.educationBg }}
              >
                <CardContent className="bg-white-custom p-6">
                  <div className="flex gap-6 items-start">
                    {/* Logo */}
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <img
                        src={cert.logo || "/placeholder.svg"}
                        alt={cert.institution}
                        className="w-14 h-14 object-contain"
                      />
                    </div>

                    {/* Certificate Details */}
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-navy mb-1">{cert.title}</h4>
                      <p className="text-sm text-gray-custom mb-1">{cert.institution}</p>
                      <div className="flex flex-wrap gap-2 items-center text-xs text-gray-custom mb-3">
                        <span>Issued {cert.issuedDate}</span>
                        <span>•</span>
                        <span>Credential ID {cert.credentialId}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="outline"
                            className="text-xs border-gold text-navy bg-taupe hover:bg-gold hover:text-navy transition-colors duration-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Certificate Thumbnail - Clickable */}
                    <div className="w-20 h-24 flex-shrink-0">
                      <button
                        onClick={() => setSelectedCertificate(cert.certificate)}
                        className="w-full h-full border-2 border-gold rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
                        aria-label={`View ${cert.title} certificate`}
                      >
                        <Image
                          src={cert.certificate || "/placeholder.svg"}
                          alt={`${cert.title} Certificate`}
                          width={80}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {selectedCertificate && (
          <div
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedCertificate(null)}
          >
            <div
              className="relative bg-white-custom rounded-lg overflow-auto max-h-[95vh] max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCertificate(null)}
                className="sticky top-4 right-4 z-10 bg-navy text-white-custom p-2 rounded-full hover:bg-gold transition-colors duration-300 float-right mr-4"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="flex items-center justify-center p-4">
                <Image
                  src={selectedCertificate || "/placeholder.svg"}
                  alt="Certificate"
                  width={800}
                  height={1100}
                  className="w-full h-auto max-w-2xl object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
