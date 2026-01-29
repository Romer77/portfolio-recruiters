import Link from "next/link"
import { Linkedin, Mail, MapPin, Github } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">NR</span>
              </div>
              <span className="font-semibold text-foreground">Nicolás Romero</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Industrial Engineer specialized in process automation and AI-powered solutions.
            </p>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin className="w-4 h-4" />
              <span>San Rafael, Mendoza, Argentina</span>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Navigation</h3>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Home
              </Link>
              <Link href="/projects" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Projects
              </Link>
              <Link href="/skills" className="text-muted-foreground hover:text-foreground text-sm transition-colors">
                Skills
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Connect</h3>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:nicolas.romero.dit@gmail.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                nicolas.romero.dit@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/nicolasromerodit"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href="https://github.com/Romer77"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            {new Date().getFullYear()} Nicolás Romero. Open to remote opportunities.
          </p>
        </div>
      </div>
    </footer>
  )
}
