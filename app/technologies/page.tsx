import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

export default function TechnologiesPage() {
  const technologies = [
    {
      category: "Frontend Development",
      icon: "💻",
      techs: [
        { name: "React", description: "Modern UI library for building interactive interfaces" },
        { name: "Next.js", description: "React framework with server-side rendering capabilities" },
        { name: "TypeScript", description: "Typed superset of JavaScript for robust applications" },
        { name: "Tailwind CSS", description: "Utility-first CSS framework for rapid UI development" },
        { name: "Vue.js", description: "Progressive JavaScript framework for building UIs" },
        { name: "Angular", description: "Platform for building web applications" },
      ],
    },
    {
      category: "Backend Development",
      icon: "⚙️",
      techs: [
        { name: "Node.js", description: "JavaScript runtime for building server-side applications" },
        { name: "Express.js", description: "Minimal and flexible Node.js web application framework" },
        { name: "Python", description: "Versatile language for web development and data processing" },
        { name: "Django", description: "High-level Python web framework" },
        { name: "PHP", description: "Server-side scripting language for web development" },
        { name: "Ruby on Rails", description: "Web application framework for Ruby" },
      ],
    },
    {
      category: "Mobile Development",
      icon: "📱",
      techs: [
        { name: "React Native", description: "Cross-platform mobile app development with React" },
        { name: "Flutter", description: "Google's UI toolkit for beautiful mobile apps" },
        { name: "Swift", description: "Modern programming language for iOS development" },
        { name: "Kotlin", description: "Modern programming language for Android development" },
        { name: "Xamarin", description: "Microsoft framework for cross-platform apps" },
        { name: "Ionic", description: "Hybrid mobile app development framework" },
      ],
    },
    {
      category: "Databases",
      icon: "🗄️",
      techs: [
        { name: "MongoDB", description: "NoSQL database for flexible data storage" },
        { name: "PostgreSQL", description: "Advanced open-source relational database" },
        { name: "MySQL", description: "Popular open-source relational database" },
        { name: "Redis", description: "In-memory data structure store for caching" },
        { name: "Firebase", description: "Google's mobile and web development platform" },
        { name: "Supabase", description: "Open-source Firebase alternative" },
      ],
    },
    {
      category: "Cloud & DevOps",
      icon: "☁️",
      techs: [
        { name: "AWS", description: "Amazon's comprehensive cloud computing platform" },
        { name: "Azure", description: "Microsoft's cloud computing service" },
        { name: "Google Cloud", description: "Google's suite of cloud computing services" },
        { name: "Docker", description: "Platform for developing and running containerized apps" },
        { name: "Kubernetes", description: "Container orchestration platform" },
        { name: "CI/CD", description: "Automated deployment and integration pipelines" },
      ],
    },
    {
      category: "Design Tools",
      icon: "🎨",
      techs: [
        { name: "Figma", description: "Collaborative interface design tool" },
        { name: "Adobe XD", description: "Vector-based tool for designing digital experiences" },
        { name: "Sketch", description: "Digital design toolkit for macOS" },
        { name: "InVision", description: "Digital product design and prototyping platform" },
        { name: "Photoshop", description: "Industry-standard image editing software" },
        { name: "Illustrator", description: "Vector graphics editor and design tool" },
      ],
    },
  ]

  const certifications = [
    "AWS Certified Solutions Architect",
    "Google Cloud Professional",
    "Microsoft Azure Developer",
    "MongoDB Certified Developer",
    "React Developer Certification",
    "Certified Scrum Master",
    "PMP - Project Management Professional",
    "CISSP - Certified Information Systems Security",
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
              Our <span className="text-primary">Technologies</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              We leverage cutting-edge technologies to build robust, scalable, and innovative solutions for our clients
            </p>
          </div>
        </div>
      </section>

      {/* Technologies Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 max-w-6xl mx-auto">
            {technologies.map((category, index) => (
              <div key={index}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-4xl">{category.icon}</span>
                  <h2 className="text-3xl font-bold">{category.category}</h2>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.techs.map((tech, idx) => (
                    <Card
                      key={idx}
                      className="glass border-2 hover:border-primary transition-all duration-300 hover:shadow-lg group"
                    >
                      <CardContent className="p-6">
                        <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                          {tech.name}
                        </h3>
                        <p className="text-muted-foreground text-sm">{tech.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications & Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our team holds industry-recognized certifications ensuring the highest standards of quality and expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="glass rounded-lg p-6 text-center hover:border-primary border-2 transition-all"
              >
                <p className="font-medium">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Philosophy */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Our Technology Philosophy</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="glass border-2">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Modern & Proven</h3>
                  <p className="text-muted-foreground text-sm">
                    We use cutting-edge technologies that have proven their value in production environments, balancing
                    innovation with reliability.
                  </p>
                </CardContent>
              </Card>
              <Card className="glass border-2">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Scalable Solutions</h3>
                  <p className="text-muted-foreground text-sm">
                    Every technology choice is made with scalability in mind, ensuring your solution can grow with your
                    business needs.
                  </p>
                </CardContent>
              </Card>
              <Card className="glass border-2">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Best Practices</h3>
                  <p className="text-muted-foreground text-sm">
                    We follow industry best practices and coding standards to deliver maintainable, secure, and
                    high-quality solutions.
                  </p>
                </CardContent>
              </Card>
              <Card className="glass border-2">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Future-Ready</h3>
                  <p className="text-muted-foreground text-sm">
                    Our technology stack is constantly evolving to incorporate emerging trends and innovations in the
                    tech landscape.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
