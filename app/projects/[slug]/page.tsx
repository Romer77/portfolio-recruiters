import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VideoPlayer } from "@/components/video-player"
import { MetricBadge } from "@/components/metric-badge"
import { getProjectBySlug, projects } from "@/lib/projects"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return {
      title: "Project Not Found",
    }
  }

  return {
    title: `${project.title} | Nicolás Romero`,
    description: project.shortDescription,
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const currentIndex = projects.findIndex(p => p.slug === slug)
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-12 md:py-16 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Back Link */}
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              All Projects
            </Link>

            {/* Category */}
            <span className="inline-block bg-primary/10 text-primary text-sm font-medium px-4 py-1 rounded-full mb-4">
              {project.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {project.title}
            </h1>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              {project.fullDescription}
            </p>

            {/* Stack */}
            <div className="flex flex-wrap gap-2 mt-6">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-sm bg-secondary text-secondary-foreground px-3 py-1 rounded font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <VideoPlayer
              videoUrl={project.videoUrl}
              title={project.title}
              showControls
            />
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-12 md:py-16 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8">Key Results</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.metrics.map((metric, index) => (
                <MetricBadge
                  key={index}
                  value={metric.value}
                  label={metric.label}
                  variant="large"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Problem */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">The Problem</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.problem}
                </p>
                <ul className="space-y-2">
                  {project.problemConsequences.map((consequence, index) => (
                    <li key={index} className="flex items-start gap-3 text-muted-foreground">
                      <span className="text-destructive mt-1">•</span>
                      {consequence}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solution */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">The Solution</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.solution}
                </p>
                <ul className="space-y-2">
                  {project.solutionFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-muted-foreground">
                      <span className="text-primary mt-1">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 md:py-16 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              {prevProject ? (
                <Button asChild variant="outline" className="bg-transparent">
                  <Link href={`/projects/${prevProject.slug}`} className="inline-flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    {prevProject.title}
                  </Link>
                </Button>
              ) : (
                <div />
              )}
              {nextProject && (
                <Button asChild variant="outline" className="bg-transparent">
                  <Link href={`/projects/${nextProject.slug}`} className="inline-flex items-center gap-2">
                    {nextProject.title}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
