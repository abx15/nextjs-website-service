"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { ExternalLink, Filter } from "lucide-react"

export default function PortfolioPage() {
  const categories = ["All", "Web Development", "Mobile Apps", "UI/UX Design", "E-commerce"]
  const [activeCategory, setActiveCategory] = useState("All")

  const projects = [
    {
      title: "FinTech Banking Platform",
      category: "Web Development",
      description: "Modern online banking platform with real-time transactions and advanced security features.",
      image: "/modern-banking-app.png",
      technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
      client: "SecureBank Inc.",
      year: "2024",
    },
    {
      title: "Health & Wellness App",
      category: "Mobile Apps",
      description: "Comprehensive health tracking app with personalized workout plans and nutrition guidance.",
      image: "/health-fitness-app-interface.jpg",
      technologies: ["React Native", "Firebase", "TensorFlow"],
      client: "WellnessLife",
      year: "2024",
    },
    {
      title: "E-Learning Platform",
      category: "Web Development",
      description: "Interactive online learning platform with video courses and progress tracking.",
      image: "/online-learning-platform.png",
      technologies: ["Next.js", "MongoDB", "Stripe", "AWS S3"],
      client: "EduTech Solutions",
      year: "2023",
    },
    {
      title: "Luxury Fashion Store",
      category: "E-commerce",
      description: "Premium e-commerce platform with AR try-on features and personalized recommendations.",
      image: "/luxury-fashion-ecommerce.png",
      technologies: ["React", "Shopify", "Three.js", "AI/ML"],
      client: "Élégance Boutique",
      year: "2023",
    },
    {
      title: "Food Delivery Dashboard",
      category: "UI/UX Design",
      description: "Modern dashboard design for restaurant management and order tracking system.",
      image: "/food-delivery-dashboard-interface.jpg",
      technologies: ["Figma", "React", "Chart.js"],
      client: "QuickBite Delivery",
      year: "2024",
    },
    {
      title: "Real Estate Marketplace",
      category: "Web Development",
      description: "Property listing platform with virtual tours and advanced search filters.",
      image: "/real-estate-website.png",
      technologies: ["Next.js", "PostgreSQL", "Mapbox", "Cloudinary"],
      client: "PrimeProperties",
      year: "2023",
    },
    {
      title: "Travel Booking App",
      category: "Mobile Apps",
      description: "All-in-one travel app for booking flights, hotels, and activities with offline access.",
      image: "/travel-booking-app.png",
      technologies: ["Flutter", "Node.js", "MongoDB", "Google Maps"],
      client: "Wanderlust Travel",
      year: "2024",
    },
    {
      title: "SaaS Analytics Dashboard",
      category: "UI/UX Design",
      description: "Data visualization dashboard with real-time analytics and customizable widgets.",
      image: "/saas-analytics-dashboard-interface.jpg",
      technologies: ["Figma", "D3.js", "React"],
      client: "DataInsights Pro",
      year: "2023",
    },
  ]

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-background via-primary/10 to-background">
        <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Our <span className="text-primary">Portfolio</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              Explore our successful projects and see how we've helped businesses transform their digital presence
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <Filter className="text-muted-foreground" size={20} />
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className={activeCategory === category ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {filteredProjects.map((project, index) => (
              <Card
                key={index}
                className="glass border-2 hover:border-primary transition-all duration-300 hover:shadow-lg group overflow-hidden"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-primary/90 text-primary-foreground rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                    <ExternalLink
                      className="text-muted-foreground group-hover:text-primary transition-colors shrink-0"
                      size={20}
                    />
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="font-medium">{project.client}</span>
                    <span>•</span>
                    <span>{project.year}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="px-2 py-1 bg-muted rounded text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
