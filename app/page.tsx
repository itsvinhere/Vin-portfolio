"use client"

import dynamic from "next/dynamic"
import { Navigation } from "@/components/portfolio/navigation"
import { HeroSection } from "@/components/portfolio/hero-section"
import { SkillsSection } from "@/components/portfolio/skills-section"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { EducationSection } from "@/components/portfolio/education-section"
import { ContactSection } from "@/components/portfolio/contact-section"

const Scene = dynamic(
  () => import("@/components/portfolio/scene").then((mod) => mod.Scene),
  { ssr: false }
)

export default function Portfolio() {
  return (
    <main className="relative min-h-screen bg-black">
      {/* 3D Background */}
      <Scene />
      
      {/* Content Overlay */}
      <div className="relative z-10">
        <Navigation />
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
        
        {/* Footer */}
        <footer className="py-8 text-center border-t border-white/10">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Vinayak Sonavale. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Built with Next.js & Three.js
          </p>
        </footer>
      </div>
    </main>
  )
}
