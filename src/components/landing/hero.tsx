import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Calendar, Clock, Users } from "lucide-react"

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 mb-8">
                        <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                        <span className="text-sm text-muted-foreground">Nueva funcionalidad: Integraciones con IA</span>
                        <ArrowRight className="h-3 w-3 text-muted-foreground" />
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground text-balance">
                        Tu tiempo,{" "}
                        <span className="text-accent">perfectamente</span>{" "}
                        organizado
                    </h1>

                    {/* Subheadline */}
                    <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
                        La plataforma de agenda inteligente que transforma la manera en que organizas tu día.
                        Aumenta tu productividad y nunca más olvides una cita importante.
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button size="lg" className="w-full sm:w-auto gap-2 text-base">
                            Comenzar Gratis
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                        <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 text-base">
                            <Play className="h-4 w-4" />
                            Ver Demo
                        </Button>
                    </div>

                    {/* Stats */}
                    <div className="mt-16 grid grid-cols-3 gap-8 md:gap-16">
                        <div className="flex flex-col items-center">
                            <div className="flex items-center gap-2 text-accent mb-2">
                                <Users className="h-5 w-5" />
                            </div>
                            <span className="text-2xl md:text-3xl font-bold text-foreground">50K+</span>
                            <span className="text-sm text-muted-foreground">Usuarios activos</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="flex items-center gap-2 text-accent mb-2">
                                <Calendar className="h-5 w-5" />
                            </div>
                            <span className="text-2xl md:text-3xl font-bold text-foreground">2M+</span>
                            <span className="text-sm text-muted-foreground">Eventos creados</span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="flex items-center gap-2 text-accent mb-2">
                                <Clock className="h-5 w-5" />
                            </div>
                            <span className="text-2xl md:text-3xl font-bold text-foreground">98%</span>
                            <span className="text-sm text-muted-foreground">Tiempo ahorrado</span>
                        </div>
                    </div>
                </div>

                {/* Hero Image/Preview */}
                <div className="mt-20 relative">
                    <div className="relative mx-auto max-w-5xl">
                        {/* Glow effect */}
                        <div className="absolute -inset-4 bg-accent/20 rounded-2xl blur-2xl -z-10" />

                        {/* Dashboard Preview */}
                        <div className="relative rounded-xl border border-border bg-card p-2 shadow-2xl">
                            <div className="rounded-lg bg-secondary/50 p-6">
                                {/* Mock Calendar UI */}
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center">
                                            <Calendar className="h-5 w-5 text-accent-foreground" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground">Marzo 2026</h3>
                                            <p className="text-sm text-muted-foreground">12 eventos esta semana</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="h-8 w-20 rounded-md bg-secondary" />
                                        <div className="h-8 w-20 rounded-md bg-accent" />
                                    </div>
                                </div>

                                {/* Calendar Grid */}
                                <div className="grid grid-cols-7 gap-2">
                                    {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((day) => (
                                        <div key={day} className="text-center text-xs text-muted-foreground py-2">
                                            {day}
                                        </div>
                                    ))}
                                    {Array.from({ length: 35 }).map((_, i) => {
                                        const day = i - 5
                                        const isToday = day === 9
                                        const hasEvent = [3, 9, 12, 15, 22, 28].includes(day)
                                        return (
                                            <div
                                                key={i}
                                                className={`
                          relative h-12 md:h-16 rounded-lg flex items-center justify-center text-sm
                          ${day > 0 && day <= 31 ? "bg-card" : ""}
                          ${isToday ? "bg-accent text-accent-foreground font-bold" : "text-foreground"}
                          ${hasEvent && !isToday ? "ring-2 ring-accent/50" : ""}
                        `}
                                            >
                                                {day > 0 && day <= 31 ? day : ""}
                                                {hasEvent && (
                                                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-accent" />
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
