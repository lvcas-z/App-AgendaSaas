import { Star } from "lucide-react"

const testimonials = [
    {
        content: "Planify ha transformado completamente la forma en que organizo mi día. Ahorro al menos 2 horas cada semana en planificación.",
        author: "María García",
        role: "CEO, TechStartup",
        avatar: "MG",
        rating: 5,
    },
    {
        content: "La mejor herramienta de agenda que he usado. La sincronización con mi equipo es perfecta y las integraciones son increíbles.",
        author: "Carlos Rodríguez",
        role: "Director de Operaciones, Innovatech",
        avatar: "CR",
        rating: 5,
    },
    {
        content: "Las funciones de IA son impresionantes. Me sugiere los mejores horarios para reuniones basándose en mi productividad.",
        author: "Ana Martínez",
        role: "Product Manager, DigitalFirst",
        avatar: "AM",
        rating: 5,
    },
    {
        content: "Implementamos Planify en todo nuestro equipo y la productividad aumentó un 40%. El soporte es excepcional.",
        author: "Roberto Sánchez",
        role: "CTO, DataCorp",
        avatar: "RS",
        rating: 5,
    },
    {
        content: "Simple, intuitivo y potente. Exactamente lo que necesitaba para gestionar mis múltiples proyectos.",
        author: "Laura Fernández",
        role: "Freelance Designer",
        avatar: "LF",
        rating: 5,
    },
    {
        content: "La función de zonas horarias me ha salvado de muchos errores con clientes internacionales. Totalmente recomendado.",
        author: "Diego López",
        role: "Sales Director, GlobalSales",
        avatar: "DL",
        rating: 5,
    },
]

export function Testimonials() {
    return (
        <section id="opiniones" className="py-20 md:py-32 bg-card/50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <span className="text-sm font-medium text-accent uppercase tracking-wider">Opiniones</span>
                    <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                        Lo que dicen nuestros usuarios
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground text-pretty">
                        Miles de profesionales confían en Planify para organizar su tiempo de manera eficiente.
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="relative p-6 rounded-2xl border border-border bg-background"
                        >
                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {Array.from({ length: testimonial.rating }).map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                                ))}
                            </div>

                            {/* Content */}
                            <p className="text-foreground leading-relaxed">
                                {`"${testimonial.content}"`}
                            </p>

                            {/* Author */}
                            <div className="mt-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground font-medium text-sm">
                                    {testimonial.avatar}
                                </div>
                                <div>
                                    <p className="font-medium text-foreground">{testimonial.author}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Trust Badges */}
                <div className="mt-16 text-center">
                    <p className="text-sm text-muted-foreground mb-8">Empresas que confían en nosotros</p>
                    <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60">
                        {["TechCorp", "Innovate Inc", "DataFlow", "CloudBase", "NextGen"].map((company) => (
                            <span key={company} className="text-xl font-bold text-foreground">
                                {company}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
