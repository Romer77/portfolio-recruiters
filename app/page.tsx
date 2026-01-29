import React from "react"
import Link from "next/link"
import { ArrowRight, FileText, Mail, MapPin, User, Linkedin, Github, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectCard } from "@/components/project-card"
import { getFeaturedProjects } from "@/lib/projects"

export default function HomePage() {
  const featuredProjects = getFeaturedProjects()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}
          />
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-primary/10 to-transparent blur-3xl" />
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-accent/5 to-transparent blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Open to remote opportunities
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Automation Engineer{" "}
              <span className="text-primary">&</span>{" "}
              AI Solutions
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Industrial Engineer building intelligent systems that automate processes,
              integrate LLMs, and solve real business problems.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="text-lg px-8">
                <Link href="/projects" className="inline-flex items-center gap-2">
                  View Projects
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                <a
                  href="/cv-nicolas-romero.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <FileText className="w-5 h-5" />
                  Download Resume
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-12 border-y border-border bg-card/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground mb-6">Technologies I work with</p>
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
            {[
              "Python", "TypeScript", "n8n", "FastAPI", "OpenAI",
              "LangChain", "PostgreSQL", "Docker", "React", "Next.js"
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Featured Projects
              </h2>
              <p className="text-muted-foreground">
                Real-world automation and AI solutions
              </p>
            </div>
            <Button asChild variant="ghost" className="text-primary hover:text-primary/80">
              <Link href="/projects" className="inline-flex items-center gap-2">
                View all projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} variant="full" />
            ))}
          </div>
        </div>
      </section>

      {/* What I Do Section */}
      <section className="py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What I Build
            </h2>
            <p className="text-muted-foreground">
              End-to-end solutions from design to deployment
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <WhatIDoCard
              title="Process Automation"
              description="Building workflows with n8n, Make, and custom scripts that eliminate repetitive tasks and reduce human error."
              tags={["n8n", "Make", "APIs", "Webhooks"]}
            />
            <WhatIDoCard
              title="AI Integration"
              description="Implementing LLMs, RAG systems, and AI agents that enhance business operations with intelligent automation."
              tags={["OpenAI", "LangChain", "RAG", "Agents"]}
            />
            <WhatIDoCard
              title="Full-Stack Development"
              description="Creating web applications and APIs that serve as the interface for automation systems."
              tags={["Python", "FastAPI", "React", "PostgreSQL"]}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Photo placeholder */}
              <div className="flex-shrink-0">
                <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden bg-gradient-to-br from-primary/30 to-accent/30 border-2 border-border">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <User className="w-20 h-20 text-muted-foreground" />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="text-center md:text-left space-y-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    Nicolás Romero
                  </h2>
                  <p className="text-primary font-medium">Industrial Engineer</p>
                </div>
                <p className="text-muted-foreground leading-relaxed max-w-xl">
                  I combine engineering principles with modern AI tools to build systems that
                  actually work in production. My focus is on practical solutions that deliver
                  measurable results — not technology for technology's sake.
                </p>
                <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">San Rafael, Mendoza, Argentina (UTC-3)</span>
                </div>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2">
                  {["Process Automation", "AI Integration", "LLMs", "Python", "Remote"].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-center md:justify-start gap-4 pt-4">
                  <a
                    href="https://linkedin.com/in/nicolasromerodit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="https://github.com/Romer77"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="mailto:nicolas.romero.dit@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Let's build something together
            </h2>
            <p className="text-lg text-muted-foreground">
              I'm currently open to remote positions and freelance projects.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button asChild size="lg" className="px-8">
                <a
                  href="mailto:nicolas.romero.dit@gmail.com"
                  className="inline-flex items-center gap-2"
                >
                  <Mail className="w-5 h-5" />
                  Get in touch
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-8 bg-transparent">
                <a
                  href="https://linkedin.com/in/nicolasromerodit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Linkedin className="w-5 h-5" />
                  Connect on LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function WhatIDoCard({
  title,
  description,
  tags
}: {
  title: string
  description: string
  tags: string[]
}) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-4 hover:border-primary/30 transition-colors">
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
