"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useState } from "react"
import { Calendar, Clock, User, Search, ArrowRight } from "lucide-react"

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")

  const categories = [
    "All",
    "Web Development",
    "Mobile Apps",
    "UI/UX Design",
    "Technology Trends",
    "Case Studies",
    "Tutorials",
  ]

  const blogPosts = [
    {
      id: 1,
      title: "The Future of Web Development: Trends to Watch in 2024",
      excerpt:
        "Explore the latest trends shaping the future of web development, from AI integration to progressive web apps and beyond.",
      author: "Sarah Johnson",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "Technology Trends",
      image: "/future-web-development-trends.jpg",
      tags: ["Web Development", "AI", "Future Tech"],
    },
    {
      id: 2,
      title: "Building Scalable Mobile Apps with React Native",
      excerpt:
        "A comprehensive guide to architecting and building scalable mobile applications using React Native and modern best practices.",
      author: "Michael Chen",
      date: "2024-01-10",
      readTime: "12 min read",
      category: "Mobile Apps",
      image: "/react-native-mobile-app-development.jpg",
      tags: ["React Native", "Mobile", "Tutorial"],
    },
    {
      id: 3,
      title: "UI/UX Design Principles That Drive Conversions",
      excerpt:
        "Learn how to apply proven design principles that improve user experience and significantly increase conversion rates.",
      author: "Emily Rodriguez",
      date: "2024-01-08",
      readTime: "10 min read",
      category: "UI/UX Design",
      image: "/ui-ux-design-principles.jpg",
      tags: ["UX", "Design", "Conversion"],
    },
    {
      id: 4,
      title: "Case Study: Transforming SecureBank's Digital Platform",
      excerpt:
        "How we helped SecureBank modernize their banking platform, resulting in 40% increase in user engagement and improved security.",
      author: "David Kumar",
      date: "2024-01-05",
      readTime: "15 min read",
      category: "Case Studies",
      image: "/banking-platform-case-study.jpg",
      tags: ["Case Study", "FinTech", "Web Development"],
    },
    {
      id: 5,
      title: "Mastering Next.js: Server-Side Rendering Explained",
      excerpt:
        "Deep dive into Next.js server-side rendering, exploring when to use it and how to optimize for performance.",
      author: "Sarah Johnson",
      date: "2024-01-03",
      readTime: "14 min read",
      category: "Tutorials",
      image: "/nextjs-server-side-rendering-tutorial.jpg",
      tags: ["Next.js", "Tutorial", "Performance"],
    },
    {
      id: 6,
      title: "The Rise of AI in Web Development",
      excerpt:
        "Artificial intelligence is revolutionizing how we build web applications. Discover the tools and techniques leading this transformation.",
      author: "Michael Chen",
      date: "2023-12-28",
      readTime: "11 min read",
      category: "Technology Trends",
      image: "/ai-web-development-future.jpg",
      tags: ["AI", "Machine Learning", "Innovation"],
    },
    {
      id: 7,
      title: "Designing for Accessibility: A Complete Guide",
      excerpt:
        "Create inclusive web experiences that work for everyone. Learn the essential principles and techniques for accessible design.",
      author: "Emily Rodriguez",
      date: "2023-12-25",
      readTime: "13 min read",
      category: "UI/UX Design",
      image: "/web-accessibility-design-guide.jpg",
      tags: ["Accessibility", "Inclusive Design", "WCAG"],
    },
    {
      id: 8,
      title: "Microservices Architecture: Best Practices",
      excerpt:
        "Learn how to design and implement microservices architecture for scalable, maintainable enterprise applications.",
      author: "David Kumar",
      date: "2023-12-20",
      readTime: "16 min read",
      category: "Web Development",
      image: "/microservices-architecture-best-practices.jpg",
      tags: ["Architecture", "Backend", "Microservices"],
    },
    {
      id: 9,
      title: "From Design to Code: Streamlining the Handoff Process",
      excerpt:
        "Discover strategies to improve collaboration between designers and developers for smoother project execution.",
      author: "Emily Rodriguez",
      date: "2023-12-18",
      readTime: "9 min read",
      category: "UI/UX Design",
      image: "/design-to-code-workflow.jpg",
      tags: ["Workflow", "Collaboration", "Design Systems"],
    },
  ]

  const filteredPosts =
    activeCategory === "All"
      ? blogPosts.filter(
          (post) =>
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()),
        )
      : blogPosts
          .filter((post) => post.category === activeCategory)
          .filter(
            (post) =>
              post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()),
          )

  const featuredPost = blogPosts[0]

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-background via-primary/10 to-background">
        <div className="absolute inset-0 bg-grid-black/[0.02] -z-10" />
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Our <span className="text-primary">Blog</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              Insights, tutorials, and stories from the world of technology and digital innovation
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-full"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                  className={
                    activeCategory === category ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {activeCategory === "All" && !searchQuery && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">Featured Article</h2>
              <Card className="glass border-2 hover:border-primary transition-all overflow-hidden group">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <img
                      src={featuredPost.image || "/placeholder.svg"}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                        {featuredPost.category}
                      </span>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock size={16} />
                        <span>{featuredPost.readTime}</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {featuredPost.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{featuredPost.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User size={16} />
                        <span>{featuredPost.author}</span>
                        <span>•</span>
                        <Calendar size={16} />
                        <span>{new Date(featuredPost.date).toLocaleDateString()}</span>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/blog/${featuredPost.id}`}>
                          Read More <ArrowRight className="ml-2" size={16} />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">{activeCategory === "All" ? "Latest Articles" : activeCategory}</h2>
            {filteredPosts.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post) => (
                  <Card
                    key={post.id}
                    className="glass border-2 hover:border-primary transition-all hover:shadow-lg group overflow-hidden"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-primary/90 text-primary-foreground rounded-full text-xs font-medium">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <Clock size={14} />
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="px-2 py-1 bg-muted rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <User size={14} />
                          <span>{post.author}</span>
                        </div>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/blog/${post.id}`}>
                            Read <ArrowRight className="ml-1" size={14} />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No articles found matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="glass rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get the latest articles, insights, and updates delivered directly to your inbox every week.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input type="email" placeholder="Enter your email" className="flex-1" required />
              <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
