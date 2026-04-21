"use client"

import Image from "next/image"
import { Github, Mail, MapPin, Linkedin, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center md:text-left">
          <div className="space-y-2">
            <p className="text-cyan-400 font-mono text-sm tracking-wider">{"Hello, I'm"}</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white text-balance">
              Vinayak
              <span className="block bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Sonavale
              </span>
            </h1>
            <p className="text-xl text-gray-300 font-medium">
              MCA Student • ML Enthusiast • Backend Developer
            </p>
          </div>
          
          <p className="text-gray-400 max-w-lg leading-relaxed">
            Passionate about building intelligent data-driven applications and scalable backend systems. 
            Experienced in Python, Machine Learning, and Flask development.
          </p>

          <div className="flex flex-wrap gap-3 justify-center md:justify-start text-sm text-gray-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-cyan-400" />
              Pune, Maharashtra
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-cyan-400" />
              vinsonawale007@email.com
            </span>
          </div>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <Button asChild className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0">
              <a href="#contact">Get In Touch</a>
            </Button>
            <Button asChild className="bg-gray-800 border border-gray-600 text-white hover:bg-gray-700">
              <a href="https://github.com/itsvinhere" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2 text-white" />
                GitHub
              </a>
            </Button>
            <Button asChild className="bg-gray-800 border border-gray-600 text-white hover:bg-gray-700">
              <a href="https://www.linkedin.com/in/vinayak-sonavale-ba6716269" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4 mr-2 text-cyan-400" />
                LinkedIn
              </a>
            </Button>
            <Button asChild className="bg-gray-800 border border-gray-600 text-white hover:bg-gray-700">
              <a href="https://www.instagram.com/heyy.itsvin?igsh=MW93MmV2aWwwMXFpaQ==" target="_blank" rel="noopener noreferrer">
                <Instagram className="w-4 h-4 mr-2 text-pink-400" />
                Instagram
              </a>
            </Button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur-3xl opacity-30 animate-pulse" />
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
              <Image
                src="/images/profile.jpg"
                alt="Vinayak Sonavale"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full p-4 shadow-lg">
              <div className="text-center text-white">
                <p className="text-2xl font-bold">4+</p>
                <p className="text-xs">Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
