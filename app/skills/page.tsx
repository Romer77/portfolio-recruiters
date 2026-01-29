import type { Metadata } from "next"
import { Mail, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Skills | Nicolás Romero",
  description: "Technical skills and expertise: Python, automation, AI integration, LLMs, and more.",
}

const skillCategories = [
  {
    title: "Languages & Core",
    skills: [
      { name: "Python", level: 90 },
      { name: "TypeScript", level: 80 },
      { name: "JavaScript", level: 80 },
      { name: "SQL", level: 75 },
    ]
  },
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "OpenAI / GPT-4", level: 85 },
      { name: "LangChain", level: 75 },
      { name: "RAG Systems", level: 80 },
      { name: "Prompt Engineering", level: 85 },
      { name: "YOLOv8 / OpenCV", level: 70 },
    ]
  },
  {
    title: "Automation & Integration",
    skills: [
      { name: "n8n", level: 90 },
      { name: "Make (Integromat)", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "Webhooks", level: 85 },
      { name: "WhatsApp Business API", level: 80 },
    ]
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "FastAPI", level: 80 },
      { name: "Node.js", level: 75 },
      { name: "PostgreSQL", level: 80 },
      { name: "Redis", level: 65 },
      { name: "Docker", level: 70 },
    ]
  },
  {
    title: "Frontend & Tools",
    skills: [
      { name: "React", level: 75 },
      { name: "Next.js", level: 75 },
      { name: "TailwindCSS", level: 85 },
      { name: "Git", level: 85 },
    ]
  },
]

const certifications = [
  "Industrial Engineering Degree",
]

export default function SkillsPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Skills & Expertise
            </h1>
            <p className="text-lg text-muted-foreground">
              Technologies and tools I use to build automation and AI solutions
            </p>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skillCategories.map((category) => (
                <div
                  key={category.title}
                  className="bg-card border border-border rounded-2xl p-6 space-y-6"
                >
                  <h2 className="text-xl font-bold text-foreground">{category.title}</h2>
                  <div className="space-y-4">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-foreground font-medium">{skill.name}</span>
                          <span className="text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all duration-500"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">
              How I Approach Problems
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ApproachCard
                number="01"
                title="Understand First"
                description="I start by deeply understanding the business problem before jumping to solutions. The best automation is the one that solves the right problem."
              />
              <ApproachCard
                number="02"
                title="Build Incrementally"
                description="I prefer shipping working solutions quickly and iterating. A good solution today beats a perfect solution that never ships."
              />
              <ApproachCard
                number="03"
                title="Measure Everything"
                description="Every solution needs metrics. If we can't measure the improvement, we can't prove the value or optimize further."
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Let's discuss your project
            </h2>
            <p className="text-lg text-muted-foreground">
              Looking for an automation engineer or AI specialist? Let's talk.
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

function ApproachCard({
  number,
  title,
  description
}: {
  number: string
  title: string
  description: string
}) {
  return (
    <div className="text-center space-y-4">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-bold text-lg">
        {number}
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  )
}
