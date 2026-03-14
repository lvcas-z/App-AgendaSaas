"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const plans = [
    {
        name: "Gratis",
        description: "Perfecto para empezar",
        price: { monthly: 0, yearly: 0 },
        features: [
            "1 calendario personal",
            "Hasta 50 eventos/mes",
            "Recordatorios básicos",
            "Sincronización móvil",
            "Soporte por email",
        ],
        cta: "Comenzar Gratis",
        popular: false,
    },
    {
        name: "Pro",
        description: "Para profesionales",
        price: { monthly: 12, yearly: 9 },
        features: [
            "Calendarios ilimitados",
            "Eventos ilimitados",
            "Recordatorios avanzados",
            "Integraciones completas",
            "Analíticas de productividad",
            "Soporte prioritario",
            "Automatizaciones",
        ],
        cta: "Comenzar Prueba Gratis",
        popular: true,
    },
    {
        name: "Equipo",
        description: "Para equipos y empresas",
        price: { monthly: 29, yearly: 24 },
        features: [
            "Todo lo de Pro",
            "Hasta 50 miembros",
            "Calendarios de equipo",
            "Roles y permisos",
            "API acceso completo",
            "SSO / SAML",
            "Soporte dedicado 24/7",
            "SLA garantizado",
        ],
        cta: "Contactar Ventas",
        popular: false,
    },
]

export function Pricing() {
    const [yearly, setYearly] = useState(true)

    return (
        <section id="planes" className="py-20 md:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mx-auto max-w-2xl text-center mb-12">
                    <span className="text-sm font-medium text-accent uppercase tracking-wider">Planes</span>
                    <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
                        Precios simples y transparentes
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground text-pretty">
                        Elige el plan perfecto para tus necesidades. Cambia o cancela en cualquier momento.
                    </p>

                    {/* Billing Toggle */}
                    <div className="mt-8 flex items-center justify-center gap-4">
                        <span className={cn("text-sm", !yearly ? "text-foreground" : "text-muted-foreground")}>
                            Mensual
                        </span>
                        <button
                            onClick={() => setYearly(!yearly)}
                            className={cn(
                                "relative h-6 w-11 rounded-full transition-colors",
                                yearly ? "bg-accent" : "bg-secondary"
                            )}
                        >
                            <span
                                className={cn(
                                    "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-foreground transition-transform",
                                    yearly ? "translate-x-5" : "translate-x-0"
                                )}
                            />
                        </button>
                        <span className={cn("text-sm", yearly ? "text-foreground" : "text-muted-foreground")}>
                            Anual
                            <span className="ml-1 text-accent">(-20%)</span>
                        </span>
                    </div>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={cn(
                                "relative rounded-2xl border p-8 transition-all",
                                plan.popular
                                    ? "border-accent bg-card shadow-lg shadow-accent/10 scale-105 z-10"
                                    : "border-border bg-card hover:border-accent/50"
                            )}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                    <span className="inline-flex items-center rounded-full bg-accent px-4 py-1 text-sm font-medium text-accent-foreground">
                                        Más Popular
                                    </span>
                                </div>
                            )}

                            <div className="text-center">
                                <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                                <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                                <div className="mt-6">
                                    <span className="text-4xl font-bold text-foreground">
                                        ${yearly ? plan.price.yearly : plan.price.monthly}
                                    </span>
                                    <span className="text-muted-foreground">/mes</span>
                                </div>
                            </div>

                            <ul className="mt-8 space-y-3">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                                        <span className="text-sm text-foreground">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                className={cn(
                                    "mt-8 w-full",
                                    plan.popular ? "" : "variant-outline"
                                )}
                                variant={plan.popular ? "default" : "outline"}
                            >
                                {plan.cta}
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
