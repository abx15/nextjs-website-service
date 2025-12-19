import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Calendar, Clock, User, ArrowLeft, Share2, Bookmark, ThumbsUp } from "lucide-react"
import { notFound } from "next/navigation"

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Web Development: Trends to Watch in 2024",
      content: `
        <p>The web development landscape is constantly evolving, and 2024 promises to bring exciting new trends and technologies that will shape how we build and interact with web applications. In this comprehensive guide, we'll explore the most significant trends that developers and businesses should watch.</p>

        <h2>1. AI Integration in Web Development</h2>
        <p>Artificial intelligence is no longer just a buzzword—it's becoming an integral part of modern web development. From chatbots and personalized recommendations to automated testing and code generation, AI is transforming how we build and maintain web applications.</p>
        
        <p>Key areas where AI is making an impact include:</p>
        <ul>
          <li>Intelligent code completion and generation</li>
          <li>Automated accessibility testing</li>
          <li>Personalized user experiences</li>
          <li>Smart content management systems</li>
        </ul>

        <h2>2. Progressive Web Apps (PWAs)</h2>
        <p>PWAs continue to gain traction as they bridge the gap between web and native mobile applications. With improved offline capabilities, push notifications, and app-like experiences, PWAs offer the best of both worlds.</p>

        <h2>3. WebAssembly (Wasm)</h2>
        <p>WebAssembly is enabling near-native performance for web applications, opening up new possibilities for complex applications like video editing, 3D modeling, and gaming directly in the browser.</p>

        <h2>4. Serverless Architecture</h2>
        <p>Serverless computing continues to revolutionize how we deploy and scale web applications. By eliminating server management overhead, developers can focus on writing code while platforms like Vercel, Netlify, and AWS Lambda handle the infrastructure.</p>

        <h2>Conclusion</h2>
        <p>The future of web development is exciting and full of opportunities. By staying informed about these trends and continuously learning, developers and businesses can stay ahead of the curve and build better digital experiences.</p>
      `,
      author: "Sarah Johnson",
      authorRole: "Senior Developer",
      authorImage: "/professional-woman-ceo.png",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "Technology Trends",
      image: "/future-web-development-trends.jpg",
      tags: ["Web Development", "AI", "Future Tech", "PWA", "WebAssembly"],
    },
  ]

  const post = blogPosts.find((p) => p.id === Number.parseInt(params.id))

  if (!post) {
    notFound()
  }

  const relatedPosts = [
    {
      id: 2,
      title: "Building Scalable Mobile Apps with React Native",
      image: "/react-native-mobile-app-development.jpg",
      category: "Mobile Apps",
    },
    {
      id: 3,
      title: "UI/UX Design Principles That Drive Conversions",
      image: "/ui-ux-design-principles.jpg",
      category: "UI/UX Design",
    },
    {
      id: 5,
      title: "Mastering Next.js: Server-Side Rendering Explained",
      image: "/nextjs-server-side-rendering-tutorial.jpg",
      category: "Tutorials",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />

      <article className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <div className="max-w-4xl mx-auto mb-8">
            <Button variant="ghost" asChild>
              <Link href="/blog">
                <ArrowLeft className="mr-2" size={16} />
                Back to Blog
              </Link>
            </Button>
          </div>

          {/* Article Header */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="mb-6">
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>{post.author}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span>{post.readTime}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Share2 size={16} className="mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Bookmark size={16} className="mr-2" />
                Save
              </Button>
              <Button variant="outline" size="sm">
                <ThumbsUp size={16} className="mr-2" />
                Like
              </Button>
            </div>
          </div>

          {/* Featured Image */}
          <div className="max-w-5xl mx-auto mb-12">
            <div className="relative h-96 rounded-2xl overflow-hidden">
              <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Article Content */}
          <div className="max-w-3xl mx-auto">
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
              style={{
                lineHeight: 1.75,
              }}
            />

            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="font-semibold mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-muted rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Author Bio */}
            <Card className="glass border-2 mt-12">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <img
                    src={post.authorImage || "/placeholder.svg"}
                    alt={post.author}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{post.author}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{post.authorRole}</p>
                    <p className="text-sm text-muted-foreground">
                      Expert in web development with over 10 years of experience building scalable applications.
                      Passionate about sharing knowledge and helping developers grow their skills.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Card
                  key={relatedPost.id}
                  className="glass border-2 hover:border-primary transition-all hover:shadow-lg group overflow-hidden"
                >
                  <Link href={`/blog/${relatedPost.id}`}>
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={relatedPost.image || "/placeholder.svg"}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-primary/90 text-primary-foreground rounded-full text-xs font-medium">
                          {relatedPost.category}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-semibold group-hover:text-primary transition-colors">{relatedPost.title}</h3>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
