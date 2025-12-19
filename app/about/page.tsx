import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Target, Eye, Award, Users, TrendingUp, Shield, Headphones, Zap, Globe, Heart, ArrowRight } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for perfection in every project, delivering solutions that exceed expectations.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "Honesty and transparency form the foundation of all our client relationships.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We embrace cutting-edge technologies to create forward-thinking solutions.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to understand and achieve their unique goals.",
    },
  ]

  const whyChooseUs = [
    {
      icon: TrendingUp,
      title: "Proven Track Record",
      description:
        "With over 500 successfully completed projects, we have demonstrated our ability to deliver exceptional results across diverse industries.",
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description:
        "Our rigorous testing and quality control processes ensure that every solution we deliver is robust, secure, and performs flawlessly.",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description:
        "Our dedicated support team is available round-the-clock to address your concerns and keep your systems running smoothly.",
    },
    {
      icon: Award,
      title: "Industry Expertise",
      description:
        "Our team comprises certified professionals with deep expertise in the latest technologies and industry best practices.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description:
        "We serve clients worldwide, bringing international standards and local insights to every project we undertake.",
    },
    {
      icon: Users,
      title: "Client-Centric Approach",
      description:
        "Your success is our priority. We tailor our solutions to meet your specific needs and business objectives.",
    },
  ]

  const team = [
    {
      name: "Sarah Johnson",
      role: "Chief Executive Officer",
      image: "/professional-woman-ceo.png",
    },
    {
      name: "Michael Chen",
      role: "Chief Technology Officer",
      image: "/professional-man-cto.png",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Design",
      image: "/professional-woman-designer.png",
    },
    {
      name: "David Kumar",
      role: "Head of Development",
      image: "/professional-man-developer.png",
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
              About <span className="text-primary">Zenvexia Solutions</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              Pioneering digital transformation through innovative technology solutions and exceptional service delivery
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4">
                  Founded in 2010, Zenvexia Solutions began with a simple mission: to help businesses harness the power
                  of technology to achieve their goals. What started as a small team of passionate developers has grown
                  into a full-service technology consultancy serving clients worldwide.
                </p>
                <p className="text-muted-foreground mb-4">
                  Over the years, we've evolved alongside the rapidly changing technology landscape, continuously
                  updating our skills and expanding our service offerings. Today, we're proud to be trusted partners to
                  over 200 businesses across various industries.
                </p>
                <p className="text-muted-foreground">
                  Our success is built on a foundation of technical excellence, creative innovation, and an unwavering
                  commitment to client satisfaction.
                </p>
              </div>
              <div className="relative h-96 rounded-2xl overflow-hidden">
                <img src="/modern-office-collaboration.png" alt="Zenvexia team" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="glass border-2">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Target className="text-primary" size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To empower businesses with innovative technology solutions that drive growth, enhance efficiency, and
                  create lasting value. We are committed to delivering excellence in every project while fostering
                  long-term partnerships built on trust and mutual success.
                </p>
              </CardContent>
            </Card>

            <Card className="glass border-2">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Eye className="text-primary" size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the world's most trusted technology partner, recognized for our innovation, expertise, and
                  unwavering commitment to client success. We envision a future where technology seamlessly integrates
                  with business strategy to unlock unlimited potential.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="glass border-2 hover:border-primary transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <value.icon className="text-primary" size={28} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover what sets Zenvexia Solutions apart from the competition
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="flex flex-col">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <item.icon className="text-primary" size={24} />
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

      {/* Leadership Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Leadership</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The visionary minds driving Zenvexia Solutions forward
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="glass border-2 hover:border-primary transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                  <p className="text-muted-foreground text-sm">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="glass rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Work Together?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join the hundreds of businesses that trust Zenvexia Solutions for their technology needs.
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/contact">
                Get in Touch <ArrowRight className="ml-2" size={18} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
