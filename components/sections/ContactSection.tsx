"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail, Loader2, ExternalLink } from "lucide-react"
import { CONTACT_INFO, SECTION_HEADINGS, CONTACT_CONTENT } from "@/lib/constants"
import { sendContactEmail, type ContactFormData } from "@/lib/email-service"
import { useToast } from "@/components/ui/toast"

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { addToast } = useToast()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      addToast({
        type: "error",
        title: "Validation Error",
        description: "Please fill in all required fields.",
      })
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      addToast({
        type: "error",
        title: "Invalid Email",
        description: "Please enter a valid email address.",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const result = await sendContactEmail(formData)

      if (result.success) {
        addToast({
          type: "success",
          title: "Message Sent Successfully! 🎉",
          description: "Thank you for your message. I'll get back to you soon!",
          duration: 6000,
        })

        // Reset form
        setFormData({
          name: "",
          email: "",
          message: "",
        })
      } else {
        addToast({
          type: "error",
          title: "Failed to Send Message",
          description: result.message || "Something went wrong. Please try again later.",
        })
      }
    } catch (error) {
      addToast({
        type: "error",
        title: "Network Error",
        description: "Unable to send message. Please check your connection and try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-16 px-4 bg-white-custom">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-8 text-navy animate-fade-in-up">{SECTION_HEADINGS.contact}</h2>
          <p className="text-lg text-gray-custom mb-8 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            {CONTACT_CONTENT.description}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
            <h3 className="text-2xl font-semibold text-navy mb-6">Contact Information</h3>
            {CONTACT_INFO.map((contact, index) => {
              const colors = ["text-gold", "text-burgundy", "text-blue-700", "text-navy"]
              const bgColors = ["bg-gold", "bg-burgundy", "bg-blue-600", "bg-navy"]

              const isClickable =
                contact.action &&
                (contact.title === "LinkedIn" || contact.title === "Email" || contact.title === "Phone")

              return (
                <div
                  key={contact.title}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${600 + index * 100}ms` }}
                >
                  {isClickable ? (
                    <a
                      href={contact.action}
                      target={contact.title === "LinkedIn" ? "_blank" : undefined}
                      rel={contact.title === "LinkedIn" ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 p-4 bg-taupe rounded-lg hover:bg-gold hover:scale-105 transition-all duration-300 group"
                    >
                      <div
                        className={`w-12 h-12 ${bgColors[index]} rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
                      >
                        <contact.icon className="w-6 h-6 text-white-custom" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-navy group-hover:text-navy">{contact.title}</h4>
                        <p className="text-gray-custom group-hover:text-navy">{contact.value}</p>
                      </div>
                      {contact.title === "LinkedIn" && (
                        <ExternalLink className="w-4 h-4 text-navy group-hover:text-navy" />
                      )}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-4 bg-taupe rounded-lg hover:bg-gold hover:scale-105 transition-all duration-300 group">
                      <div
                        className={`w-12 h-12 ${bgColors[index]} rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
                      >
                        <contact.icon className="w-6 h-6 text-white-custom" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-navy group-hover:text-navy">{contact.title}</h4>
                        <p className="text-gray-custom group-hover:text-navy">{contact.value}</p>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Contact Form */}
          <div className="bg-taupe p-8 rounded-lg shadow-lg animate-fade-in-up" style={{ animationDelay: "600ms" }}>
            <h3 className="text-2xl font-semibold text-navy mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="animate-fade-in-up" style={{ animationDelay: "800ms" }}>
                <label htmlFor="name" className="block text-sm font-semibold text-navy mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 border-2 border-gold rounded-lg focus:outline-none focus:border-burgundy bg-white-custom text-navy placeholder-gray-custom transition-all duration-300 focus:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: "900ms" }}>
                <label htmlFor="email" className="block text-sm font-semibold text-navy mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 border-2 border-gold rounded-lg focus:outline-none focus:border-burgundy bg-white-custom text-navy placeholder-gray-custom transition-all duration-300 focus:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Enter your email address"
                />
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: "1000ms" }}>
                <label htmlFor="message" className="block text-sm font-semibold text-navy mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  required
                  disabled={isSubmitting}
                  className="w-full px-4 py-3 border-2 border-gold rounded-lg focus:outline-none focus:border-burgundy bg-white-custom text-navy placeholder-gray-custom resize-vertical transition-all duration-300 focus:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Enter your message"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gold hover:bg-burgundy text-navy hover:text-white-custom transition-all duration-300 shadow-lg py-3 text-lg font-semibold hover:scale-105 transform animate-fade-in-up disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                style={{ animationDelay: "1100ms" }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Mail className="w-5 h-5 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
