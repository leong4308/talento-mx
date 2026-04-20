"use client"

import { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import {
  Search,
  Shield,
  Wrench,
  ChevronLeft,
  ArrowRight,
  CheckCircle2,
  User,
  Mail,
  Phone,
  MapPin,
  Eye,
  EyeOff,
  Lock,
  CreditCard,
  Calendar,
  Sparkles,
  ShieldCheck,
  Building2,
  Gift,
  Coins,
  GraduationCap
} from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"
import { LogoTalentoMX } from "@/componentes/interfaz-usuario/logo-talentomx"

import { toast } from "sonner"

type Role = "buscador" | "profesional" | "herramientas" | "empresas" | "estudiante" | null

const roles = [
  {
    id: "buscador" as const,
    icon: Search,
    title: "Buscador",
    description:
      "Busca y contrata profesionales verificados para cualquier servicio que necesites.",
    features: [
      "Busca por categoria o ubicación",
      "Paga con creditos de forma segura",
      "Califica y deja reseñas",
    ],
  },
  {
    id: "profesional" as const,
    icon: Shield,
    title: "Profesional",
    description:
      "Ofrece tus servicios, define tarifas en creditos y crece tu clientela.",
    features: [
      "Verifica tu perfil y gana confianza",
      "Configura tarifas y horarios",
      "Recibe pagos y retira ganancias",
    ],
  },
  {
    id: "estudiante" as const,
    icon: GraduationCap,
    title: "Nuevo Talento",
    description: "Suscripción mensual de $500 MXN. Gana experiencia verificada dando servicios comunitarios.",
    features: [
      "Perfil catalogado como Nuevo Talento",
      "Asignación de sesiones gratis",
      "Construcción verídica de reseñas"
    ],
  },
  {
    id: "empresas" as const,
    icon: Building2,
    title: "Empresas",
    description:
      "Registra tu empresa, publica vacantes y gestiona talento a gran escala.",
    features: [
      "Perfil corporativo destacado",
      "Publica múltiples vacantes",
      "Herramientas de gestión de equipos",
    ],
  },
  {
    id: "herramientas" as const,
    icon: Wrench,
    title: "Proveedor de herramientas",
    description:
      "Publica tus herramientas o equipos para renta y genera ingresos extra.",
    features: [
      "Publica con fotos y descripcion",
      "Define precios en creditos por dia",
      "Acepta o rechaza solicitudes",
    ],
  },
]

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Cargando...</div>}>
      <OnboardingContent />
    </Suspense>
  )
}

function OnboardingContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const refCode = searchParams.get("ref")
  const [step, setStep] = useState(0) // 0: Login, 1: Role Selection
  const [selectedRole, setSelectedRole] = useState<Role>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const [isRedirecting, setIsRedirecting] = useState(false)
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    password: "",
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: ""
  })

  useEffect(() => {
    // Ya no redirigimos automáticamente para permitir cambiar de rol
    setIsRedirecting(false)
  }, [])

  if (isRedirecting) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
        <p className="text-muted-foreground font-medium animate-pulse">Llevándote a tu panel...</p>
      </div>
    )
  }


  /* --------------------------------------------------------------
    LÓGICA DE REGISTRO PASO A PASO
    Comentado para uso futuro. Para reactivar, descomentar el bloque 'if (step < 3)'
  */
  const handleNext = () => {
    if (step === 0) {
      const newErrors: Record<string, boolean> = {
        email: !form.email,
        password: !form.password
      };

      setErrors(newErrors);

      if (Object.values(newErrors).some(v => v)) {
        return
      }
      // Simular login exitoso
      toast.success("¡Bienvenido de nuevo!")

      // Determinar a qué panel ir según el email o si ya está registrado (simulación mejorada)
      const hasStudentReg = typeof window !== 'undefined' && localStorage.getItem('talento_estudiante_registered') === 'true'
      const hasProfReg = typeof window !== 'undefined' && localStorage.getItem('talento_profesional_registered') === 'true'
      const hasEmpresaReg = typeof window !== 'undefined' && localStorage.getItem('talento_empresas_registered') === 'true'
      const hasHerramientasReg = typeof window !== 'undefined' && localStorage.getItem('talento_herramientas_registered') === 'true'

      if (form.email.includes('profesional') || form.email.includes('.prof') || hasProfReg) {
        localStorage.setItem('talento_user_role', 'profesional')
        localStorage.setItem('talento_profesional_registered', 'true')
        router.push('/panel-control/profesionales')
      }
      else if (form.email.includes('estudiante') || form.email.includes('.est') || hasStudentReg) {
        localStorage.setItem('talento_user_role', 'estudiante')
        localStorage.setItem('talento_estudiante_registered', 'true')
        router.push('/panel-control/estudiante')
      }
      else if (form.email.includes('empresa') || form.email.includes('.emp') || hasEmpresaReg) {
        localStorage.setItem('talento_user_role', 'empresa')
        localStorage.setItem('talento_empresas_registered', 'true')
        router.push('/panel-control/Empresas')
      }
      else if (form.email.includes('herramientas') || form.email.includes('.herr') || hasHerramientasReg) {
        localStorage.setItem('talento_user_role', 'herramientas')
        localStorage.setItem('talento_herramientas_registered', 'true')
        router.push('/panel-control/proveedor-herramientas')
      }
      else {
        localStorage.setItem('talento_user_role', 'buscador')
        router.push('/panel-control/buscador')
      }
      return
    }

    if (selectedRole) {
      localStorage.setItem('talento_user_role', selectedRole)
    }

    if (selectedRole === "profesional") {
      router.push(`/panel-control/profesionales`)
    } else if (selectedRole === "herramientas") {
      router.push(`/panel-control/proveedor-herramientas`)
    } else if (selectedRole === "empresas") {
      router.push(`/panel-control/Empresas`)
    } else if (selectedRole === "estudiante") {
      router.push(`/panel-control/estudiante`)
    } else {
      router.push(`/panel-control/buscador`)
    }
  }

  const handleBack = () => {
    if (step > 0) setStep(step - 1)
    else router.push('/')
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 bg-background text-foreground">
      {/* GLOBAL HEADER: Nav / Back / Progress */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-8 absolute top-8 px-4">
        <button
          onClick={handleBack}
          className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          {step === 0 ? "Volver al inicio" : "Atrás"}
        </button>
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-8 rounded-full bg-primary" />
        </div>
      </div>

      {/* Step 0: Unified Login */}
      {step === 0 && (
        <div className="w-full max-w-md flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500 mt-24">
          <div className="w-full bg-card/40 border border-white/5 rounded-[2.5rem] p-8 backdrop-blur-xl shadow-2xl">
            {/* Logo INSIDE Step 0 */}
            <div className="flex flex-col items-center gap-3 mb-6 w-full justify-center">
              <div className="flex flex-col items-center gap-2">
                <LogoTalentoMX size="lg" />
                <span className="font-display text-2xl font-bold tracking-tight">
                  TalentoMX
                </span>
              </div>
            </div>

            <h2 className="text-2xl font-display font-black text-center mb-1">Bienvenido</h2>
            <p className="text-sm text-muted-foreground text-center mb-8">Inicia sesión para acceder a tu panel</p>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-wider text-muted-foreground/70 ml-1">Correo Electrónico</label>
                <div className="relative group">
                  <input
                    type="email"
                    placeholder="ejemplo@correo.com"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value.toLowerCase().replace(/\s/g, '') });
                      setErrors({ ...errors, email: false });
                    }}
                    className={`w-full rounded-2xl border bg-background/50 px-12 py-4 text-sm focus:outline-none transition-all ${errors.email ? "border-red-500 bg-red-500/5 focus:ring-4 focus:ring-red-500/10" : "border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/10"}`}
                  />
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-wider text-muted-foreground/70 ml-1">Contraseña</label>
                <div className="relative group">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => {
                      setForm({ ...form, password: e.target.value });
                      setErrors({ ...errors, password: false });
                    }}
                    className={`w-full rounded-2xl border bg-background/50 px-12 py-4 text-sm focus:outline-none transition-all pr-12 ${errors.password ? "border-red-500 bg-red-500/5 focus:ring-4 focus:ring-red-500/10" : "border-white/10 focus:border-primary/50 focus:ring-4 focus:ring-primary/10"}`}
                  />
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="flex justify-end pr-1">
                  <button className="text-[10px] font-bold text-primary hover:underline uppercase tracking-tight">¿Olvidaste tu contraseña?</button>
                </div>
              </div>

              <Button
                onClick={handleNext}
                className="w-full rounded-2xl bg-primary py-7 text-base font-bold shadow-2xl shadow-primary/20 hover:scale-[1.01] transition-all active:scale-95 group mt-4"
              >
                Entrar al Panel <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <div className="relative flex items-center py-4">
                <div className="flex-grow border-t border-white/5"></div>
                <span className="flex-shrink mx-4 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">O también</span>
                <div className="flex-grow border-t border-white/5"></div>
              </div>

              <button
                onClick={() => setStep(1)}
                className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 text-sm font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2 group"
              >
                <Sparkles className="h-4 w-4 text-primary group-hover:rotate-12 transition-transform" />
                Crear nueva cuenta / Elegir rol
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="w-full flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500 mt-12">
          {/* Logo INSIDE Step 1 */}
          <div className="flex flex-col items-center gap-3 mb-8 w-full justify-center">
            <div className="flex flex-col items-center gap-2">
              <LogoTalentoMX size="lg" />
              <span className="font-display text-2xl font-bold tracking-tight">
                TalentoMX
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
            <p className="text-center text-sm text-muted-foreground">
              Selecciona como quieres usar la plataforma
            </p>
            <div className="hidden sm:block h-4 w-px bg-white/10" />
            <button
              onClick={() => setStep(0)}
              className="text-sm font-bold text-primary hover:underline flex items-center gap-2 group"
            >
              <ShieldCheck className="h-4 w-4 group-hover:scale-110 transition-transform" />
              Ya tengo una cuenta principal
            </button>
          </div>
          <div className="grid w-full max-w-6xl gap-4 sm:grid-cols-2 xl:grid-cols-5 lg:grid-cols-3">
            {roles.map((role) => {
              const isSelected = selectedRole === role.id
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRole(role.id)}
                  className={`relative flex flex-col rounded-3xl border p-6 text-left transition-all hover:scale-[1.02] ${isSelected
                    ? "border-primary bg-primary/5 shadow-2xl shadow-primary/10"
                    : "border-white/5 bg-card/50 hover:bg-card"
                    }`}
                >
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${isSelected ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                      }`}
                  >
                    <role.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-bold">
                    {role.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                    {role.description}
                  </p>
                  <div className="mt-auto flex flex-col gap-2">
                    {role.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <CheckCircle2 className={`h-3.5 w-3.5 ${isSelected ? "text-primary" : "text-muted-foreground/40"}`} />
                        <span className="text-[11px] font-medium opacity-80">{feature}</span>
                      </div>
                    ))}
                  </div>
                  {isSelected && (
                    <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-primary animate-pulse" />
                  )}
                </button>
              )
            })}
          </div>

          <div className="mt-12 flex flex-col items-center gap-3 w-full max-w-xl">
            <Button
              size="lg"
              className="gap-2 px-12 py-7 text-lg rounded-2xl w-full shadow-2xl shadow-primary/20"
              disabled={!selectedRole}
              onClick={handleNext}
            >
              Continuar con el Registro <ArrowRight className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2 mt-4">
              <Shield className="h-3 w-3 text-muted-foreground" />
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                Tus datos están protegidos con encriptación de nivel bancario
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

