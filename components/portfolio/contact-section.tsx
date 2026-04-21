"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Award } from "lucide-react"

const certifications = [
  "Introduction to Generative AI - Coursera",
  "Introduction to LLM Models - Coursera",
  "Introduction to Responsible AI - Coursera",
  "Python for Non-Programmers - LinkedIn Learning",
  "SQL Essential Training - LinkedIn Learning",
  "Data Management Essential Training - LinkedIn Learning"
]

const languages = [
  { name: "Marathi", level: "Native" },
  { name: "Hindi", level: "C1" },
  { name: "Kannada", level: "C1" },
  { name: "English", level: "B2" },
  { name: "German", level: "A1" }
]

export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-wider mb-2">GET IN TOUCH</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {"Let's"} <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {"I'm always open to discussing new opportunities and interesting projects"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardContent className="p-8 space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                <a 
                  href="mailto:vinsonawale007@email.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                >
                  <div className="p-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-white group-hover:text-cyan-400 transition-colors">vinsonawale007@email.com</p>
                  </div>
                </a>

                <a 
                  href="tel:+918806750677"
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                >
                  <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="text-white group-hover:text-cyan-400 transition-colors">+91-8806750677</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5">
                  <div className="p-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-white">Pune, Maharashtra, India</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <Button asChild className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0">
                  <a href="https://github.com/itsvinhere" target="_blank" rel="noopener noreferrer">
                    <Github className="w-5 h-5 mr-2" />
                    View GitHub Profile
                  </a>
                </Button>
                <Button asChild className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white border-0">
                  <a href="https://www.linkedin.com/in/vinayak-sonavale-ba6716269" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5 mr-2" />
                    Connect on LinkedIn
                  </a>
                </Button>
                <Button asChild className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white border-0">
                  <a href="https://www.instagram.com/heyy.itsvin?igsh=MW93MmV2aWwwMXFpaQ==" target="_blank" rel="noopener noreferrer">
                    <Instagram className="w-5 h-5 mr-2" />
                    Follow on Instagram
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-full bg-gradient-to-r from-amber-500 to-orange-500">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Certifications</h3>
                </div>
                <div className="space-y-3">
                  {certifications.map((cert) => (
                    <div key={cert} className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                      <div className="w-2 h-2 rounded-full bg-cyan-400" />
                      <p className="text-gray-300 text-sm">{cert}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-white mb-6">Languages</h3>
                <div className="flex flex-wrap gap-3">
                  {languages.map((lang) => (
                    <div 
                      key={lang.name}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-white/10 to-white/5 border border-white/10"
                    >
                      <span className="text-white font-medium">{lang.name}</span>
                      <span className="text-gray-400 text-sm ml-2">({lang.level})</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
