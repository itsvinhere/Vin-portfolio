"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Film, Home, TrendingUp, LineChart } from "lucide-react"

const projects = [
  {
    title: "Movie Recommendation System",
    description: "A movie recommendation system that suggests movies based on user preferences and mood using data analysis techniques. Features a Flask-based web interface displaying movie details, IMDb ratings, trailers, and descriptions.",
    icon: Film,
    technologies: ["Python", "Pandas", "Flask"],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "House Price Prediction",
    description: "Implemented Linear Regression model on housing datasets to predict property prices. Performed data preprocessing, feature engineering, and exploratory data analysis to improve model accuracy.",
    icon: Home,
    technologies: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
    gradient: "from-cyan-500 to-blue-500"
  },
  {
    title: "Sales Data Analysis",
    description: "Analysed large sales datasets to identify trends, patterns, and actionable business insights. Created visualizations to support data-driven decision making.",
    icon: TrendingUp,
    technologies: ["Pandas", "NumPy", "SQL"],
    gradient: "from-green-500 to-emerald-500"
  },
  {
    title: "Stock Prices ARIMA Model",
    description: "Built a time-series forecasting model using ARIMA to predict stock prices. Implemented data preprocessing, stationarity testing, and model optimization for accurate price predictions.",
    icon: LineChart,
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Statsmodels", "Scikit-learn"],
    gradient: "from-amber-500 to-orange-500"
  }
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-wider mb-2">PORTFOLIO</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Data-driven applications showcasing machine learning and backend development skills
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card 
              key={project.title}
              className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-500 group overflow-hidden hover:-translate-y-2"
            >
              <CardHeader className="pb-4">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${project.gradient} mb-4 w-fit group-hover:scale-110 transition-transform duration-300`}>
                  <project.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl text-white group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="secondary"
                      className="bg-white/10 text-gray-300 border-white/10 hover:bg-white/20"
                    >
                      {tech}
                    </Badge>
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
