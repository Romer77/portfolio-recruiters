import type { Metadata } from "next"
import { ProjectCard } from "@/components/project-card"
import { projects } from "@/lib/projects"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Projects | Nicolás Romero",
  description: "Automation and AI projects: process automation, LLM integration, Computer Vision, and intelligent systems.",
}

const categories = ["All", "Automation", "NLP", "Computer Vision"]

export default function ProjectsPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Projects
            </h1>
            <p className="text-lg text-muted-foreground">
              Real-world automation and AI solutions I've built
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((category, index) => (
              <button
                key={category}
                type="button"
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  index === 0
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} variant="full" />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Interested in working together?
            </h2>
            <p className="text-lg text-muted-foreground">
              I'm open to remote positions and freelance projects
            </p>
            <div className="pt-4">
              <Button asChild size="lg" className="px-8">
                <a
                  href="mailto:nicolas.romero.dit@gmail.com"
                  className="inline-flex items-center gap-2"
                >
                  <Mail className="w-5 h-5" />
                  Get in touch
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
