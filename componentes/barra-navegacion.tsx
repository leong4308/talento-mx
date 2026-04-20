"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Menu, X, CreditCard, User, Briefcase, MessageCircle, LogOut } from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"
import { ChatProfesional } from "@/app/profesionales-inicio/boton-mensaje/chat-profesional"
import { BotonTema } from "@/componentes/interfaz-usuario/boton-tema"
import { LogoTalentoMX } from "@/componentes/interfaz-usuario/logo-talentomx"
import { toast } from "sonner"

export function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)

  useEffect(() => {
    // Leer cookies manuales (forma robusta para SSR)
    const getCookie = (name: string) => {
      if (typeof document === 'undefined') return null;
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
      return null;
    }

    const roleFromCookie = getCookie('talento_user_role')
    const roleFromStorage = localStorage.getItem('talento_user_role')
    const isStudent = localStorage.getItem('talento_estudiante_registered') === 'true'

    if (roleFromCookie) {
      setUserRole(roleFromCookie)
    } else if (roleFromStorage) {
      setUserRole(roleFromStorage)
      if (typeof document !== 'undefined') {
        document.cookie = `talento_user_role=${roleFromStorage}; path=/; max-age=31536000`
      }
    } else if (isStudent) {
      setUserRole('estudiante')
      if (typeof document !== 'undefined') {
        document.cookie = `talento_user_role=estudiante; path=/; max-age=31536000`
      }
    }
  }, [pathname])

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const isAuthPath = pathname !== "/" && pathname !== "/registro";
      if (userRole && isAuthPath) {
        document.body.classList.add('is-authenticated');
      } else {
        document.body.classList.remove('is-authenticated');
      }
    }
  }, [userRole, pathname])

  const handleLogout = () => {
    // Limpiar todas las claves de talento en localStorage
    const keysToRemove = [
      'talento_user_role',
      'talento_estudiante_registered',
      'talento_profesional_registered',
      'talento_empresas_registered',
      'talento_herramientas_registered'
    ]
    keysToRemove.forEach(key => localStorage.removeItem(key))
    
    if (typeof document !== 'undefined') {
      document.cookie = "talento_user_role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    }
    setUserRole(null)
    router.push('/')
    toast.success("Sesión cerrada")
  }

  const getPanelUrl = () => {
    if (pathname === "/panel-control/buscador") return "/"
    if (pathname === "/") return "/registro"
    if (userRole === "profesional") return `/panel-control/profesionales`
    if (userRole === "herramientas") return `/panel-control/proveedor-herramientas`
    if (userRole === "empresas") return `/panel-control/Empresas`
    if (userRole === "estudiante") return `/panel-control/estudiante`
    if (userRole === "buscador") return `/panel-control/buscador`
    return `/registro`
  }

  const isAuthenticatedClass = userRole && pathname !== "/" && pathname !== "/registro" ? "is-authenticated" : ""

  return (
    <header
      className={`sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-lg ${isAuthenticatedClass}`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <LogoTalentoMX size="md" />
          <span className="font-display text-xl font-bold text-foreground">
            TalentoMX
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/#como-funciona"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Como funciona
          </Link>
          <Link
            href="/#creditos"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Creditos
          </Link>
          <Link
            href="/#profesionales"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Profesionales
          </Link>
          <Link
            href="/profesionales-inicio/boton-ver_perfil/perfil"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Perfil
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ChatProfesional
            initialHasUnread={true}
            trigger={
              <Button variant="ghost" size="icon" className="relative group">
                <MessageCircle className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="sr-only">Ver chats</span>
              </Button>
            }
          />
          <BotonTema />
          <Button variant="outline" size="sm" className="gap-2 bg-primary/5 border-primary/20 hover:bg-primary/10 rounded-full">
            <LogoTalentoMX size={20} className="rounded-full shadow-none" />
            <span className="font-semibold text-primary">120 creditos</span>
          </Button>
          <div className="flex items-center gap-2 border-l border-white/5 pl-3">
            <Button size="sm" className="gap-2" onClick={() => router.push(getPanelUrl())}>
              <User className="h-4 w-4" />
              <span className="auth-text-panel">
                {pathname === "/panel-control/buscador" ? "Inicio" : "A tu Panel"}
              </span>
              <span className="auth-text-register">Registrate</span>
            </Button>
            {userRole && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 gap-2 px-3" 
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden lg:inline">Salir</span>
              </Button>
            )}
          </div>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" suppressHydrationWarning /> : <Menu className="h-5 w-5" suppressHydrationWarning />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border bg-card px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link
              href="#como-funciona"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Como funciona
            </Link>
            <Link
              href="#creditos"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Creditos
            </Link>
            <Link
              href="#profesionales"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Profesionales
            </Link>
            <Link
              href="/profesionales-inicio/boton-ver_perfil/perfil"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Perfil
            </Link>
            <div className="flex flex-col gap-2 border-t border-border pt-3">
              <Button variant="outline" size="sm" className="w-full gap-2 bg-primary/5 border-primary/20 hover:bg-primary/10 rounded-full justify-start">
                <LogoTalentoMX size={20} className="rounded-full shadow-none" />
                <span className="font-semibold text-primary">120 creditos</span>
              </Button>
              <Button size="sm" className="w-full gap-2" onClick={() => {
                setMobileOpen(false);
                router.push(getPanelUrl());
              }}>
                <User className="h-4 w-4" />
                <span className="auth-text-panel">
                  {pathname === "/panel-control/buscador" ? "Inicio" : "A tu Panel"}
                </span>
                <span className="auth-text-register">Registrate</span>
              </Button>
              {userRole && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full gap-2 text-destructive hover:bg-destructive/10 justify-start px-3" 
                  onClick={() => {
                    setMobileOpen(false);
                    handleLogout();
                  }}
                >
                  <LogOut className="h-4 w-4" />
                  Cerrar Sesión
                </Button>
              )}
              <div className="flex items-center justify-between px-3 py-1">
                <span className="text-sm font-medium text-muted-foreground">Tema</span>
                <BotonTema />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
