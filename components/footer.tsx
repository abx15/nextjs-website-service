import Link from "next/link"
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-6 py-20">
        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* COMPANY INFO */}
          <div>
            <h3 className="text-2xl font-bold mb-5 tracking-wide">
              Zenvexia <span className="text-primary">Solutions</span>
            </h3>

            <p className="text-background/80 text-base leading-relaxed mb-6">
              Zenvexia Solutions is a leading technology and digital services
              company delivering scalable, secure, and innovative solutions to
              businesses worldwide.
            </p>

            <div className="flex gap-5">
              <Link className="hover:text-primary transition-colors" href="#">
                <Facebook size={22} />
              </Link>
              <Link className="hover:text-primary transition-colors" href="#">
                <Twitter size={22} />
              </Link>
              <Link className="hover:text-primary transition-colors" href="#">
                <Linkedin size={22} />
              </Link>
              <Link className="hover:text-primary transition-colors" href="#">
                <Instagram size={22} />
              </Link>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "About", "Services", "Portfolio", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase()}`}
                      className="text-base text-background/80 hover:text-primary transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-4">
              {[
                "Web Development",
                "App Development",
                "UI/UX Design",
                "IT Consulting",
                "Digital Marketing",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/services"
                    className="text-base text-background/80 hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-5 text-base text-background/80">
              <li className="flex gap-3">
                <MapPin size={22} className="text-primary shrink-0 mt-1" />
                <span>
                  123 Tech Street, Silicon Valley, CA 94025
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={22} className="text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>

              <li className="flex items-center gap-3">
                <Mail size={22} className="text-primary shrink-0" />
                <span>info@zenvexia.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-background/20 mt-16 pt-8 text-center">
          <p className="text-background/70 text-base">
            © {currentYear} Zenvexia Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
