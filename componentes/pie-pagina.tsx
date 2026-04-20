import Link from "next/link"
import { Shield, Mail, MapPin } from "lucide-react"
import { LogoTalentoMX } from "@/componentes/interfaz-usuario/logo-talentomx"

const footerLinks = {
  Plataforma: [
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Creditos", href: "#creditos" },
    { label: "Profesionales", href: "#profesionales" },
    { label: "Herramientas", href: "#" },
  ],
  Empresa: [
    { label: "Sobre nosotros", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Empleo", href: "#" },
    { label: "Contacto", href: "#" },
  ],
  Legal: [
    { label: "Terminos de servicio", href: "#" },
    { label: "Politica de privacidad", href: "#" },
    { label: "Aviso legal", href: "#" },
    { label: "Cookies", href: "#" },
  ],
  Soporte: [
    { label: "Centro de ayuda", href: "#" },
    { label: "Disputas", href: "#" },
    { label: "Verificacion", href: "#" },
    { label: "FAQ", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer
      className="border-t border-border bg-card"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <LogoTalentoMX size="sm" />
              <span className="font-display text-xl font-bold text-foreground">
                TalentoMX
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Hay talento, solo falta apoyarlo. Conectamos profesionales
              verificados con personas que necesitan servicios en toda la
              Republica Mexicana.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                hola@talentomx.app
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                CDMX, Mexico
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                {category}
              </h3>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4 text-primary" />
            Pagos seguros con sistema de creditos
          </div>
          <p className="text-xs text-muted-foreground">
            2026 TalentoMX. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
