import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "CEO",
      company: "SecureBank Inc.",
      image: "/professional-woman-ceo.png",
      rating: 5,
      text: "Zenvexia Solutions transformed our online banking platform beyond our expectations. Their team's expertise in security and user experience resulted in a 40% increase in user engagement. The project was delivered on time and within budget.",
      project: "FinTech Banking Platform",
    },
    {
      name: "Michael Rodriguez",
      role: "Founder",
      company: "WellnessLife",
      image: "/professional-man-founder.png",
      rating: 5,
      text: "Working with Zenvexia was an absolute pleasure. They took our vision for a health tracking app and created something truly exceptional. The app has received over 100,000 downloads in the first three months with a 4.8-star rating.",
      project: "Health & Wellness App",
    },
    {
      name: "Emily Chen",
      role: "Director of Technology",
      company: "EduTech Solutions",
      image: "/professional-woman-director.png",
      rating: 5,
      text: "The e-learning platform developed by Zenvexia has revolutionized how we deliver online education. Their innovative approach to interactive learning and seamless video streaming has set a new standard in our industry.",
      project: "E-Learning Platform",
    },
    {
      name: "James Laurent",
      role: "Marketing Director",
      company: "Élégance Boutique",
      image: "/professional-marketing-director.png",
      rating: 5,
      text: "The luxury e-commerce platform created by Zenvexia perfectly captures our brand's essence. The AR try-on feature has been a game-changer, resulting in a 60% reduction in returns and significantly higher customer satisfaction.",
      project: "Luxury Fashion Store",
    },
    {
      name: "Alexandra Santos",
      role: "Operations Manager",
      company: "QuickBite Delivery",
      image: "/operations-manager-woman.png",
      rating: 5,
      text: "The dashboard designed by Zenvexia has streamlined our entire operation. Restaurant partners love the intuitive interface, and our delivery times have improved by 25%. Their attention to detail is remarkable.",
      project: "Food Delivery Dashboard",
    },
    {
      name: "Robert Thompson",
      role: "Co-Founder",
      company: "PrimeProperties",
      image: "/professional-man-cofounder.jpg",
      rating: 5,
      text: "Zenvexia delivered a real estate platform that has become the industry benchmark. The virtual tour feature and advanced search functionality have given us a significant competitive advantage. Outstanding work!",
      project: "Real Estate Marketplace",
    },
    {
      name: "Lisa Anderson",
      role: "CEO",
      company: "Wanderlust Travel",
      image: "/professional-woman-travel-ceo.jpg",
      rating: 5,
      text: "Our travel booking app developed by Zenvexia has exceeded all expectations. The offline functionality and seamless booking process have earned us thousands of 5-star reviews. They're true professionals.",
      project: "Travel Booking App",
    },
    {
      name: "David Kim",
      role: "Product Manager",
      company: "DataInsights Pro",
      image: "/professional-product-manager.png",
      rating: 5,
      text: "The analytics dashboard designed by Zenvexia is both beautiful and functional. Our clients love the intuitive data visualization, and we've seen a 50% increase in user engagement since launch.",
      project: "SaaS Analytics Dashboard",
    },
  ]

  const stats = [
    { number: "98%", label: "Client Satisfaction" },
    { number: "4.9/5", label: "Average Rating" },
    { number: "200+", label: "Happy Clients" },
    { number: "95%", label: "Repeat Business" },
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
              Client <span className="text-primary">Testimonials</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              See what our clients have to say about their experience working with Zenvexia Solutions
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-background/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="glass border-2 hover:border-primary transition-all duration-300 hover:shadow-lg relative"
              >
                <CardContent className="p-8">
                  <Quote className="text-primary/20 absolute top-4 right-4" size={48} />

                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="fill-primary text-primary" size={18} />
                    ))}
                  </div>

                  <p className="text-muted-foreground mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>

                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">Project:</span> {testimonial.project}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials Placeholder */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Video Testimonials</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear directly from our clients about their experience working with us
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[1, 2, 3].map((_, index) => (
              <div key={index} className="glass rounded-xl overflow-hidden aspect-video relative group cursor-pointer">
                <img
                  src={`/professional-video-testimonial-thumbnail-.jpg?height=300&width=500&query=professional video testimonial thumbnail ${index + 1}`}
                  alt={`Video testimonial ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center">
                    <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
