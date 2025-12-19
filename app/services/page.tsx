import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Code,
  Smartphone,
  Palette,
  Headphones,
  ShoppingCart,
  Search,
  Cloud,
  Shield,
  ArrowRight,
  CheckCircle,
} from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description:
        "Custom web applications built with cutting-edge technologies for optimal performance and scalability.",
      features: [
        "Responsive Design",
        "Progressive Web Apps",
        "E-commerce Solutions",
        "CMS Integration",
        "API Development",
        "Performance Optimization",
      ],
      technologies: ["React", "Next.js", "Node.js", "MongoDB", "PostgreSQL"],
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications that deliver seamless user experiences across all devices.",
      features: [
        "iOS Development",
        "Android Development",
        "Cross-platform Apps",
        "App Store Optimization",
        "Push Notifications",
        "Offline Functionality",
      ],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description:
        "Beautiful, intuitive interfaces designed with user-centered principles and modern design aesthetics.",
      features: [
        "User Research",
        "Wireframing & Prototyping",
        "Visual Design",
        "Interaction Design",
        "Usability Testing",
        "Design Systems",
      ],
      technologies: ["Figma", "Adobe XD", "Sketch", "InVision", "Principle"],
    },
    {
      icon: Headphones,
      title: "IT Consulting",
      description:
        "Strategic technology consulting to optimize your infrastructure and accelerate digital transformation.",
      features: [
        "Technology Strategy",
        "Digital Transformation",
        "System Architecture",
        "Process Optimization",
        "Technical Audits",
        "Training & Support",
      ],
      technologies: ["AWS", "Azure", "Google Cloud", "DevOps", "Agile"],
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Solutions",
      description: "Comprehensive e-commerce platforms that drive sales and provide exceptional shopping experiences.",
      features: [
        "Custom Online Stores",
        "Payment Gateway Integration",
        "Inventory Management",
        "Order Processing",
        "Customer Analytics",
        "Marketing Integration",
      ],
      technologies: ["Shopify", "WooCommerce", "Magento", "Stripe", "PayPal"],
    },
    {
      icon: Search,
      title: "SEO & Digital Marketing",
      description: "Data-driven digital marketing strategies that increase visibility and drive qualified traffic.",
      features: [
        "Search Engine Optimization",
        "Content Marketing",
        "Social Media Marketing",
        "Email Campaigns",
        "Analytics & Reporting",
        "Conversion Optimization",
      ],
      technologies: ["Google Analytics", "SEMrush", "Ahrefs", "Mailchimp", "HubSpot"],
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services for modern, flexible business operations.",
      features: [
        "Cloud Migration",
        "Infrastructure Setup",
        "Serverless Architecture",
        "Auto-scaling",
        "Backup & Recovery",
        "Cost Optimization",
      ],
      technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"],
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Comprehensive security solutions to protect your digital assets and maintain compliance.",
      features: [
        "Security Audits",
        "Penetration Testing",
        "Data Encryption",
        "Access Control",
        "Compliance Management",
        "Incident Response",
      ],
      technologies: ["SSL/TLS", "OAuth", "JWT", "Firewall", "VPN"],
    },
  ]

  const process = [
    {
      step: "01",
      title: "Discovery",
      description: "We analyze your requirements, goals, and challenges to create a tailored strategy.",
    },
    {
      step: "02",
      title: "Planning",
      description: "Detailed project planning with timelines, milestones, and resource allocation.",
    },
    {
      step: "03",
      title: "Design",
      description: "Creating intuitive designs and prototypes for your approval before development.",
    },
    {
      step: "04",
      title: "Development",
      description: "Building your solution using best practices and cutting-edge technologies.",
    },
    {
      step: "05",
      title: "Testing",
      description: "Rigorous quality assurance to ensure flawless functionality and performance.",
    },
    {
      step: "06",
      title: "Launch & Support",
      description: "Smooth deployment with ongoing maintenance and technical support.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-background via-primary/10 to-background">
        <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              Comprehensive technology solutions designed to transform your business and drive sustainable growth
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="glass border-2 hover:border-primary transition-all duration-300 hover:shadow-lg group"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="text-primary" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide">Key Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="text-primary shrink-0 mt-0.5" size={16} />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-primary/10 rounded-full text-xs font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery every time
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-2xl font-bold text-primary">{item.step}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how our services can help you achieve your business goals. Contact us for a free
              consultation.
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/contact">
                Request a Quote <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
