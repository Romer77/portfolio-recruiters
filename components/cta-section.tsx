import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface CTASectionProps {
  title?: string
  subtitle?: string
  variant?: "default" | "minimal"
  className?: string
}

export function CTASection({
  title = "¿Listo para dejar de perder ventas?",
  subtitle,
  variant = "default",
  className
}: CTASectionProps) {
  if (variant === "minimal") {
    return (
      <div className={cn("text-center py-8", className)}>
        <p className="text-muted-foreground mb-4">{title}</p>
        <Button
          asChild
          className="bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground"
        >
          <a
            href="https://wa.me/5492604547196?text=Hola%20Nicol%C3%A1s,%20me%20interesa%20una%20demo%20gratuita"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5" />
            Hablemos por WhatsApp
          </a>
        </Button>
      </div>
    )
  }

  return (
    <section className={cn("py-16 md:py-24", className)}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-muted-foreground">
              {subtitle}
            </p>
          )}
          <div className="pt-4">
            <Button
              asChild
              size="lg"
              className="bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground text-lg px-8 py-6"
            >
              <a
                href="https://wa.me/5492604547196?text=Hola%20Nicol%C3%A1s,%20me%20interesa%20una%20demo%20gratuita"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Hablemos por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
