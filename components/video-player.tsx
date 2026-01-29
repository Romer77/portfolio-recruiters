"use client"

import { Play } from "lucide-react"
import { cn } from "@/lib/utils"

interface VideoPlayerProps {
  videoUrl?: string
  title: string
  className?: string
  showControls?: boolean
}

export function VideoPlayer({ title, className, showControls = false }: VideoPlayerProps) {
  // Placeholder video component - will be replaced with real video when available
  return (
    <div
      className={cn(
        "relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-secondary to-muted group cursor-pointer",
        className
      )}
    >
      {/* Gradient overlay with subtle animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                           linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <Play className="w-6 h-6 md:w-8 md:h-8 text-primary-foreground ml-1" />
        </div>
      </div>

      {/* Title overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/80 to-transparent">
        <p className="text-sm text-foreground font-medium truncate">{title}</p>
        {showControls && (
          <p className="text-xs text-muted-foreground mt-1">Click para ver demo completa</p>
        )}
      </div>
    </div>
  )
}
