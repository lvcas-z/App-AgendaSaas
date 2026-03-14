import { Calendar, Users, Bell, Zap, Globe, Lock } from "lucide-react"

const services = [
    {
        icon: Calendar,
        title: "Gestión de Calendarios",
        description: "Organiza múltiples calendarios personales y de equipo en una sola vista unificada.",
    },
    {
        icon: Users,
        title: "Colaboración en Equipo",
        description: "Comparte disponibilidad, programa reuniones y coordina con tu equipo fácilmente.",
    },
    {
        icon: Bell,
        title: "Recordatorios Inteligentes",
        description: "Notificaciones personalizadas por email, SMS o push para nunca olvidar nada.",
    },
    {
        icon: Zap,
        title: "Automatización",
        description: "Automatiza tareas repetitivas y ahorra horas de trabajo cada semana.",
    },
    {
        icon: Globe,
        title: "Sincronización Global",
        description: "Sincroniza con Google Calendar, Outlook, Apple Calendar y más servicios.",
    },
    {
        icon: Lock,
        title: "Seguridad Empresarial",
        description: "Encriptación de extremo a extremo y cumplimiento con estándares de seguridad.",
    },
]

export function Services() {
    return (
        <section id="servicios" className="py-20 md:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <span className="text-sm font-medium text-accent uppercase tracking-wider">Servicios</span>
                    <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                        Todo lo que necesitas para organizar tu tiempo
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground text-pretty">
                        Herramientas potentes diseñadas para maximizar tu productividad y simplificar tu día a día.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="group relative p-6 rounded-2xl border border-border bg-card hover:border-accent/50 transition-all duration-300"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
                                <service.icon className="h-6 w-6 text-accent" />
                            </div>
                            <h3 className="mt-4 text-lg font-semibold text-foreground">
                                {service.title}
                            </h3>
                            <p className="mt-2 text-muted-foreground leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
