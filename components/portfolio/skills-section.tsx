"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, Brain, BarChart3, GitBranch, Server } from "lucide-react"

const skillCategories = [
  {
    title: "Programming",
    icon: Code,
    skills: ["Python"],
    color: "from-cyan-500 to-blue-500"
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Flask", "REST APIs"],
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Machine Learning",
    icon: Brain,
    skills: ["Linear Regression", "Logistic Regression", "Classification"],
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Data Analysis",
    icon: BarChart3,
    skills: ["EDA", "Data Cleaning", "Feature Engineering"],
    color: "from-orange-500 to-amber-500"
  },
  {
    title: "Libraries",
    icon: Code,
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn"],
    color: "from-pink-500 to-rose-500"
  },
  {
    title: "Database & Tools",
    icon: Database,
    skills: ["MySQL", "SQL", "Git", "Jupyter Notebook"],
    color: "from-blue-500 to-indigo-500"
  }
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-wider mb-2">EXPERTISE</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building intelligent data-driven applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card 
              key={category.title}
              className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 group overflow-hidden"
            >
              <CardContent className="p-6">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${category.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 rounded-full text-sm bg-white/10 text-gray-300 border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
