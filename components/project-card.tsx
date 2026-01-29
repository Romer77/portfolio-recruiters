import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VideoPlayer } from "@/components/video-player"
import { MetricBadge } from "@/components/metric-badge"
import type { Project } from "@/lib/projects"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  project: Project
  variant?: "compact" | "full"
  className?: string
}

export function ProjectCard({ project, variant = "compact", className }: ProjectCardProps) {
  const isCompact = variant === "compact"

  return (
    <div
      className={cn(
        "group bg-card/50 border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5",
        className
      )}
    >
      {/* Video Preview */}
      <div className="p-4 pb-0">
        <VideoPlayer
          videoUrl={project.videoUrl}
          title={project.title}
        />
      </div>

      {/* Content */}
      <div className="p-4 md:p-6 space-y-4">
        {/* Category Badge */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-block bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed">
          {project.shortDescription}
        </p>

        {/* Main Metric */}
        <MetricBadge
          value={project.metrics[0].value}
          label={project.metrics[0].label}
          variant="large"
        />

        {/* Stack Tags (always show for recruiters) */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.stack.slice(0, isCompact ? 4 : undefined).map((tech) => (
            <span
              key={tech}
              className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded font-mono"
            >
              {tech}
            </span>
          ))}
          {isCompact && project.stack.length > 4 && (
            <span className="text-xs text-muted-foreground px-2 py-1">
              +{project.stack.length - 4} more
            </span>
          )}
        </div>

        {/* CTA */}
        <Button asChild variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent">
          <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-medium">
            View case study
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
