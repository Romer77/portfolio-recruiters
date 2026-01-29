/**
 * PROYECTOS TÉCNICOS - Para portfolio de recruiters/industria
 *
 * Este archivo contiene los proyectos con stack técnico completo,
 * orientado a recruiters y empresas industriales.
 */

export interface ProjectMetric {
  value: string
  label: string
}

export interface Project {
  slug: string
  title: string
  category: string
  shortDescription: string
  fullDescription: string
  problem: string
  problemConsequences: string[]
  solution: string
  solutionFeatures: string[]
  metrics: ProjectMetric[]
  stack: string[]
  videoUrl: string
  featured: boolean
}

export const projects: Project[] = [
  // ============================================
  // PROYECTO: SAFETY VISION
  // Categoría: Computer Vision / Industria
  // ============================================
  {
    slug: "safety-vision",
    title: "Safety Vision",
    category: "Industria & Oil & Gas",
    shortDescription: "Sistema de Computer Vision para detección automática de EPP en tiempo real",
    fullDescription: "Sistema de visión por computadora que monitorea en tiempo real el uso de elementos de protección personal (EPP) en plantas industriales y obras, utilizando modelos de deep learning optimizados.",
    problem: "Las empresas de Oil & Gas enfrentan multas millonarias y riesgos de accidentes por incumplimiento de normas de seguridad. La supervisión manual es costosa e inconsistente.",
    problemConsequences: [
      "Accidentes laborales por falta de EPP",
      "Multas y sanciones por incumplimiento normativo",
      "Costos elevados de supervisión manual 24/7",
      "Inconsistencia en la aplicación de normas de seguridad"
    ],
    solution: "Implementamos un sistema de Computer Vision que analiza feeds de cámaras existentes y detecta automáticamente cuando un trabajador no usa casco o chaleco, enviando alertas en tiempo real.",
    solutionFeatures: [
      "Detección en tiempo real de cascos y chalecos con YOLOv8",
      "Alertas instantáneas al supervisor de turno vía API",
      "Registro fotográfico automático de incumplimientos",
      "Dashboard de cumplimiento por zona y turno",
      "API REST para integración con sistemas existentes",
      "Procesamiento edge-optimizado para baja latencia"
    ],
    metrics: [
      { value: "Tiempo real", label: "Detección de EPP" },
      { value: "95%", label: "Precisión de detección" },
      { value: "0", label: "Accidentes por falta de EPP" },
      { value: "70%", label: "Reducción en costos de supervisión" }
    ],
    stack: ["Python", "YOLOv8", "OpenCV", "FastAPI", "React", "PostgreSQL", "Docker", "ONNX Runtime"],
    videoUrl: "",
    featured: true
  },

  // ============================================
  // PROYECTO: RÍO SOÑADO (versión técnica)
  // Categoría: Automatización / NLP
  // ============================================
  {
    slug: "rio-sonado",
    title: "Río Soñado - Asistente Conversacional",
    category: "Automatización & NLP",
    shortDescription: "Agente conversacional con RAG para atención 24/7 integrado con WhatsApp Business API",
    fullDescription: "Sistema de atención automatizada 24/7 basado en LLMs con arquitectura RAG para complejo turístico. Gestiona reservas, responde consultas contextuales y califica leads con integración nativa a WhatsApp Business API.",
    problem: "El complejo turístico perdía consultas y potenciales reservas fuera del horario laboral. El equipo dedicaba horas respondiendo las mismas preguntas sobre disponibilidad, precios y servicios.",
    problemConsequences: [
      "Pérdida de reservas por falta de respuesta inmediata",
      "Clientes frustrados esperando información básica",
      "Equipo sobrecargado con consultas repetitivas",
      "Imposibilidad de atender consultas nocturnas o de fines de semana"
    ],
    solution: "Implementamos un agente conversacional con arquitectura RAG que utiliza embeddings del contenido del hotel para respuestas contextuales precisas, integrado con WhatsApp Business API.",
    solutionFeatures: [
      "Arquitectura RAG con embeddings de contenido propio",
      "Integración nativa con WhatsApp Business API",
      "Orquestación de flujos con n8n",
      "Calificación automática de leads con scoring ML",
      "Sincronización bidireccional con Google Sheets",
      "Handoff inteligente a humanos con contexto preservado"
    ],
    metrics: [
      { value: "24/7", label: "Atención sin pausas" },
      { value: "85%", label: "Consultas resueltas automáticamente" },
      { value: "3x", label: "Más reservas capturadas" },
      { value: "<1min", label: "Tiempo de respuesta promedio" }
    ],
    stack: ["n8n", "OpenAI GPT-4", "WhatsApp Business API", "Google Sheets API", "Make", "Pinecone", "Node.js"],
    videoUrl: "",
    featured: true
  },

  // ============================================
  // PROYECTO: LEAD QUALIFIER (versión técnica)
  // Categoría: Automatización / ML
  // ============================================
  {
    slug: "lead-qualifier",
    title: "Lead Qualifier - Sistema de Scoring",
    category: "Automatización & ML",
    shortDescription: "Pipeline de calificación de leads con scoring ML y automatización end-to-end",
    fullDescription: "Plataforma de calificación automática de leads que evalúa intención de compra, capacidad financiera y urgencia mediante un modelo de scoring ML, con integración completa al CRM.",
    problem: "Los vendedores de concesionarias e inmobiliarias perdían el 80% de su tiempo atendiendo consultas de personas sin intención real de compra o sin capacidad financiera.",
    problemConsequences: [
      "Vendedores desmotivados por baja conversión",
      "Tiempo valioso gastado en leads no calificados",
      "Compradores reales esperando mientras se atiende a curiosos",
      "Imposibilidad de priorizar oportunidades de alto valor"
    ],
    solution: "Desarrollamos un pipeline de calificación en múltiples etapas con modelo de scoring basado en respuestas, integración CRM y alertas en tiempo real.",
    solutionFeatures: [
      "Formulario inteligente con lógica condicional (Typeform)",
      "Modelo de scoring con pesos configurables",
      "Integración bidireccional con HubSpot CRM",
      "Enriquecimiento de datos con OpenAI",
      "Alertas en tiempo real vía Slack/WhatsApp",
      "Dashboard de analytics y conversión"
    ],
    metrics: [
      { value: "80%", label: "Menos tiempo perdido" },
      { value: "2.5x", label: "Mejora en tasa de conversión" },
      { value: "45%", label: "Reducción en ciclo de venta" },
      { value: "100%", label: "Leads con datos completos" }
    ],
    stack: ["n8n", "Typeform API", "HubSpot API", "OpenAI GPT-4", "Slack API", "PostgreSQL", "Metabase"],
    videoUrl: "",
    featured: true
  }
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug)
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.featured)
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "All") return projects
  return projects.filter(p => p.category.includes(category))
}

export function getAllProjectSlugs(): string[] {
  return projects.map(p => p.slug)
}
