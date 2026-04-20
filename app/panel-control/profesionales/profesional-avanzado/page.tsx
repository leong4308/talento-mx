"use client"

import { Suspense, useState, useEffect } from "react"
import Link from "next/link"
import {
    Coins,
    Calendar,
    Clock,
    TrendingUp,
    Star,
    Wallet,
    Home,
    Settings,
    Briefcase,
    CheckCircle2,
    ArrowRight,
    MapPin,
    Info,
    Play,
    Image as ImageIcon,
    Award,
    User,
    GraduationCap,
    Code,
    Layers,
    MessageSquare,
    ChevronRight,
    QrCode,
    Smartphone,
    ShieldCheck,
    Camera,
    FileCheck,
    Zap,
    AlertCircle,
    ChevronDown,
    ChevronLeft,
    Eye,
    EyeOff,
    Lock,
    CreditCard,
    UploadCloud,
    FileText
} from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"
import { Navbar } from "@/componentes/barra-navegacion"
import { toast } from "sonner"

const proEarnings = [
    { month: "Oct", amount: 1200 },
    { month: "Nov", amount: 1800 },
    { month: "Dic", amount: 2400 },
    { month: "Ene", amount: 3100 },
    { month: "Feb", amount: 2800 },
]

export default function ProfesionalAvanzadoPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Cargando...</div>}>
            <ProfesionalAvanzadoContent />
        </Suspense>
    )
}

function ProfesionalAvanzadoContent() {
    const [step, setStep] = useState<number>(7) // Empezamos en Registro (7) por defecto
    const [isRegistered, setIsRegistered] = useState(false)
    const [isChecking, setIsChecking] = useState(true)
    const [appInstalled, setAppInstalled] = useState(true)
    const [activeTab, setActiveTab] = useState("resumen") // "resumen" o "perfil"
    const [acceptedTerms, setAcceptedTerms] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [errors, setErrors] = useState<Record<string, boolean>>({})
    const [form, setForm] = useState({
        experience: "avanzado",
        fullName: "",
        phone: "",
        phonePrefix: "+52",
        cedula: "",
        university: "",
        specialty: "",
        about: "",
        price: "",
        days: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
        timeStart: "09:00 AM",
        timeEnd: "05:00 PM",
        email: "",
        password: "",
        location: "",
        category: "",
        cardNumber: "",
        cardName: "",
        cardExpiry: "",
        cardCvv: "",
        profilePhoto: "",
        videoUrl: "",
        portfolioImages: ["", "", ""],
        skills: "",
        experienceText: "",
        reviews: []
    })

    const getEmbedUrl = (url: string) => {
        if (!url) return null
        if (url.includes('youtube.com/watch?v=')) return url.replace('watch?v=', 'embed/')
        if (url.includes('youtu.be/')) return url.replace('youtu.be/', 'youtube.com/embed/')
        return url
    }

    useEffect(() => {
        const savedForm = localStorage.getItem("talento_profesional_form")
        if (savedForm) {
            try {
                const parsed = JSON.parse(savedForm)
                setForm(prev => ({ ...prev, ...parsed }))
            } catch (e) { }
        }

        const registered = localStorage.getItem("talento_profesional_registered") === "true"
        const loggedInRole = localStorage.getItem("talento_user_role")

        // SI YA TIENE UN ROL DIFERENTE, REDIRIGIR A SU PROPIO PANEL
        if (loggedInRole && loggedInRole !== "profesional") {
            const roleUrls: Record<string, string> = {
                'profesional': '/panel-control/profesionales',
                'estudiante': '/panel-control/estudiante',
                'empresa': '/panel-control/Empresas',
                'empresas': '/panel-control/Empresas',
                'herramientas': '/panel-control/proveedor-herramientas',
                'buscador': '/panel-control/buscador'
            }
            window.location.href = roleUrls[loggedInRole] || '/registro'
            return
        }

        if (registered && loggedInRole === "profesional") {
            setIsRegistered(true)
            setStep(0)
            document.cookie = "talento_user_role=profesional; path=/; max-age=31536000";
        }
        setIsChecking(false)
    }, [])

    useEffect(() => {
        localStorage.setItem("talento_profesional_form", JSON.stringify(form))
    }, [form])

    const [selectedPreviewDay, setSelectedPreviewDay] = useState("Lun")
    const [selectedPreviewSlot, setSelectedPreviewSlot] = useState<string | null>(null)

    const availableSlots = [
        { day: "Lun", slots: ["9:00", "10:00", "14:00"] },
        { day: "Mar", slots: ["9:00", "11:00", "15:00", "16:00"] },
        { day: "Mie", slots: ["10:00", "14:00"] },
        { day: "Jue", slots: ["9:00", "10:00", "11:00", "14:00", "15:00"] },
        { day: "Vie", slots: ["9:00", "10:00"] },
    ]
    const days = ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"]
    const currentDaySlots = availableSlots.find((d) => d.day === selectedPreviewDay)?.slots || []

    const handleNext = () => {
        console.log("Current Step:", step, "Form Data:", form);
        if (step === 7) {
            const newErrors: Record<string, boolean> = {
                fullName: !form.fullName,
                phone: !form.phone,
                cedula: !form.cedula,
                university: !form.university,
                specialty: !form.specialty,
                email: !form.email,
                password: !form.password
            };

            setErrors(newErrors);

            if (Object.values(newErrors).some(v => v)) {
                console.warn("Validation failed for Step 7");
                return
            }

            const registeredEmails = [
                "maria.gonzalez@talentomx.com",
                "carlos.rivera@talentomx.com",
                "ana.lopez@talentomx.com",
                "roberto.meza@talentomx.com",
                "sofia.castro@talentomx.com",
                "miguel.ruiz@talentomx.com",
                "lucia.mendez@talentomx.com",
                "fernando.soto@talentomx.com",
                "luis.torres@talentomx.com",
                "elena.ruiz@talentomx.com"
            ];

            if (registeredEmails.includes(form.email.toLowerCase())) {
                toast.error("Este correo ya está registrado. Por favor, inicia sesión.", {
                    description: "Accede con tu cuenta profesional verificada.",
                    duration: 5000,
                });
                setTimeout(() => {
                    window.location.href = "/registro";
                }, 2000);
                return;
            }
            setStep(1)
        }
        else if (step === 1) {
            setStep(2)
        }
        else if (step === 2) {
            setStep(3)
        }
        else if (step === 3) {
            toast.success("Pago y suscripción confirmada. ¡Bienvenido!")
            setStep(4)
        }
        else if (step === 4) {
            setStep(5)
        }
        else if (step === 5) {
            if (isRegistered) {
                toast.success("Perfil actualizado con éxito")
                setStep(0)
            } else {
                setStep(6)
            }
        }
        else if (step === 6) {
            toast.success("Registro finalizado. ¡Bienvenido!")
            localStorage.setItem("talento_profesional_registered", "true")
            localStorage.setItem("talento_user_role", "profesional")
            document.cookie = "talento_user_role=profesional; path=/; max-age=31536000";
            setIsRegistered(true)
            setStep(0)
        }
    }

    const handleBack = () => {
        if (isRegistered && (step === 4 || step === 5 || step === 7)) {
            setStep(0)
        }
        else if (step === 1) setStep(7)
        else if (step === 2) setStep(1)
        else if (step === 3) setStep(2)
        else if (step === 4) setStep(3)
        else if (step === 5) setStep(4)
        else if (step === 6) setStep(5)
        else {
            window.location.href = "/registro"
        }
    }

    const handleLogout = () => {
        const keysToRemove = [
            'talento_user_role',
            'talento_estudiante_registered',
            'talento_profesional_registered',
            'talento_empresas_registered',
            'talento_herramientas_registered'
        ]
        keysToRemove.forEach(key => localStorage.removeItem(key))
        document.cookie = "talento_user_role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
        toast.success("Has cerrado sesión correctamente")
        window.location.href = "/registro"
    }

    const handleWithdraw = () => {
        toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
            loading: 'Procesando solicitud de retiro...',
            success: 'Solicitud de retiro enviada correctamente. Recibirás tus fondos en 24-48 horas.',
            error: 'Hubo un error al procesar el retiro.',
        })
    }

    const handleConfig = () => {
        toast.info("Redirigiendo a los ajustes de tu cuenta...")
    }

    const handleEditProfile = () => {
        toast.info("Cargando editor de perfil...")
        setStep(4)
    }

    const handleSaveSchedule = () => {
        toast.success("¡Tus cambios han sido guardados! Tu perfil está actualizado.")
    }

    const handleVideoPresentation = () => {
        toast.info("Reproduciendo Video de presentación...")
    }

    const handleViewFullProfile = () => {
        toast.info("Cargando vista previa completa del perfil...")
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const handlePortfolioProject = (i: number) => {
        toast.info(`Abriendo proyecto ${i} del portafolio...`)
    }

    if (isChecking) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-background">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
                <p className="text-muted-foreground text-sm font-medium animate-pulse">Cargando tu panel profesional...</p>
            </div>
        )
    }

    return (
        <>
            {step > 0 && step !== 6 && appInstalled && (
                <div className="absolute top-8 left-0 w-full flex items-center justify-center pointer-events-none z-[100] px-4">
                    <div className="w-full max-w-6xl flex items-center justify-between pointer-events-auto">
                        <button
                            onClick={handleBack}
                            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-all group font-medium bg-black/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/5"
                        >
                            <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                            Atrás
                        </button>
                        <div className="flex gap-2">
                            {[7, 1, 2, 3, 4, 5].map((s) => (
                                <div
                                    key={s}
                                    className={`h-1.5 rounded-full transition-all duration-500 ${step === s
                                            ? "w-8 bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]"
                                            : "w-2 bg-white/10"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {(step === 7) && appInstalled && (
                <div className="flex min-h-screen flex-col items-center py-20 px-4 bg-background text-foreground animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className={`w-full max-w-6xl`}>
                        {step === 7 && (
                            <div className="w-full max-w-6xl grid lg:grid-cols-[1fr_400px] gap-12 items-start animate-in fade-in slide-in-from-right-4">
                                {/* Columna Izquierda: Formulario */}
                                <div className="space-y-8">
                                    <div className="flex gap-4 items-start mb-10">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary shrink-0 ring-1 ring-primary/20 shadow-lg shadow-primary/5">
                                            <GraduationCap className="h-7 w-7" />
                                        </div>
                                        <div>
                                            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">Registro de Profesional Experto</h1>
                                            <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                                                Adquiere tu Plan de Experto y empieza a recibir clientes de alto valor hoy mismo.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 sm:p-12 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />

                                        <div className="space-y-12">
                                            {/* SECCIÓN 1: INFORMACIÓN PROFESIONAL */}
                                            <div className="space-y-8">
                                                <h3 className="text-xl font-bold flex items-center gap-3 text-foreground/90">
                                                    <User className="h-6 w-6 text-primary" />
                                                    Información Personal
                                                </h3>

                                                <div className="grid gap-6 sm:grid-cols-2">
                                                    <div className="sm:col-span-2 space-y-2">
                                                        <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Nombre Completo</label>
                                                        <input
                                                            type="text"
                                                            placeholder="Ej. Dr. Roberto Meza"
                                                            value={form.fullName}
                                                            onChange={(e) => {
                                                                setForm({ ...form, fullName: e.target.value });
                                                                setErrors({ ...errors, fullName: false });
                                                            }}
                                                            className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none transition-colors ${errors.fullName ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                                        />
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Número de Teléfono</label>
                                                        <div className="flex gap-2">
                                                            <div className="relative group">
                                                                <select
                                                                    value={form.phonePrefix}
                                                                    onChange={(e) => setForm({ ...form, phonePrefix: e.target.value })}
                                                                    className="appearance-none rounded-2xl border border-white/5 bg-background/40 px-4 py-4 text-sm focus:border-primary/50 focus:outline-none cursor-pointer transition-all pr-10 shadow-inner"
                                                                >
                                                                    <option value="+52">🇲🇽 +52</option>
                                                                    <option value="+1">🇺🇸 +1</option>
                                                                </select>
                                                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none group-hover:text-primary transition-colors" />
                                                            </div>
                                                            <input
                                                                type="tel"
                                                                placeholder="961 123 4567"
                                                                value={form.phone}
                                                                onChange={(e) => {
                                                                    setForm({ ...form, phone: e.target.value });
                                                                    setErrors({ ...errors, phone: false });
                                                                }}
                                                                className={`w-full flex-1 rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none transition-colors ${errors.phone ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Cédula Profesional</label>
                                                        <input
                                                            type="text"
                                                            placeholder="Ej. 202100456"
                                                            value={form.cedula}
                                                            onChange={(e) => {
                                                                setForm({ ...form, cedula: e.target.value });
                                                                setErrors({ ...errors, cedula: false });
                                                            }}
                                                            className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none transition-colors ${errors.cedula ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                                        />
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Universidad de Egreso</label>
                                                        <div className="relative group">
                                                            <select
                                                                value={form.university}
                                                                onChange={(e) => {
                                                                    setForm({ ...form, university: e.target.value });
                                                                    setErrors({ ...errors, university: false });
                                                                }}
                                                                className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 appearance-none cursor-pointer transition-colors ${errors.university ? "border-red-500 bg-red-500/5 focus:border-red-500 focus:ring-red-500" : "border-white/10 focus:border-primary focus:ring-primary"}`}
                                                            >
                                                                <option value="" disabled>Selecciona tu universidad</option>
                                                                <option value="Universidad Autónoma de Chiapas">Universidad Autónoma de Chiapas</option>
                                                                <option value="Universidad de Ciencias y Artes de Chiapas">Universidad de Ciencias y Artes de Chiapas</option>
                                                                <option value="Instituto Tecnológico de Tuxtla Gutiérrez">Instituto Tecnológico de Tuxtla Gutiérrez</option>
                                                                <option value="Universidad Politécnica de Chiapas">Universidad Politécnica de Chiapas</option>
                                                                <option value="Universidad Pedagógica Nacional">Universidad Pedagógica Nacional</option>
                                                            </select>
                                                            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none group-hover:text-primary transition-colors" />
                                                        </div>
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Área de Especialidad</label>
                                                        <input
                                                            type="text"
                                                            placeholder="Selecciona tu especialidad"
                                                            value={form.specialty}
                                                            onChange={(e) => {
                                                                setForm({ ...form, specialty: e.target.value });
                                                                setErrors({ ...errors, specialty: false });
                                                            }}
                                                            className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 appearance-none cursor-pointer transition-colors ${errors.specialty ? "border-red-500 bg-red-500/5 focus:border-red-500 focus:ring-red-500" : "border-white/10 focus:border-primary focus:ring-primary"}`}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* SECCIÓN 2: CREDENCIALES DE ACCESO */}
                                            <div className="space-y-8 relative">
                                                <div className="absolute -left-12 -right-12 h-px bg-white/5" />
                                                <h3 className="text-xl font-bold flex items-center gap-3 text-foreground/90 pt-8">
                                                    <Lock className="h-6 w-6 text-primary" />
                                                    Credenciales de acceso
                                                </h3>

                                                <div className="grid gap-6 sm:grid-cols-2">
                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Correo Electrónico</label>
                                                        <input
                                                            type="email"
                                                            placeholder="profesional@ejemplo.com"
                                                            value={form.email}
                                                            onChange={(e) => {
                                                                setForm({ ...form, email: e.target.value });
                                                                setErrors({ ...errors, email: false });
                                                            }}
                                                            className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none transition-colors ${errors.email ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Contraseña</label>
                                                        <div className="relative group">
                                                            <input
                                                                type={showPassword ? "text" : "password"}
                                                                placeholder="Crea una contraseña segura"
                                                                value={form.password}
                                                                onChange={(e) => {
                                                                    setForm({ ...form, password: e.target.value });
                                                                    setErrors({ ...errors, password: false });
                                                                }}
                                                                className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none pr-10 transition-colors ${errors.password ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={() => setShowPassword(!showPassword)}
                                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors p-2"
                                                            >
                                                                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-start gap-4 p-6 rounded-[2rem] bg-amber-500/5 border border-amber-500/20 shadow-xl shadow-black/5 animate-in slide-in-from-top-4 duration-700">
                                                    <AlertCircle className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
                                                    <div className="space-y-1">
                                                        <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em] mb-1">Guarda tus credenciales</p>
                                                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                                                            Tu <span className="text-foreground font-bold underline decoration-primary/30">Correo Electrónico</span> y <span className="text-foreground font-bold underline decoration-primary/30">Contraseña</span> son tus llaves de acceso. ¡Anótalas y no las olvides!
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="pt-6 flex flex-col gap-4">
                                                    {Object.values(errors).some(v => v) && (
                                                        <div className="flex items-center gap-2 text-red-500 bg-red-500/10 p-3 rounded-xl border border-red-500/20 text-xs font-bold animate-in fade-in slide-in-from-top-2">
                                                            <AlertCircle className="h-4 w-4" />
                                                            Por favor completa todos los campos marcados en rojo
                                                        </div>
                                                    )}
                                                    <Button
                                                        onClick={handleNext}
                                                        className="w-full rounded-2xl bg-primary py-8 text-base font-bold shadow-2xl shadow-primary/20 hover:scale-[1.01] transition-all active:scale-95 group"
                                                    >
                                                        Continuar Registro <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                                    </Button>
                                                </div>                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Columna Derecha: Sidebar Resumen */}
                                <div className="sticky top-24 space-y-6">
                                    <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16" />

                                        <h3 className="text-xl font-bold mb-8 text-foreground/90">Resumen de Subscripcion</h3>

                                        <div className="space-y-6 mb-8">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="font-bold text-lg">Plan de Experto</p>
                                                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Renovación automática (Mensual)</p>
                                                </div>
                                                <p className="text-2xl font-black text-primary">$1,000</p>
                                            </div>

                                            <ul className="space-y-5">
                                                {[
                                                    "Acceso prioritario a clientes",
                                                    "Insignia de Profesional Verificado",
                                                    "Soporte 24/7 dedicado",
                                                    "Auditorías de calidad certificadas"
                                                ].map((benefit, i) => (
                                                    <li key={i} className="flex items-center gap-4 text-sm text-muted-foreground/80 group">
                                                        <div className="h-6 w-6 rounded-full bg-success/10 border border-success/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                                                            <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                                                        </div>
                                                        {benefit}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="pt-8 border-t border-white/5">
                                            <div className="flex justify-between items-end mb-8">
                                                <p className="text-xl font-bold text-primary">Total Mensual:</p>
                                                <p className="text-3xl font-black text-primary">$1,000 <span className="text-xs font-bold opacity-70">MXN</span></p>
                                            </div>

                                            <div className="flex items-start gap-4 p-5 rounded-2xl bg-primary/5 border border-primary/20 shadow-md">
                                                <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                                <p className="text-[11px] text-primary/70 leading-relaxed italic font-medium">
                                                    Cuentas con garantía de 7 días. Cancela en cualquier momento sin compromisos a largo plazo.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            )}

            {step === 1 && (
                <div className="flex min-h-screen items-center justify-center py-24 px-4 bg-background animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="w-full max-w-6xl grid lg:grid-cols-[1fr_400px] gap-12 items-start">
                        {/* Columna Izquierda: KYC */}
                        <div className="space-y-8">
                            <div className="flex gap-4 items-start mb-10">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary shrink-0 ring-1 ring-primary/20 shadow-lg shadow-primary/5">
                                    <FileCheck className="h-7 w-7" />
                                </div>
                                <div>
                                    <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">Validación de Identidad</h1>
                                    <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                                        Para garantizar la confianza de la comunidad, validamos tu historial profesional.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 sm:p-12 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
                                <div className="space-y-10">
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Tus documentos están seguros y encriptados bajo protocolos bancarios. Solo un equipo certificado revisará esta información.
                                    </p>

                                    <div className="space-y-6">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Identificación Oficial (INE / Pasaporte)</label>
                                            <div className="border-2 border-dashed border-white/10 hover:border-primary/50 transition-all rounded-[2rem] p-10 flex flex-col items-center justify-center text-center cursor-pointer bg-black/20 group/upload relative overflow-hidden">
                                                <div className="absolute inset-0 bg-primary/0 group-hover/upload:bg-primary/5 transition-colors" />
                                                <UploadCloud className="h-12 w-12 text-muted-foreground mb-4 group-hover/upload:text-primary group-hover/upload:scale-110 transition-all duration-500" />
                                                <p className="text-base font-bold text-foreground/90">Sube el frente y reverso de tu ID</p>
                                                <p className="text-xs text-muted-foreground mt-2 font-medium">Formatos: JPG, PNG o PDF (Max. 5MB)</p>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Certificado o Título Profesional</label>
                                            <div className="border-2 border-dashed border-white/10 hover:border-primary/50 transition-all rounded-[2rem] p-10 flex flex-col items-center justify-center text-center cursor-pointer bg-black/20 group/upload relative overflow-hidden">
                                                <div className="absolute inset-0 bg-primary/0 group-hover/upload:bg-primary/5 transition-colors" />
                                                <UploadCloud className="h-12 w-12 text-muted-foreground mb-4 group-hover/upload:text-primary group-hover/upload:scale-110 transition-all duration-500" />
                                                <p className="text-base font-bold text-foreground/90">Sube tu comprobante de estudios</p>
                                                <p className="text-xs text-muted-foreground mt-2 font-medium">Documento que avale tu especialidad técnica o académica</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-6">
                                        <Button
                                            onClick={handleNext}
                                            className="w-full rounded-2xl bg-primary py-8 text-base font-bold shadow-2xl shadow-primary/20 hover:scale-[1.01] transition-all active:scale-95 group"
                                        >
                                            Enviar Documentación <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="sticky top-24 space-y-6">
                            <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
                                <h3 className="text-xl font-bold mb-8 text-foreground/90">Seguridad</h3>

                                <div className="space-y-6">
                                    {[
                                        {
                                            icon: ShieldCheck,
                                            title: "Encriptación Bancaria",
                                            desc: "Tus datos viajan 100% encriptados."
                                        },
                                        {
                                            icon: Lock,
                                            title: "Privacidad Total",
                                            desc: "Nunca compartimos tus documentos."
                                        }
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                                <item.icon className="h-5 w-5 text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold">{item.title}</p>
                                                <p className="text-[11px] text-muted-foreground mt-1">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-8 pt-8 border-t border-white/5">
                                    <div className="p-5 rounded-2xl bg-success/5 border border-success/20">
                                        <p className="text-[11px] text-success font-medium leading-relaxed italic">
                                            "La validación manual garantiza que solo expertos calificados formen parte de nuestra red."
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="flex min-h-screen items-center justify-center py-24 px-4 bg-background animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="w-full max-w-6xl grid lg:grid-cols-[1fr_400px] gap-12 items-start">
                        {/* Columna Izquierda: Tarjeta */}
                        <div className="space-y-8">
                            <div className="flex gap-4 items-start mb-10">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary shrink-0 ring-1 ring-primary/20 shadow-lg shadow-primary/5">
                                    <CreditCard className="h-7 w-7" />
                                </div>
                                <div>
                                    <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">Configura tu pago</h1>
                                    <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                                        Asocia una tarjeta para el cargo único de validación y tu suscripción activa.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 sm:p-12 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
                                <div className="space-y-8">
                                    <h3 className="text-xl font-bold flex items-center gap-3 text-foreground/90">
                                        <Lock className="h-6 w-6 text-primary" />
                                        Información de Pago
                                    </h3>

                                    <div className="grid gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Número de Tarjeta</label>
                                            <div className="relative group">
                                                <input
                                                    type="text"
                                                    maxLength={19}
                                                    placeholder="0000 0000 0000 0000"
                                                    value={form.cardNumber}
                                                    onChange={(e) => {
                                                        const formatted = e.target.value.replace(/\D/g, '').match(/.{1,4}/g)?.join(' ') || '';
                                                        setForm({ ...form, cardNumber: formatted.substring(0, 19) });
                                                    }}
                                                    className="w-full rounded-2xl border border-white/5 bg-background/40 px-5 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-primary/5 pr-14"
                                                />
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1">
                                                    <div className="h-6 w-8 rounded bg-white/10" />
                                                    <div className="h-6 w-8 rounded bg-white/10" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Nombre en la tarjeta</label>
                                            <input
                                                type="text"
                                                maxLength={50}
                                                placeholder="EJ. JUAN PEREZ"
                                                value={form.cardName}
                                                onChange={(e) => setForm({ ...form, cardName: e.target.value.toUpperCase() })}
                                                className="w-full rounded-2xl border border-white/5 bg-background/40 px-5 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-primary/5"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Expiración (MM/AA)</label>
                                                <input
                                                    type="text"
                                                    maxLength={5}
                                                    placeholder="MM/AA"
                                                    value={form.cardExpiry}
                                                    onChange={(e) => {
                                                        const clean = e.target.value.replace(/\D/g, '');
                                                        let formatted = clean;
                                                        if (clean.length > 2) formatted = clean.substring(0, 2) + '/' + clean.substring(2, 4);
                                                        setForm({ ...form, cardExpiry: formatted });
                                                    }}
                                                    className="w-full rounded-2xl border border-white/5 bg-background/40 px-5 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-primary/5"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">CVV</label>
                                                <input
                                                    type="password"
                                                    placeholder="123"
                                                    maxLength={4}
                                                    value={form.cardCvv}
                                                    onChange={(e) => setForm({ ...form, cardCvv: e.target.value })}
                                                    className="w-full rounded-2xl border border-white/5 bg-background/40 px-5 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-primary/5"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-6">
                                        <Button
                                            onClick={handleNext}
                                            disabled={!form.cardNumber || !form.cardName || !form.cardExpiry || !form.cardCvv}
                                            className="w-full rounded-2xl bg-primary py-8 text-base font-bold shadow-2xl shadow-primary/20 hover:scale-[1.01] transition-all active:scale-95 group"
                                        >
                                            Revisar y Confirmar <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-center gap-6 opacity-30">
                                <div className="h-8 w-12 bg-white/20 rounded-md" />
                                <div className="h-8 w-12 bg-white/20 rounded-md" />
                                <div className="h-8 w-12 bg-white/20 rounded-md" />
                                <div className="h-8 w-12 bg-white/20 rounded-md" />
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="sticky top-24 space-y-6">
                            <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
                                <h3 className="text-xl font-bold mb-8 text-foreground/90">Resumen del Pago</h3>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-muted-foreground">Plan Experto (Mes 1)</span>
                                        <span className="font-bold">$1,000</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-muted-foreground">Cargo de Validación</span>
                                        <span className="font-bold text-success">Gratis</span>
                                    </div>
                                    <div className="h-px bg-white/5 my-4" />
                                    <div className="flex justify-between items-end">
                                        <p className="text-lg font-bold text-primary">Total a pagar:</p>
                                        <p className="text-2xl font-black text-primary">$1,000 <span className="text-[10px] opacity-70">MXN</span></p>
                                    </div>
                                </div>

                                <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/10 mb-6">
                                    <div className="flex items-center gap-3 mb-2">
                                        <ShieldCheck className="h-4 w-4 text-amber-500" />
                                        <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Pago Seguro</span>
                                    </div>
                                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                                        Tus datos financieros están encriptados y procesados de manera segura.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="flex min-h-screen items-center justify-center py-24 px-4 bg-background animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="w-full max-w-6xl grid lg:grid-cols-[1fr_400px] gap-12 items-start">
                        {/* Columna Izquierda: Términos */}
                        <div className="space-y-8">
                            <div className="flex gap-4 items-start mb-10">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary shrink-0 ring-1 ring-primary/20 shadow-lg shadow-primary/5">
                                    <ShieldCheck className="h-7 w-7" />
                                </div>
                                <div>
                                    <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">Confirmación Final</h1>
                                    <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                                        Revisa los términos del plan y confirma tu suscripción para activar tu panel.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 sm:p-12 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
                                <div className="space-y-8">
                                    <h2 className="text-xl font-bold text-foreground/90">Acuerdos de Calidad Profesional</h2>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Al unirte como "Profesional Avanzado", te comprometes a mantener los más altos estándares de calidad y ética en cada sesión ofrecida en TalentoMX.
                                    </p>

                                    <div className="bg-background/40 border border-white/5 rounded-2xl p-8 space-y-6">
                                        {[
                                            {
                                                icon: CheckCircle2,
                                                text: "Mantendré mi perfil actualizado con información verídica y comprobable.",
                                                color: "text-primary"
                                            },
                                            {
                                                icon: CheckCircle2,
                                                text: "Acepto auditorías aleatorias de mis sesiones para validar la satisfacción del cliente.",
                                                color: "text-primary"
                                            },
                                            {
                                                icon: AlertCircle,
                                                text: "El incumplimiento de normativas puede resultar en la suspensión permanente de la cuenta.",
                                                color: "text-amber-500"
                                            }
                                        ].map((item, i) => (
                                            <div key={i} className="flex gap-4 items-start group">
                                                <item.icon className={`h-5 w-5 shrink-0 mt-0.5 ${item.color}`} />
                                                <p className="text-sm text-foreground/70 leading-relaxed group-hover:text-foreground transition-colors">{item.text}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <label className="flex items-start gap-4 cursor-pointer p-6 rounded-2xl border border-primary/20 bg-primary/5 hover:bg-primary/10 transition-all group">
                                        <div className="relative flex items-center">
                                            <input
                                                type="checkbox"
                                                checked={acceptedTerms}
                                                onChange={(e) => setAcceptedTerms(e.target.checked)}
                                                className="h-6 w-6 rounded-md border-white/20 bg-background text-primary focus:ring-primary focus:ring-offset-0 transition-all cursor-pointer"
                                            />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-primary group-hover:underline">Acepto los Términos de Servicio Profesional</p>
                                            <p className="text-[11px] text-muted-foreground mt-1">Autorizo el cargo de $1,000 MXN para la activación de mi perfil experto.</p>
                                        </div>
                                    </label>

                                    <div className="pt-6">
                                        <Button
                                            onClick={handleNext}
                                            disabled={!acceptedTerms}
                                            className="w-full rounded-2xl bg-primary py-8 text-base font-bold shadow-2xl shadow-primary/20 hover:scale-[1.01] transition-all disabled:opacity-30 disabled:hover:scale-100 group"
                                        >
                                            Pagar Suscripción ($1,000) <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Recap */}
                        <div className="sticky top-24">
                            <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
                                <h3 className="text-xl font-bold mb-8 text-foreground/90">Resumen Final</h3>

                                <div className="space-y-6 mb-8">
                                    <div className="flex justify-between items-start">
                                        <p className="font-bold">Plan de Experto</p>
                                        <p className="font-black text-primary">$1,000</p>
                                    </div>
                                    <ul className="space-y-4">
                                        {[
                                            "Insignia de Verificación",
                                            "Prioridad en resultados",
                                            "Soporte 24/7"
                                        ].map((b, i) => (
                                            <li key={i} className="flex items-center gap-3 text-[13px] text-muted-foreground">
                                                <CheckCircle2 className="h-4 w-4 text-success" />
                                                {b}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="h-px bg-white/5" />
                                    <div className="flex justify-between items-end">
                                        <p className="text-primary font-bold">Total a facturar:</p>
                                        <p className="text-2xl font-black text-primary">$1,000 <span className="text-[10px]">MXN</span></p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 p-5 rounded-2xl bg-primary/10 border border-primary/20">
                                    <Zap className="h-5 w-5 text-primary shrink-0" />
                                    <p className="text-[11px] text-primary/80 leading-relaxed font-semibold italic">
                                        ¡Tu perfil se activará inmediatamente después de procesar el pago!
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {step === 4 && (
                <div className="flex min-h-screen items-center justify-center py-24 px-4 bg-background animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="w-full max-w-6xl grid lg:grid-cols-[1fr_400px] gap-12 items-start">
                        {/* Columna Izquierda: Perfil */}
                        <div className="space-y-8">
                            <div className="flex gap-4 items-start mb-10">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary shrink-0 ring-1 ring-primary/20 shadow-lg shadow-primary/5">
                                    <Briefcase className="h-7 w-7" />
                                </div>
                                <div>
                                    <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">Perfil Público</h1>
                                    <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                                        Esta es la información que verán los clientes al buscarte en la plataforma.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 sm:p-12 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
                                <div className="space-y-8">
                                    <h3 className="text-xl font-bold flex items-center gap-3 text-foreground/90">
                                        <Award className="h-6 w-6 text-primary" />
                                        Tu Especialidad Profesional
                                    </h3>

                                    <div className="grid gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Tu Especialidad Principal</label>
                                            <input
                                                type="text"
                                                placeholder="Ej. Abogado Corporativo, Nutriólogo Deportivo..."
                                                value={form.specialty}
                                                onChange={(e) => {
                                                    setForm({ ...form, specialty: e.target.value });
                                                    setErrors({ ...errors, specialty: false });
                                                }}
                                                className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 appearance-none cursor-pointer transition-colors ${errors.specialty ? "border-red-500 bg-red-500/5 focus:border-red-500 focus:ring-red-500" : "border-white/10 focus:border-primary focus:ring-primary"}`}
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Sobre Ti (Biografía)</label>
                                            <textarea
                                                rows={5}
                                                placeholder="Describe tu experiencia, certificaciones y cómo puedes ayudar a tus clientes..."
                                                value={form.about}
                                                onChange={(e) => setForm({ ...form, about: e.target.value })}
                                                className="w-full rounded-2xl border border-white/5 bg-background/40 px-5 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-primary/5 resize-none font-sans leading-relaxed"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Tarifa Sugerida (Créditos por sesión)</label>
                                            <div className="relative group">
                                                <input
                                                    type="number"
                                                    placeholder="Ej. 150"
                                                    value={form.price}
                                                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                                                    className="w-full rounded-2xl border border-white/5 bg-background/40 px-5 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-primary/5 pl-14"
                                                />
                                                <Coins className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-500 group-focus-within:scale-110 transition-transform" />
                                            </div>
                                        </div>

                                        {/* Foto de Perfil */}
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Foto de Perfil</label>
                                            <div className="flex items-center gap-6 p-4 rounded-2xl bg-black/20 border border-white/5">
                                                <div className="h-20 w-20 rounded-2xl bg-card border border-white/5 flex items-center justify-center overflow-hidden shrink-0 shadow-lg">
                                                    {form.profilePhoto ? (
                                                        <img src={form.profilePhoto} alt="Preview" className="h-full w-full object-cover" />
                                                    ) : (
                                                        <Camera className="h-8 w-8 text-muted-foreground/30" />
                                                    )}
                                                </div>
                                                <div className="flex-1">
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        className="w-full gap-2 bg-background/50 border-dashed border-white/20 hover:border-primary/50 hover:bg-primary/5 mb-2"
                                                        onClick={() => document.getElementById('profile-upload')?.click()}
                                                    >
                                                        <UploadCloud className="h-4 w-4" /> Subir Foto
                                                    </Button>
                                                    <input
                                                        id="profile-upload"
                                                        type="file"
                                                        accept="image/*"
                                                        className="hidden"
                                                        onChange={(e) => {
                                                            const file = e.target.files?.[0]
                                                            if (file) {
                                                                const reader = new FileReader()
                                                                reader.onload = (event) => {
                                                                    const base64 = event.target?.result as string
                                                                    setForm({ ...form, profilePhoto: base64 })
                                                                }
                                                                reader.readAsDataURL(file)
                                                            }
                                                        }}
                                                    />
                                                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-[0.1em] opacity-60">Foto profesional (JPG/PNG)</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Video de Presentación */}
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Video de Presentación (YouTube / Loom)</label>
                                            <div className="relative group">
                                                <input
                                                    type="text"
                                                    placeholder="Link de tu video..."
                                                    value={form.videoUrl}
                                                    onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                                                    className="w-full rounded-2xl border border-white/5 bg-background/40 px-5 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-primary/5 pl-14"
                                                />
                                                <Play className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-primary group-focus-within:scale-110 transition-transform" />
                                            </div>
                                        </div>

                                        {/* Portafolio */}
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Portafolio (3 Imágenes de tus trabajos)</label>
                                            <div className="grid grid-cols-3 gap-4">
                                                {[0, 1, 2].map((i) => (
                                                    <div key={i} className="aspect-square rounded-2xl bg-black/20 border border-white/5 flex items-center justify-center overflow-hidden relative group cursor-pointer hover:border-primary/30 transition-all"
                                                        onClick={() => document.getElementById(`portfolio-upload-${i}`)?.click()}
                                                    >
                                                        {form.portfolioImages?.[i] ? (
                                                            <img src={form.portfolioImages[i]} alt={`Project ${i + 1}`} className="h-full w-full object-cover" />
                                                        ) : (
                                                            <div className="flex flex-col items-center gap-2">
                                                                <UploadCloud className="h-6 w-6 text-muted-foreground/20 group-hover:text-primary/40 transition-colors" />
                                                                <span className="text-[8px] font-black text-muted-foreground/30 uppercase tracking-widest">Subir</span>
                                                            </div>
                                                        )}
                                                        <input
                                                            id={`portfolio-upload-${i}`}
                                                            type="file"
                                                            accept="image/*"
                                                            className="hidden"
                                                            onChange={(e) => {
                                                                const file = e.target.files?.[0]
                                                                if (file) {
                                                                    const reader = new FileReader()
                                                                    reader.onload = (event) => {
                                                                        const base64 = event.target?.result as string
                                                                        const newImages = [...(form.portfolioImages || ["", "", ""])]
                                                                        newImages[i] = base64
                                                                        setForm({ ...form, portfolioImages: newImages })
                                                                    }
                                                                    reader.readAsDataURL(file)
                                                                }
                                                            }}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Nuevos campos dinámicos */}
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Habilidades (separadas por coma)</label>
                                            <input
                                                type="text"
                                                placeholder="Ej. Liderazgo, Estrategia, Gestión..."
                                                value={form.skills}
                                                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                                                className="w-full rounded-xl border border-white/5 bg-background/40 px-4 py-3 text-sm focus:border-primary/50 focus:outline-none transition-all shadow-inner"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Experiencia Destacada (Texto)</label>
                                            <textarea
                                                rows={4}
                                                placeholder="Describe tu experiencia laboral..."
                                                value={form.experienceText}
                                                onChange={(e) => setForm({ ...form, experienceText: e.target.value })}
                                                className="w-full rounded-2xl border border-white/5 bg-background/40 px-5 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all shadow-inner resize-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-6">
                                        <Button
                                            size="lg"
                                            className="w-full rounded-2xl bg-primary py-8 text-base font-bold shadow-2xl shadow-primary/20 hover:scale-[1.01] transition-all active:scale-95 group"
                                            disabled={!form.specialty || !form.about || !form.price}
                                            onClick={handleNext}
                                        >
                                            Guardar y Continuar <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Recap */}
                        <div className="sticky top-24">
                            <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
                                <h3 className="text-xl font-bold mb-8 text-foreground/90">Consejo de Perfil</h3>

                                <div className="space-y-6">
                                    <div className="p-6 rounded-3xl bg-primary/5 border border-primary/20 text-center">
                                        <p className="text-sm font-bold text-primary mb-2">¡Haz que destaque!</p>
                                        <p className="text-xs text-muted-foreground leading-relaxed">
                                            Un perfil detallado incrementa tus posibilidades de ser elegido en un <strong className="text-foreground">200%</strong>. No olvides mencionar tus logros.
                                        </p>
                                    </div>

                                    <div className="space-y-3">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 px-2">Checklist de éxito</p>
                                        <ul className="space-y-3">
                                            {[
                                                "Especialidad clara",
                                                "Bios de +250 caracteres",
                                                "Tarifa competitiva"
                                            ].map((check, i) => (
                                                <li key={i} className="flex items-center gap-3 text-xs text-muted-foreground px-2">
                                                    <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_5px_rgba(var(--primary),0.8)]" />
                                                    {check}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {step === 5 && (
                <div className="flex min-h-screen items-center justify-center py-24 px-4 bg-background animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="w-full max-w-6xl grid lg:grid-cols-[1fr_400px] gap-12 items-start">
                        {/* Columna Izquierda: Disponibilidad */}
                        <div className="space-y-8">
                            <div className="flex gap-4 items-start mb-10">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10 text-success shrink-0 ring-1 ring-success/20 shadow-lg shadow-success/5">
                                    <Calendar className="h-7 w-7" />
                                </div>
                                <div>
                                    <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">Tu Disponibilidad</h1>
                                    <p className="text-muted-foreground text-sm mt-1 leading-relaxed">
                                        Define tus horarios para que los clientes puedan agendar sesiones contigo.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 sm:p-12 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
                                <div className="space-y-10">
                                    <div className="space-y-6">
                                        <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1">Días de Atención</label>
                                        <div className="flex flex-wrap gap-3">
                                            {["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"].map((day) => (
                                                <button
                                                    key={day}
                                                    onClick={() => {
                                                        const newDays = form.days.includes(day)
                                                            ? form.days.filter(d => d !== day)
                                                            : [...form.days, day]
                                                        setForm({ ...form, days: newDays })
                                                    }}
                                                    className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all border ${form.days.includes(day)
                                                            ? "bg-primary/20 border-primary text-primary shadow-lg shadow-primary/10"
                                                            : "bg-background/40 border-white/5 text-muted-foreground hover:border-white/10"
                                                        }`}
                                                >
                                                    {day}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="grid gap-8 sm:grid-cols-2 pt-8 border-t border-white/5">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1 flex items-center gap-2">
                                                <Clock className="h-3 w-3 text-primary" /> Hora de Inicio
                                            </label>
                                            <input
                                                type="time" value={form.timeStart.split(' ')[0]}
                                                onChange={(e) => setForm({ ...form, timeStart: e.target.value })}
                                                className="w-full rounded-2xl border border-white/5 bg-background/40 px-5 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-primary/5"
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/70 ml-1 flex items-center gap-2">
                                                <Clock className="h-3 w-3 text-primary" /> Hora de Cierre
                                            </label>
                                            <input
                                                type="time" value={form.timeEnd.split(' ')[0]}
                                                onChange={(e) => setForm({ ...form, timeEnd: e.target.value })}
                                                className="w-full rounded-2xl border border-white/5 bg-background/40 px-5 py-4 text-sm focus:border-primary/50 focus:outline-none transition-all shadow-inner focus:ring-4 focus:ring-primary/5"
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-6">
                                        <Button
                                            size="lg"
                                            className="w-full rounded-2xl bg-primary py-8 text-base font-bold shadow-2xl shadow-primary/20 hover:scale-[1.01] transition-all active:scale-95 group"
                                            disabled={form.days.length === 0}
                                            onClick={handleNext}
                                        >
                                            Finalizar Configuración <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Recap */}
                        <div className="sticky top-24">
                            <div className="rounded-[2.5rem] border border-white/5 bg-card/40 p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
                                <h3 className="text-xl font-bold mb-8 text-foreground/90">Resumen del Horario</h3>
                                <div className="space-y-6">
                                    <div className="space-y-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Días activos:</span>
                                            <span className="font-bold text-primary">{form.days.length}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Jornada:</span>
                                            <span className="font-bold text-primary">{form.timeStart} - {form.timeEnd}</span>
                                        </div>
                                    </div>
                                    <div className="p-5 rounded-3xl bg-success/5 border border-success/10">
                                        <p className="text-[11px] text-success/80 leading-relaxed font-medium">
                                            Podrás ajustar estos horarios en cualquier momento desde tu panel de control.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}


            {step === 6 && appInstalled && (
                <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 bg-background animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="w-full max-w-xl bg-card border border-white/5 p-10 rounded-[3rem] shadow-2xl text-center relative overflow-hidden group">
                        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors" />

                        <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 text-primary mb-8 animate-bounce">
                            <ShieldCheck className="h-10 w-10" />
                        </div>

                        <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6 leading-tight">
                            ¡Información recibida <br />
                            <span className="text-primary italic">con éxito!</span>
                        </h2>

                        <div className="space-y-6 text-muted-foreground leading-relaxed mb-10">
                            <p className="text-lg">
                                Ahora nuestro equipo de moderación <span className="text-foreground font-semibold">validará tu perfil profesional</span> para garantizar la calidad en la plataforma.
                            </p>

                            <div className="bg-success/5 border border-success/20 rounded-2xl p-6 flex items-start gap-4 text-left">
                                <div className="h-10 w-10 rounded-full bg-success/20 flex items-center justify-center text-success shrink-0">
                                    <Smartphone className="h-5 w-5" />
                                </div>
                                <p className="text-sm">
                                    <strong className="text-success block mb-1">Aviso por WhatsApp</strong>
                                    Te enviaremos un mensaje lo más pronto posible a tu número registrado para confirmarte la activación de tu perfil.
                                </p>
                            </div>
                        </div>

                        <Button size="lg" className="w-full text-lg rounded-2xl py-7 shadow-xl shadow-primary/20 group" onClick={handleNext}>
                            Entendido, ir al Dashboard <ChevronRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>

                        <p className="mt-6 text-xs text-muted-foreground uppercase tracking-widest font-bold opacity-50">
                            Tiempo estimado de respuesta: &lt; 24 horas
                        </p>
                    </div>
                </div>
            )}

            {step === 0 && (
                <>
                    <Navbar />
                    <main className="min-h-screen pb-20">
                        <div className="mx-auto max-w-[1600px] px-4 py-8 lg:px-8">
                            {/* Header */}
                            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <h1 className="font-display text-2xl font-bold text-foreground">
                                        Mi Panel Profesional
                                    </h1>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Bienvenido de vuelta -{" "}
                                        <span className="font-medium text-primary">{form.specialty || "Profesional"}</span>
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="sm" className="gap-2 bg-transparent" asChild>
                                        <Link href="/">
                                            <Home className="h-4 w-4" />
                                            Inicio
                                        </Link>
                                    </Button>

                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="flex gap-6 border-b border-border/50 mb-8 overflow-x-auto">
                                <button
                                    onClick={() => setActiveTab("resumen")}
                                    className={`pb-4 px-2 font-medium text-sm whitespace-nowrap transition-colors relative ${activeTab === 'resumen' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                                >
                                    Resumen del negocio
                                    {activeTab === 'resumen' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-t-full" />}
                                </button>
                                <button
                                    onClick={() => setActiveTab("perfil")}
                                    className={`pb-4 px-2 font-medium text-sm whitespace-nowrap transition-colors relative ${activeTab === 'perfil' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                                >
                                    Mi Perfil Público
                                    {activeTab === 'perfil' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-t-full" />}
                                </button>
                            </div>

                            <div className="flex flex-col gap-6">
                                {activeTab === "resumen" && (
                                    <>
                                        {/* Stats */}
                                        <div className="grid gap-4 sm:grid-cols-4">
                                            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                                                    <Coins className="h-6 w-6 text-primary" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Creditos ganados</p>
                                                    <p className="font-display text-2xl font-bold text-foreground">340</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                                                    <TrendingUp className="h-6 w-6 text-success" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Ganancias</p>
                                                    <p className="font-display text-2xl font-bold text-foreground">$23,800</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100">
                                                    <Star className="h-6 w-6 text-amber-600" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Rating</p>
                                                    <p className="font-display text-2xl font-bold text-foreground">4.9</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                                                    <Calendar className="h-6 w-6 text-primary" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-muted-foreground">Sesiones</p>
                                                    <p className="font-display text-2xl font-bold text-foreground">68</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Chart */}
                                        <div className="rounded-2xl border border-border bg-card p-6">
                                            <div className="mb-6 flex items-center justify-between">
                                                <h2 className="font-display text-lg font-bold text-foreground">Ganancias mensuales</h2>
                                                <Button size="sm" className="gap-2" onClick={handleWithdraw}><Wallet className="h-4 w-4" /> Retirar fondos</Button>
                                            </div>
                                            <div className="flex items-end gap-3">
                                                {proEarnings.map((earning) => {
                                                    const maxAmount = Math.max(...proEarnings.map((e) => e.amount))
                                                    const height = (earning.amount / maxAmount) * 160
                                                    return (
                                                        <div key={earning.month} className="flex flex-1 flex-col items-center gap-2">
                                                            <span className="text-xs font-medium text-foreground">${(earning.amount / 1000).toFixed(1)}k</span>
                                                            <div className="w-full rounded-t-lg bg-primary/80 transition-all hover:bg-primary" style={{ height: `${height}px` }} />
                                                            <span className="text-xs text-muted-foreground">{earning.month}</span>
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    </>
                                )}

                                {activeTab === "perfil" && (
                                    <div className="max-w-[1400px] mx-auto w-full animate-in fade-in duration-500">
                                        <div className="relative rounded-3xl bg-card border border-border overflow-hidden mb-16 shadow-xl shadow-black/5">
                                            <div className="h-32 sm:h-48 w-full bg-gradient-to-r from-primary/20 via-primary/5 to-transparent absolute top-0 left-0" />
                                            <div className="relative z-10 px-6 pb-6 pt-16 sm:px-10 sm:pb-10 sm:pt-24 flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-end">
                                                <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-gradient-to-br from-muted to-muted/50 border-4 border-card flex items-center justify-center shrink-0 shadow-2xl relative overflow-hidden group cursor-pointer ring-1 ring-border/50"
                                                    onClick={() => setStep(4)}
                                                >
                                                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                                                        <ImageIcon className="h-6 w-6 text-white mb-1" />
                                                        <span className="text-xs text-white font-medium">Cambiar</span>
                                                    </div>
                                                    <div className="text-center text-muted-foreground group-hover:scale-95 transition-transform duration-300 w-full h-full">
                                                        {form.profilePhoto ? (
                                                            <img src={form.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                                                        ) : (
                                                            <div className="flex flex-col items-center justify-center w-full h-full">
                                                                <User className="h-10 w-10 mx-auto mb-1 opacity-40" />
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex-1 space-y-4 pt-1 w-full">
                                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                        <div>
                                                            <div className="flex items-center gap-3 mb-1.5">
                                                                <h2 className="text-3xl font-display font-bold">{form.fullName || "Tu Nombre"}</h2>
                                                                <div className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500/20 to-amber-500/5 border border-amber-500/20 text-amber-500 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                                                                    <Award className="h-4 w-4" /> Elite
                                                                </div>
                                                            </div>
                                                            <p className="text-lg text-muted-foreground font-medium">{form.specialty || "Profesional Independiente"}</p>
                                                        </div>
                                                        <Button className="gap-2 shadow-lg hover:shadow-xl transition-all w-full sm:w-auto" onClick={handleEditProfile}>Editar Perfil</Button>
                                                    </div>

                                                    <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-foreground/80 bg-background/50 p-4 rounded-2xl border border-white/5 inline-flex backdrop-blur-sm">
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex items-center justify-center bg-amber-500/10 rounded-full w-8 h-8">
                                                                <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                                                            </div>
                                                            <div>
                                                                <span className="font-bold block leading-none">{form.reviews.length > 0 ? (form.reviews.reduce((acc: any, r: any) => acc + r.rating, 0) / form.reviews.length).toFixed(1) : "0.0"}</span>
                                                                <span className="text-muted-foreground text-[10px] uppercase tracking-wider font-semibold">{form.reviews.length} Reseñas</span>
                                                            </div>
                                                        </div>
                                                        <div className="w-px h-8 bg-border hidden sm:block"></div>
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex items-center justify-center bg-primary/10 rounded-full w-8 h-8">
                                                                <MapPin className="h-4 w-4 text-primary" />
                                                            </div>
                                                            <div>
                                                                <span className="font-bold block leading-none">{form.location || "Ubicación..."}</span>
                                                                <span className="text-muted-foreground text-[10px] uppercase tracking-wider font-semibold">Ciudad / Estado</span>
                                                            </div>
                                                        </div>
                                                        <div className="w-px h-8 bg-border hidden sm:block"></div>
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex items-center justify-center bg-success/10 rounded-full w-8 h-8">
                                                                <Briefcase className="h-4 w-4 text-success" />
                                                            </div>
                                                            <div>
                                                                <span className="font-bold block leading-none">+8 Años</span>
                                                                <span className="text-muted-foreground text-[10px] uppercase tracking-wider font-semibold">Experiencia</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid lg:grid-cols-[1fr_minmax(350px,400px)] gap-10 lg:gap-16">
                                            <div className="space-y-12">
                                                <div>
                                                    <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                                                        <Info className="h-6 w-6 text-primary" /> Acerca de mí
                                                    </h3>
                                                    <p className="text-muted-foreground leading-relaxed text-lg bg-card p-8 rounded-3xl border border-white/5 whitespace-pre-line shadow-sm">
                                                        {form.about || "Aún no has escrito una biografía profesional."}
                                                    </p>
                                                </div>
                                                <div>
                                                    <div className="flex items-center justify-between mb-6">
                                                        <h3 className="text-2xl font-display font-bold flex items-center gap-2"><Play className="h-6 w-6 text-primary" /> Video de presentación</h3>
                                                    </div>
                                                    {form.videoUrl ? (
                                                        <div className="aspect-video w-full rounded-3xl overflow-hidden border border-white/10 shadow-lg ring-1 ring-white/5">
                                                            <iframe
                                                                src={getEmbedUrl(form.videoUrl) || ""}
                                                                className="w-full h-full"
                                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                                allowFullScreen
                                                                title="Video de presentación"
                                                            ></iframe>
                                                        </div>
                                                    ) : (
                                                        <div className="aspect-video w-full rounded-3xl bg-gradient-to-br from-card to-background border border-white/10 flex flex-col items-center justify-center cursor-pointer group relative overflow-hidden shadow-lg shadow-black/5 ring-1 ring-white/5 hover:ring-primary/30 transition-all duration-500"
                                                            onClick={() => setStep(4)}
                                                        >
                                                            <div className="bg-primary/90 backdrop-blur-md text-primary-foreground h-20 w-20 rounded-full flex items-center justify-center shadow-xl shadow-primary/20 z-10 transition-all duration-500 group-hover:scale-110 group-hover:bg-primary">
                                                                <Play className="h-8 w-8 ml-1" fill="currentColor" />
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Sección única: Portafolio */}
                                                <div>
                                                    <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                                                        <ImageIcon className="h-6 w-6 text-primary" /> Portafolio
                                                    </h3>
                                                    <div className="grid grid-cols-3 gap-4">
                                                        {[0, 1, 2].map((i) => (
                                                            <div key={i} className="aspect-square rounded-2xl bg-muted/50 border border-white/5 flex items-center justify-center group overflow-hidden relative cursor-pointer hover:border-primary/50 transition-all"
                                                                onClick={() => {
                                                                    if (form.portfolioImages?.[i]) {
                                                                        window.open(form.portfolioImages[i], '_blank')
                                                                    } else {
                                                                        setStep(4)
                                                                    }
                                                                }}
                                                            >
                                                                {form.portfolioImages?.[i] ? (
                                                                    <img src={form.portfolioImages[i]} alt={`Project ${i + 1}`} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                                                                ) : (
                                                                    <ImageIcon className="h-8 w-8 text-muted-foreground/20 group-hover:scale-110 group-hover:text-primary/40 transition-all" />
                                                                )}
                                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                                                    <span className="text-white text-xs font-medium">Ver proyecto {i + 1}</span>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Sección 1: Habilidades */}
                                                <div>
                                                    <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                                                        <Code className="h-6 w-6 text-primary" /> Habilidades y Aptitudes
                                                    </h3>
                                                    <div className="flex flex-wrap gap-3 bg-card p-8 rounded-3xl border border-white/5 shadow-sm">
                                                        {(form.skills || "Liderazgo, Estrategia de Negocios, Gestión de Equipos, Resolución de Conflictos, Comunicación Asertiva, Análisis de Datos").split(',').map((skill) => (
                                                            <div key={skill.trim()} className="bg-background/50 border border-primary/20 px-4 py-2 rounded-xl text-sm font-semibold text-foreground flex items-center gap-2 shadow-sm transition-all hover:scale-105 active:scale-95 cursor-default hover:bg-primary/5">
                                                                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                                                {skill.trim()}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Sección 2: Experiencia */}
                                                <div>
                                                    <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                                                        <Briefcase className="h-6 w-6 text-primary" /> Experiencia Destacada
                                                    </h3>
                                                    <div className="space-y-6">
                                                        {form.experienceText ? (
                                                            <div className="bg-card p-8 rounded-3xl border border-white/5 whitespace-pre-line text-muted-foreground leading-relaxed shadow-sm">
                                                                {form.experienceText}
                                                            </div>
                                                        ) : (
                                                            <div className="space-y-6">
                                                                {[
                                                                    { company: "Global Tech Solutions", role: "Sr. Business Consultant", year: "2020 - Actualidad" },
                                                                    { company: "Finanzas MX", role: "Project Manager", year: "2016 - 2020" }
                                                                ].map((exp, i) => (
                                                                    <div key={i} className="bg-card p-6 rounded-3xl border border-white/5 flex gap-6 items-center group hover:border-primary/30 transition-all shadow-sm hover:translate-x-2">
                                                                        <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                                                                            <Briefcase className="h-6 w-6 text-primary" />
                                                                        </div>
                                                                        <div className="flex-1">
                                                                            <h4 className="font-bold text-lg">{exp.company}</h4>
                                                                            <p className="text-muted-foreground text-sm">{exp.role} • {exp.year}</p>
                                                                        </div>
                                                                        <ChevronRight className="h-5 w-5 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Sección 3: Formación */}
                                                <div>
                                                    <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                                                        <GraduationCap className="h-6 w-6 text-primary" /> Educación y Certificados
                                                    </h3>
                                                    <div className="bg-card p-8 rounded-3xl border border-white/5 shadow-sm space-y-8">
                                                        <div className="flex gap-4 items-start relative before:absolute before:left-[19px] before:top-10 before:bottom-[-20px] before:w-0.5 before:bg-border/50 last:before:hidden">
                                                            <div className="mt-1 h-10 w-10 rounded-xl bg-success/10 flex items-center justify-center shrink-0 z-10 border border-success/20">
                                                                <ShieldCheck className="h-5 w-5 text-success" />
                                                            </div>
                                                            <div>
                                                                <h4 className="font-bold">{form.specialty || "Especialidad no especificada"}</h4>
                                                                <p className="text-muted-foreground text-sm">{form.university || "Universidad no especificada"} • Profesional Verificado</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-4 items-start">
                                                            <div className="mt-1 h-10 w-10 rounded-xl bg-success/10 flex items-center justify-center shrink-0 z-10 border border-success/20">
                                                                <CheckCircle2 className="h-5 w-5 text-success" />
                                                            </div>
                                                            <div>
                                                                <h4 className="font-bold">Certificación Internacional en Gestión de Proyectos</h4>
                                                                <p className="text-muted-foreground text-sm">Project Management Institute • 2021</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Sección 4: Reseñas */}
                                                <div>
                                                    <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                                                        <MessageSquare className="h-6 w-6 text-primary" /> Lo que dicen los clientes
                                                    </h3>
                                                    <div className="grid sm:grid-cols-2 gap-4">
                                                        {(form.reviews && form.reviews.length > 0) ? (
                                                            form.reviews.map((review: any, i: number) => (
                                                                <div key={i} className="bg-card/50 p-6 rounded-3xl border border-white/5 shadow-sm italic text-sm hover:bg-card transition-colors">
                                                                    <div className="flex gap-0.5 mb-3 text-amber-500">
                                                                        {[...Array(review.rating)].map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}
                                                                    </div>
                                                                    <p className="mb-4 text-muted-foreground leading-relaxed">"{review.text}"</p>
                                                                    <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                                                                        <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold not-italic text-muted-foreground border border-white/10">{review.user[0]}</div>
                                                                        <p className="font-bold text-foreground not-italic text-xs">{review.user}</p>
                                                                    </div>
                                                                </div>
                                                            ))
                                                        ) : (
                                                            <div className="sm:col-span-2 bg-card/30 p-10 rounded-3xl border border-dashed border-white/10 text-center">
                                                                <MessageSquare className="h-10 w-10 text-muted-foreground/20 mx-auto mb-4" />
                                                                <p className="text-muted-foreground text-sm">Aún no tienes recomendaciones. ¡Empieza a trabajar para recibirlas!</p>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="space-y-8">
                                                <div className="sticky top-8">
                                                    <h3 className="text-xl font-display font-bold mb-4">Vista en el buscador</h3>
                                                    <div className="bg-[#0b101b] border border-white/10 rounded-[1.8rem] overflow-hidden shadow-xl relative flex flex-col group transition-all duration-500 hover:border-primary/20 max-w-[360px] mx-auto sm:mx-0">
                                                        {/* Borde lateral decorativo */}
                                                        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-primary to-blue-600 rounded-l-[1.8rem]" />

                                                                                        <div className="p-5 flex-1">
                                                            <div className="flex items-start gap-4 mb-4">
                                                                <div className="w-16 h-16 rounded-xl bg-[#1e293b] flex items-center justify-center shrink-0 shadow-inner border border-white/5 relative overflow-hidden group-hover:scale-105 transition-transform">
                                                                    {form.profilePhoto ? (
                                                                        <img src={form.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                                                                    ) : (
                                                                        <>
                                                                            <ImageIcon className="h-6 w-6 text-white/5 opacity-40 shrink-0" />
                                                                            <span className="absolute inset-0 flex items-center justify-center text-white/10 text-[6px] uppercase font-black tracking-widest translate-y-3">Image</span>
                                                                        </>
                                                                    )}
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                                                                        <h3 className="text-lg font-display font-bold text-white tracking-tight truncate">{form.fullName || "Tu Nombre"}</h3>
                                                                        <div className="flex items-center gap-1 bg-[#fef3c7] text-[#92400e] text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter shrink-0">
                                                                            <Award className="h-2.5 w-2.5" /> Elite
                                                                        </div>
                                                                    </div>
                                                                    <p className="text-muted-foreground text-xs mb-2 font-medium truncate">{form.specialty || "Abogado Corporativo"}</p>
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="flex items-center gap-1 text-amber-400">
                                                                            <Star className="h-3.5 w-3.5 fill-current" />
                                                                            <span className="font-bold text-xs text-white">5</span>
                                                                            <span className="text-muted-foreground/60 text-[10px] font-medium">(204)</span>
                                                                        </div>
                                                                        <div className="w-px h-3 bg-white/10" />
                                                                        <span className="text-primary text-[10px] font-black uppercase tracking-tight">8 creditos/sesion</span>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <p className="text-muted-foreground text-[13px] leading-relaxed mb-5 line-clamp-2">
                                                                {form.about || "Asesoría legal para empresas, contratos y propiedad intelectual."}
                                                            </p>

                                                            <div className="flex flex-col gap-2">
                                                                <div className="inline-flex items-center gap-2 bg-[#064e3b]/30 border border-[#10b981]/20 text-[#10b981] px-3 py-1.5 rounded-xl w-fit group-hover:bg-[#064e3b]/50 transition-colors">
                                                                    <Clock className="h-3.5 w-3.5" />
                                                                    <span className="text-[10px] font-black uppercase tracking-[0.05em]">Disponible hoy</span>
                                                                </div>
                                                                <div className="inline-flex items-center gap-2 bg-white/[0.03] border border-white/5 text-white/90 px-3 py-1.5 rounded-xl w-fit">
                                                                    <Clock className="h-3.5 w-3.5 text-primary/80" />
                                                                    <span className="text-[11px] font-bold tracking-tight">{form.timeStart || "09:00 AM"} - {form.timeEnd || "02:00 PM"}</span>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Footer con botones */}
                                                        <div className="p-4 border-t border-white/5 bg-white/[0.01] flex items-center gap-2 mt-2">
                                                            <button className="flex-1 bg-transparent border border-white/10 text-white font-bold py-2.5 rounded-xl text-[11px] transition-all hover:bg-white/5 active:scale-95 flex items-center justify-center whitespace-nowrap">
                                                                Ver perfil <ChevronRight className="h-3 w-3 ml-1 opacity-40 shrink-0" />
                                                            </button>
                                                            <button className="p-2.5 rounded-xl bg-transparent border border-white/10 text-white transition-all hover:bg-white/5 active:scale-95 shrink-0">
                                                                <MessageSquare className="h-4 w-4 shrink-0" />
                                                            </button>
                                                            <button className="flex-[1.2] flex items-center justify-center gap-1.5 bg-primary hover:bg-primary/90 text-white font-bold py-2.5 rounded-xl text-[11px] shadow-lg shadow-primary/10 transition-all active:scale-95 whitespace-nowrap">
                                                                <Calendar className="h-3.5 w-3.5 shrink-0" /> Agendar
                                                            </button>
                                                        </div>
                                                    </div>
                                                    {/* Widget de edicion de disponibilidad */}
                                                    <div className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-sm">
                                                        <div className="mb-6">
                                                            <div className="flex items-center justify-between mb-4">
                                                                <div className="flex flex-col">
                                                                    <span className="text-xl font-bold">Aquí puedes modificar tu horario</span>
                                                                </div>
                                                            </div>

                                                            <div className="flex items-center gap-1.5 rounded-xl bg-success/10 px-4 py-3 mb-6">
                                                                <Clock className="h-5 w-5 text-success" />
                                                                <span className="text-sm font-semibold text-success">
                                                                    Disponible hoy
                                                                </span>
                                                            </div>

                                                            <p className="mb-3 text-sm font-bold text-foreground">
                                                                Selecciona dia
                                                            </p>
                                                            <div className="flex gap-1.5 flex-wrap mb-6">
                                                                {["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"].map((day) => {
                                                                    const hasSlots = availableSlots.some(d => d.day === day)
                                                                    return (
                                                                        <button
                                                                            type="button"
                                                                            key={day}
                                                                            onClick={() => {
                                                                                if (hasSlots) {
                                                                                    setSelectedPreviewDay(day)
                                                                                    setSelectedPreviewSlot(null)
                                                                                }
                                                                            }}
                                                                            disabled={!hasSlots}
                                                                            className={`flex-1 rounded-xl px-2 py-2 text-[13px] font-bold transition-all shadow-sm ${selectedPreviewDay === day
                                                                                ? "bg-primary text-primary-foreground shadow-primary/20 scale-105"
                                                                                : hasSlots
                                                                                    ? "bg-muted text-foreground hover:bg-accent hover:scale-105"
                                                                                    : "bg-muted/30 text-muted-foreground/30"
                                                                                }`}
                                                                        >
                                                                            {day}
                                                                        </button>
                                                                    )
                                                                })}
                                                            </div>

                                                            <p className="mb-3 text-sm font-bold text-foreground">
                                                                Horarios disponibles
                                                            </p>
                                                            {currentDaySlots.length > 0 ? (
                                                                <div className="flex flex-wrap gap-2 mb-6">
                                                                    {currentDaySlots.map((slot) => (
                                                                        <button
                                                                            type="button"
                                                                            key={slot}
                                                                            onClick={() => setSelectedPreviewSlot(slot)}
                                                                            className={`rounded-xl px-4 py-2 text-[13px] font-bold transition-all min-w-[80px] shadow-sm ${selectedPreviewSlot === slot
                                                                                ? "bg-primary text-primary-foreground shadow-primary/20 scale-105"
                                                                                : "bg-muted text-foreground hover:bg-accent hover:scale-105"
                                                                                }`}
                                                                        >
                                                                            {slot}
                                                                        </button>
                                                                    ))}
                                                                </div>
                                                            ) : (
                                                                <p className="text-sm text-muted-foreground bg-muted/50 p-4 rounded-xl text-center mb-6">No hay horarios disponibles.</p>
                                                            )}

                                                            <Button
                                                                className="w-full gap-2 rounded-xl text-base font-bold shadow-md bg-primary text-primary-foreground hover:bg-primary/90 min-h-[50px]"
                                                                onClick={handleSaveSchedule}
                                                            >
                                                                <CheckCircle2 className="h-5 w-5" />
                                                                Guardar horarios
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </main>
                </>
            )}
        </>
    )
}
