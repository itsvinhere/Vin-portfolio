"use client"

import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Calendar } from "lucide-react"

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Pimpri Chinchwad University",
    location: "Pune, Maharashtra",
    period: "Expected Apr 2027",
    current: true
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Shivaji University",
    location: "Maharashtra",
    period: "Graduated Mar 2025",
    current: false
  }
]

export function EducationSection() {
  return (
    <section id="education" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-wider mb-2">BACKGROUND</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Education</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-purple-500 hidden md:block" />

          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card 
                key={edu.degree}
                className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 md:ml-16 relative"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[4.5rem] top-8 w-4 h-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 hidden md:block ring-4 ring-black/50" />
                
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl ${edu.current ? 'bg-gradient-to-r from-cyan-500 to-purple-600' : 'bg-white/10'}`}>
                        <GraduationCap className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                        <p className="text-cyan-400 font-medium">{edu.institution}</p>
                        <p className="text-gray-400 text-sm">{edu.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm md:text-right">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
