import { Check, Sparkles, Smartphone, BarChart3, Clock } from "lucide-react"

const features = [
    {
        icon: Sparkles,
        title: "IA Integrada",
        description: "Sugerencias inteligentes para optimizar tu agenda basadas en tus patrones de trabajo.",
        highlights: [
            "Programación automática de reuniones",
            "Detección de conflictos",
            "Recomendaciones de horarios",
        ],
    },
    {
        icon: Smartphone,
        title: "Multiplataforma",
        description: "Accede a tu agenda desde cualquier dispositivo con sincronización en tiempo real.",
        highlights: [
            "Apps nativas iOS y Android",
            "Extensión para navegador",
            "Acceso web responsive",
        ],
    },
    {
        icon: BarChart3,
        title: "Analíticas Avanzadas",
        description: "Comprende cómo usas tu tiempo con informes detallados y visualizaciones.",
        highlights: [
            "Reportes semanales automáticos",
            "Métricas de productividad",
            "Tendencias de uso del tiempo",
        ],
    },
    {
        icon: Clock,
        title: "Zonas Horarias",
        description: "Trabaja con equipos globales sin preocuparte por las diferencias horarias.",
        highlights: [
            "Conversión automática de horarios",
            "Vista de múltiples zonas",
            "Detección inteligente de ubicación",
        ],
    },
]

export function Features() {
    return (
        <section id="caracteristicas" className="py-20 md:py-32 bg-card/50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <span className="text-sm font-medium text-accent uppercase tracking-wider">Características</span>
                    <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                        Potencia tu productividad con funciones avanzadas
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground text-pretty">
                        Diseñadas para profesionales y equipos que buscan optimizar cada minuto de su día.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={feature.title}
                            className={`relative p-8 rounded-2xl border border-border bg-background ${index === 0 ? "md:col-span-2 lg:col-span-1" : ""
                                }`}
                        >
                            <div className="flex items-start gap-4">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent">
                                    <feature.icon className="h-7 w-7 text-accent-foreground" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-semibold text-foreground">
                                        {feature.title}
                                    </h3>
                                    <p className="mt-2 text-muted-foreground leading-relaxed">
                                        {feature.description}
                                    </p>
                                    <ul className="mt-4 space-y-2">
                                        {feature.highlights.map((highlight) => (
                                            <li key={highlight} className="flex items-center gap-2 text-sm text-foreground">
                                                <Check className="h-4 w-4 text-accent shrink-0" />
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
