import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import {
  ArrowRight,
  Code,
  Smartphone,
  Palette,
  Headphones,
  TrendingUp,
  Shield,
} from "lucide-react"

export default function HomePage() {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description:
        "High-performance, scalable web applications using modern frameworks and clean architecture.",
    },
    {
      icon: Smartphone,
      title: "App Development",
      description:
        "Native & cross-platform mobile apps designed to engage users and grow your business.",
    },
    {
      icon: Palette,
      title: "UI / UX Design",
      description:
        "Human-centered, visually striking designs focused on usability and conversion.",
    },
    {
      icon: Headphones,
      title: "IT Consulting",
      description:
        "Expert technology consulting to streamline systems and accelerate digital growth.",
    },
  ]

  const stats = [
    { number: "500+", label: "Projects Delivered" },
    { number: "200+", label: "Satisfied Clients" },
    { number: "50+", label: "Expert Team Members" },
    { number: "15+", label: "Years of Experience" },
  ]

  const whyChooseUs = [
    {
      icon: TrendingUp,
      title: "Result-Driven Approach",
      description:
        "We focus on measurable outcomes that create real business impact.",
    },
    {
      icon: Shield,
      title: "Enterprise-Grade Quality",
      description:
        "Strict quality assurance and security standards across all projects.",
    },
    {
      icon: Headphones,
      title: "Dedicated Support",
      description:
        "Reliable, responsive support to ensure smooth long-term operations.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="relative min-h-[95vh] flex items-center overflow-hidden bg-gradient-to-br from-background via-primary/10 to-background">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(0,0,0,0.04),transparent_60%)]" />

        <div className="container mx-auto px-6 pt-28">
          <div className="max-w-6xl mx-auto text-center">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-8 px-6 py-3 rounded-full bg-primary/10 text-primary text-base font-semibold">
              🚀 Trusted Digital Technology Partner
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl lg:text-[82px] font-extrabold leading-tight mb-8">
              We Build <span className="text-primary">Scalable Digital</span>
              <br className="hidden md:block" />
              Products for Modern Businesses
            </h1>

            {/* Sub Heading */}
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-12 leading-relaxed">
              Zenvexia Solutions helps startups and enterprises design, develop, and
              scale high-performance web and mobile applications with world-class
              UI/UX, secure architecture, and modern technology stacks.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                size="lg"
                className="px-12 py-7 text-lg font-semibold"
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Start Your Project <ArrowRight size={20} />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="px-12 py-7 text-lg font-semibold"
              >
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 flex flex-wrap justify-center gap-10 text-muted-foreground text-lg">
              <span>✔ 500+ Projects Delivered</span>
              <span>✔ 200+ Happy Clients</span>
              <span>✔ 15+ Years Industry Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-5xl font-extrabold text-primary mb-3">
                  {stat.number}
                </div>
                <div className="text-lg text-background/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-28">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Core Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              End-to-end digital services crafted to deliver performance,
              scalability, and long-term value.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {services.map((service, index) => (
              <Card
                key={index}
                className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl"
              >
                <CardContent className="p-10">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <service.icon size={30} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-28 bg-muted/40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose Zenvexia</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A technology partner focused on excellence, reliability, and growth.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-16 max-w-6xl mx-auto text-center">
            {whyChooseUs.map((item, index) => (
              <div key={index}>
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon size={34} className="text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p className="text-lg text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-28">
        <div className="container mx-auto px-6">
          <div className="rounded-3xl bg-primary text-primary-foreground px-10 py-20 text-center max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let’s Build Something Exceptional
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto mb-10">
              Partner with Zenvexia Solutions to create digital products that
              define your brand and drive growth.
            </p>

            <Button
              size="lg"
              variant="secondary"
              className="px-12 py-7 text-lg font-semibold"
            >
              <Link href="/contact" className="flex items-center gap-2">
                Contact Our Team <ArrowRight size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
