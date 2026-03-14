import Link from "next/link"
import { Calendar } from "lucide-react"

const footerLinks = {
    producto: [
        { label: "Características", href: "#caracteristicas" },
        { label: "Precios", href: "#planes" },
        { label: "Integraciones", href: "#" },
        { label: "API", href: "#" },
    ],
    empresa: [
        { label: "Sobre Nosotros", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Carreras", href: "#" },
        { label: "Contacto", href: "#" },
    ],
    recursos: [
        { label: "Documentación", href: "#" },
        { label: "Guías", href: "#" },
        { label: "Soporte", href: "#" },
        { label: "Estado del Sistema", href: "#" },
    ],
    legal: [
        { label: "Privacidad", href: "#" },
        { label: "Términos", href: "#" },
        { label: "Cookies", href: "#" },
        { label: "Licencias", href: "#" },
    ],
}

export function Footer() {
    return (
        <footer className="border-t border-border bg-background">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Main Footer */}
                <div className="py-12 md:py-16">
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
                        {/* Logo & Description */}
                        <div className="col-span-2">
                            <Link href="/" className="flex items-center gap-2">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
                                    <Calendar className="h-5 w-5 text-accent-foreground" />
                                </div>
                                <span className="text-xl font-bold text-foreground">Planify</span>
                            </Link>
                            <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
                                La plataforma de agenda inteligente que transforma la manera en que organizas tu tiempo.
                            </p>
                            {/* Social Links */}
                            <div className="mt-6 flex gap-4">
                                {["Twitter", "LinkedIn", "GitHub"].map((social) => (
                                    <a
                                        key={social}
                                        href="#"
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {social}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Links */}
                        <div>
                            <h4 className="font-semibold text-foreground mb-4">Producto</h4>
                            <ul className="space-y-3">
                                {footerLinks.producto.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold text-foreground mb-4">Empresa</h4>
                            <ul className="space-y-3">
                                {footerLinks.empresa.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold text-foreground mb-4">Recursos</h4>
                            <ul className="space-y-3">
                                {footerLinks.recursos.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold text-foreground mb-4">Legal</h4>
                            <ul className="space-y-3">
                                {footerLinks.legal.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-border py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} Planify. Todos los derechos reservados.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link
                            href="#"
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Política de Privacidad
                        </Link>
                        <Link
                            href="#"
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Términos de Servicio
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
