"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { X } from "lucide-react"
import { EXPERIENCES, COLORS } from "@/lib/constants"
import { useState } from "react"
import Image from "next/image"

export default function ExperienceSection() {
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null)

  return (
    <section id="experience" className="py-16 px-4" style={{ backgroundColor: COLORS.experienceBg }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-navy animate-fade-in-up">Professional Experience</h2>

        <div className="space-y-6">
          {EXPERIENCES.map((exp, index) => (
            <Card
              key={exp.title}
              className="border-gold shadow-lg hover:shadow-2xl transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="bg-white-custom p-6">
                <div className="flex gap-6 items-start">
                  {/* Logo */}
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <img src={exp.logo || "/placeholder.svg"} alt={exp.title} className="w-14 h-14 object-contain" />
                  </div>

                  {/* Experience Details */}
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-navy mb-1">{exp.title}</h4>
                    <p className="text-sm font-semibold text-gold mb-1">{exp.position}</p>
                    <div className="flex flex-wrap gap-2 items-center text-xs text-gray-custom mb-3">
                      <span>{exp.duration}</span>
                      <span>•</span>
                      <span>{exp.location}</span>
                    </div>
                    <p className="text-sm text-gray-custom mb-3">{exp.description}</p>

                    {/* Highlights */}
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-navy mb-2">Key Achievements:</p>
                      <ul className="text-xs text-gray-custom space-y-1 ml-4">
                        {exp.highlights.map((highlight, idx) => (
                          <li key={idx} className="list-disc">
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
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

                  {/* Certificate Thumbnail - Clickable (if exists) */}
                  {exp.certificate && (
                    <div className="w-20 h-24 flex-shrink-0">
                      <button
                        onClick={() => setSelectedCertificate(exp.certificate)}
                        className="w-full h-full border-2 border-gold rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
                        aria-label={`View ${exp.title} certificate`}
                      >
                        <Image
                          src={exp.certificate || "/placeholder.svg"}
                          alt={`${exp.title} Certificate`}
                          width={80}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certificate Modal */}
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
