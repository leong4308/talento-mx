"use client"

import { Suspense, useState, useEffect } from "react"
import Link from "next/link"
import {
    Building2,
    Users,
    FileText,
    TrendingUp,
    Settings,
    Home,
    Plus,
    Search,
    MapPin,
    Briefcase,
    Calendar,
    ChevronRight,
    ChevronLeft,
    Eye,
    EyeOff,
    Lock,
    ShieldCheck,
    CheckCircle2,
    ArrowRight,
    AlertCircle,
    X,
    Timer,
    Mail,
    Phone,
    User,
    Sparkles
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/componentes/interfaz-usuario/boton"
import { Navbar } from "@/componentes/barra-navegacion"
import { LogoTalentoMX } from "@/componentes/interfaz-usuario/logo-talentomx"

export default function EmpresasPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Cargando...</div>}>
            <EmpresasContent />
        </Suspense>
    )
}

function EmpresasContent() {
    const [activeTab, setActiveTab] = useState("resumen")
    const [step, setStep] = useState<number>(7)
    const [isRegistered, setIsRegistered] = useState(false)
    const [isChecking, setIsChecking] = useState(true)
    const [showPassword, setShowPassword] = useState(false)
    const [errors, setErrors] = useState<Record<string, boolean>>({})

    const [form, setForm] = useState({
        fullName: "",
        commercialSector: "Tecnología",
        description: "",
        location: "",
        website: "",
        logo: "",
        phone: "",
        phonePrefix: "+52",
        email: "",
        password: ""
    })

    const [vacancies, setVacancies] = useState<any[]>([])
    const [mockCandidates, setMockCandidates] = useState<any[]>([])

    useEffect(() => {
        const savedForm = localStorage.getItem("talento_empresas_form")
        if (savedForm) {
            try { 
                const parsed = JSON.parse(savedForm)
                setForm(prev => ({ ...prev, ...parsed })) 
            } catch (e) { }
        }

        const registered = localStorage.getItem("talento_empresas_registered") === "true"
        const loggedInRole = localStorage.getItem("talento_user_role")

        // SI YA TIENE UN ROL DIFERENTE, REDIRIGIR A SU PROPIO PANEL
        if (loggedInRole && loggedInRole !== "empresa" && loggedInRole !== "empresas") {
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

        if (registered && (loggedInRole === "empresa" || loggedInRole === "empresas")) {
            setIsRegistered(true)
            setStep(0)
            document.cookie = "talento_user_role=empresa; path=/; max-age=31536000";
        }

        const savedVacancies = localStorage.getItem("talento_empresas_vacantes")
        if (savedVacancies) {
            setVacancies(JSON.parse(savedVacancies))
        }

        setMockCandidates([
            { id: 101, name: "Ana Martínez", match: 98, role: "Desarrollador Frontend", status: "Disponible", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150" },
            { id: 102, name: "Carlos López", match: 91, role: "UI Designer", status: "En Entrevista", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150" },
            { id: 103, name: "Sofía Ruiz", match: 87, role: "Marketing Digital", status: "Disponible", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150" },
            { id: 104, name: "Miguel Soto", match: 82, role: "Analista de Datos", status: "Ocupado", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150" },
        ])

        setIsChecking(false)
    }, [])

    useEffect(() => {
        if (form.fullName || form.email) {
            localStorage.setItem("talento_empresas_form", JSON.stringify(form))
        }
    }, [form])

    const handleNextAuth = () => {
        if (step === 7) {
            const newErrors: Record<string, boolean> = {
                fullName: !form.fullName,
                phone: !form.phone,
                email: !form.email,
                password: !form.password
            };
            setErrors(newErrors);
            if (Object.values(newErrors).some(v => v)) return;

            const registeredEmails = [
                "maria.gonzalez@talentomx.com", "carlos.rivera@talentomx.com", "ana.lopez@talentomx.com"
            ];

            if (registeredEmails.includes(form.email.toLowerCase())) {
                toast.error("Este correo ya está registrado. Por favor, inicia sesión.");
                setTimeout(() => window.location.href = "/registro", 2000);
                return;
            }
            setStep(8)
        }
        else if (step === 8) {
             setStep(6)
        }
        else if (step === 6) {
            toast.success("¡Empresa registrada con éxito!")
            localStorage.setItem("talento_empresas_registered", "true")
            localStorage.setItem("talento_user_role", "empresa")
            setIsRegistered(true)
            setStep(0)
        }
    }

    const handleBackAuth = () => {
        if (step === 8) setStep(7)
        else if (step === 6) setStep(8)
        else window.location.href = "/registro"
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
        toast.success("Has cerrado sesión")
        window.location.href = "/registro"
    }

    if (isChecking) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-background">
                <p className="text-muted-foreground animate-pulse">Cargando...</p>
            </div>
        )
    }

    // DASHBOARD VIEW
    if (step === 0) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen pb-20 bg-background">
                    <div className="mx-auto max-w-[1600px] px-4 py-8 lg:px-8">
                        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h1 className="font-display text-2xl font-bold text-foreground">Panel de Empresa</h1>
                                <p className="text-sm text-muted-foreground">{form.fullName || "Gestión Corporativa"}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Button variant="ghost" size="sm" className="gap-2"><Home className="h-4 w-4" /> Inicio</Button>
                                <Button variant="ghost" size="sm" className="gap-2"><Settings className="h-4 w-4" /> Configuracion</Button>
                                <Button size="sm" className="gap-2" asChild>
                                    <Link href="/panel-control/Empresas/nueva-vacante"><Plus className="h-4 w-4" /> Nueva Vacante</Link>
                                </Button>
                            </div>
                        </div>

                        <div className="flex gap-6 border-b border-border/50 mb-8 overflow-x-auto">
                            {["resumen", "vacantes", "candidatos"].map((tab) => (
                                <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-4 px-2 font-medium text-sm capitalize relative ${activeTab === tab ? 'text-primary' : 'text-muted-foreground'}`}>
                                    {tab === "resumen" ? "Vista General" : tab === "vacantes" ? "Mis Vacantes" : "Candidatos"}
                                    {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-t-full" />}
                                </button>
                            ))}
                        </div>

                        {activeTab === "resumen" && (
                            <div className="space-y-6">
                                <div className="grid gap-4 sm:grid-cols-4">
                                    <div className="flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-sm">
                                        <Briefcase className="h-6 w-6 text-primary" />
                                        <div><p className="text-sm text-muted-foreground">Vacantes</p><p className="text-2xl font-bold">{vacancies.length}</p></div>
                                    </div>
                                    <div className="flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-sm">
                                        <Users className="h-6 w-6 text-blue-500" />
                                        <div><p className="text-sm text-muted-foreground">Candidatos</p><p className="text-2xl font-bold">{mockCandidates.length}</p></div>
                                    </div>
                                    <div className="flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-sm">
                                         <TrendingUp className="h-6 w-6 text-success" />
                                         <div><p className="text-sm text-muted-foreground">Contrataciones</p><p className="text-2xl font-bold">0</p></div>
                                     </div>
                                     <div className="flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-sm">
                                         <FileText className="h-6 w-6 text-amber-500" />
                                         <div><p className="text-sm text-muted-foreground">Entrevistas</p><p className="text-2xl font-bold">0</p></div>
                                     </div>
                                </div>

                                <div className="grid lg:grid-cols-3 gap-6">
                                    <div className="lg:col-span-2 rounded-2xl border bg-card p-6 shadow-sm">
                                        <h2 className="font-display text-lg font-bold mb-6">Actividad Reciente</h2>
                                        <div className="space-y-4">
                                            {vacancies.length > 0 ? vacancies.slice(0, 3).map((job) => (
                                                <div key={job.id} className="flex items-center justify-between p-4 border rounded-xl hover:border-primary/30 transition-all cursor-pointer">
                                                    <div>
                                                        <h3 className="font-bold">{job.title}</h3>
                                                        <p className="text-sm text-muted-foreground">{job.department} • {job.apps} aplicantes</p>
                                                    </div>
                                                    <span className="px-2 py-1 text-xs font-bold bg-success/10 text-success rounded-full">{job.status}</span>
                                                </div>
                                            )) : <p className="text-center py-10 text-muted-foreground">No hay vacantes aún.</p>}
                                        </div>
                                    </div>
                                    <div className="rounded-2xl border bg-card p-6 shadow-sm">
                                        <h2 className="font-display text-lg font-bold mb-6">Mejores Perfiles</h2>
                                        <div className="space-y-4">
                                            {mockCandidates.map((c) => (
                                                <div 
                                                    key={c.id} 
                                                    className="flex items-center gap-3 p-3 border rounded-xl hover:border-primary/50 transition-all cursor-pointer group"
                                                    onClick={() => {
                                                        const pro = {
                                                            id: c.id.toString(),
                                                            name: c.name,
                                                            speciality: c.role,
                                                            rating: 5,
                                                            reviewCount: 0,
                                                            priceCredits: 10,
                                                            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256",
                                                            verificationLevel: 3,
                                                            description: `Profesional experto en ${c.role} con un match del ${c.match}% para tu empresa.`
                                                        };
                                                        localStorage.setItem('tmx_selected_pro', JSON.stringify(pro));
                                                        window.location.href = "/profesionales-inicio/boton-ver_perfil/perfil";
                                                    }}
                                                >
                                                    <div className="h-8 w-8 rounded-full overflow-hidden border border-border/50">
                                                        <img src={c.image} alt={c.name} className="h-full w-full object-cover" />
                                                    </div>
                                                    <div className="flex-1 min-w-0"><p className="font-bold text-sm truncate">{c.name}</p></div>
                                                    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === "vacantes" && (
                            <div className="rounded-2xl border bg-card p-6 shadow-sm space-y-4">
                                <h2 className="font-display text-lg font-bold mb-2">Mis Vacantes</h2>
                                {vacancies.map((job) => (
                                    <div key={job.id} className="p-5 border rounded-2xl flex flex-col sm:flex-row justify-between gap-4">
                                        <div>
                                            <h3 className="font-bold text-lg">{job.title}</h3>
                                            <p className="text-sm text-muted-foreground">{job.location} • Publicado: {job.date}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm">Candidatos</Button>
                                            <Button size="sm">Editar</Button>
                                        </div>
                                    </div>
                                ))}
                                {vacancies.length === 0 && <p className="text-center py-20 text-muted-foreground">No has publicado vacantes.</p>}
                            </div>
                        )}

                        {activeTab === "candidatos" && (
                            <div className="rounded-2xl border bg-card p-6 shadow-sm">
                                <h2 className="font-display text-lg font-bold mb-6">Talento Sugerido</h2>
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {mockCandidates.map((c) => (
                                        <div key={c.id} className="p-5 border rounded-2xl space-y-4 hover:border-primary/30 transition-all group">
                                            <div className="flex items-center gap-3">
                                                <div className="h-12 w-12 rounded-xl overflow-hidden border border-border/50">
                                                    <img src={c.image} alt={c.name} className="h-full w-full object-cover" />
                                                </div>
                                                <div><p className="font-bold group-hover:text-primary transition-colors">{c.name}</p><p className="text-xs text-muted-foreground">{c.role}</p></div>
                                            </div>
                                            <div className="flex justify-between text-xs"><span>Match:</span><span className="font-bold text-success">{c.match}%</span></div>
                                            <div className="w-full h-1 bg-muted rounded-full overflow-hidden"><div className="h-full bg-success" style={{width:`${c.match}%`}} /></div>
                                            <Button 
                                                variant="ghost" 
                                                size="sm" 
                                                className="w-full text-xs font-bold"
                                                onClick={() => {
                                                    const pro = {
                                                        id: c.id.toString(),
                                                        name: c.name,
                                                        speciality: c.role,
                                                        rating: 5,
                                                        reviewCount: 0,
                                                        priceCredits: 10,
                                                        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256",
                                                        verificationLevel: 3,
                                                        description: `Profesional experto en ${c.role} con un match del ${c.match}% para tu empresa.`
                                                    };
                                                    localStorage.setItem('tmx_selected_pro', JSON.stringify(pro));
                                                    window.location.href = "/profesionales-inicio/boton-ver_perfil/perfil";
                                                }}
                                            >
                                                Ver Perfil <ArrowRight className="h-3 w-3 ml-2" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </>
        )
    }

    // REGISTRATION VIEW
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col items-center py-24 px-4 overflow-x-hidden">
            {/* Background Decorations */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-0 -mr-64 -mt-64 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 -ml-64 -mb-64 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px]" />
            </div>

            {/* Stepper / Back Button */}
            <div className="w-full max-w-6xl flex items-center justify-between mb-12 relative z-50">
                <button
                    onClick={handleBackAuth}
                    className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-all group bg-white/5 backdrop-blur-xl border border-white/5 px-5 py-2.5 rounded-2xl"
                >
                    <ChevronLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                    Atrás
                </button>
                <div className="flex gap-2.5">
                    {[7, 8, 6].map((s) => (
                        <div
                            key={s}
                            className={`h-1.5 rounded-full transition-all duration-500 ${step === s ? "w-10 bg-primary shadow-[0_0_15px_rgba(var(--primary),0.4)]" : "w-2.5 bg-white/10"}`}
                        />
                    ))}
                </div>
            </div>

            <div className="w-full max-w-6xl relative z-10">
                {(step === 7 || step === 8) && (
                    <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start animate-in fade-in slide-in-from-bottom-8 duration-700">
                        {/* LEFT COLUMN: FORM */}
                        <div className="space-y-8">
                            {/* Header Section */}
                            <div className="flex gap-5 items-center mb-4">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20 shadow-2xl shadow-primary/10">
                                    <Building2 className="h-8 w-8" />
                                </div>
                                <div>
                                    <h1 className="font-display text-3xl font-black tracking-tight text-foreground uppercase">
                                        {step === 7 ? "Registro Corporativo" : "Perfil de Empresa"}
                                    </h1>
                                    <p className="text-muted-foreground text-sm font-medium leading-relaxed">
                                        {step === 7 
                                            ? "Crea tu cuenta empresarial y comienza a contratar al mejor talento de México." 
                                            : "Cuéntanos más sobre tu organización para personalizar tu experiencia."}
                                    </p>
                                </div>
                            </div>

                            {/* Main Card */}
                            <div className="rounded-[3rem] border border-white/5 bg-card/40 p-10 sm:p-12 shadow-2xl backdrop-blur-3xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 -mr-24 -mt-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl transition-colors group-hover:bg-primary/10" />
                                
                                {step === 7 ? (
                                    <div className="space-y-10">
                                        <div className="space-y-8">
                                            <h3 className="text-xl font-bold flex items-center gap-3 text-foreground/90">
                                                <User className="h-6 w-6 text-primary" />
                                                Información de Contacto
                                            </h3>

                                            <div className="grid gap-6 sm:grid-cols-2">
                                                <div className="sm:col-span-2 space-y-2">
                                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 ml-2">Nombre de la Empresa</label>
                                                    <div className="relative group/input">
                                                        <input 
                                                            type="text" 
                                                            placeholder="Ej. TalentoMX Global S.A."
                                                            value={form.fullName} 
                                                            onChange={(e) => {
                                                                setForm({...form, fullName: e.target.value});
                                                                setErrors({...errors, fullName: false});
                                                            }} 
                                                            className={`w-full pl-12 pr-4 py-4 rounded-2xl border bg-background/50 text-sm focus:outline-none focus:ring-4 transition-all ${errors.fullName ? 'border-red-500 bg-red-500/5 focus:ring-red-500/10' : 'border-white/10 focus:border-primary/50 focus:ring-primary/10'}`} 
                                                        />
                                                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within/input:text-primary transition-colors" />
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 ml-2">Teléfono Corporativo</label>
                                                    <div className="relative group/input">
                                                        <input 
                                                            type="tel" 
                                                            placeholder="961 123 4567"
                                                            value={form.phone} 
                                                            onChange={(e) => {
                                                                setForm({...form, phone: e.target.value.replace(/[^0-9]/g, '')});
                                                                setErrors({...errors, phone: false});
                                                            }} 
                                                            className={`w-full pl-12 pr-4 py-4 rounded-2xl border bg-background/50 text-sm focus:outline-none focus:ring-4 transition-all ${errors.phone ? 'border-red-500 bg-red-500/5 focus:ring-red-500/10' : 'border-white/10 focus:border-primary/50 focus:ring-primary/10'}`} 
                                                        />
                                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within/input:text-primary transition-colors" />
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 ml-2">Email Empresarial</label>
                                                    <div className="relative group/input">
                                                        <input 
                                                            type="email" 
                                                            placeholder="rh@miempresa.com"
                                                            value={form.email} 
                                                            onChange={(e) => {
                                                                setForm({...form, email: e.target.value.toLowerCase().replace(/\s/g, '')});
                                                                setErrors({...errors, email: false});
                                                            }} 
                                                            className={`w-full pl-12 pr-4 py-4 rounded-2xl border bg-background/50 text-sm focus:outline-none focus:ring-4 transition-all ${errors.email ? 'border-red-500 bg-red-500/5 focus:ring-red-500/10' : 'border-white/10 focus:border-primary/50 focus:ring-primary/10'}`} 
                                                        />
                                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within/input:text-primary transition-colors" />
                                                    </div>
                                                </div>

                                                <div className="sm:col-span-2 space-y-2">
                                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 ml-2">Contraseña de acceso</label>
                                                    <div className="relative group/input">
                                                        <input 
                                                            type={showPassword ? "text" : "password"} 
                                                            placeholder="••••••••"
                                                            value={form.password} 
                                                            onChange={(e) => {
                                                                setForm({...form, password: e.target.value});
                                                                setErrors({...errors, password: false});
                                                            }} 
                                                            className={`w-full pl-12 pr-12 py-4 rounded-2xl border bg-background/50 text-sm focus:outline-none focus:ring-4 transition-all ${errors.password ? 'border-red-500 bg-red-500/5 focus:ring-red-500/10' : 'border-white/10 focus:border-primary/50 focus:ring-primary/10'}`} 
                                                        />
                                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within/input:text-primary transition-colors" />
                                                        <button
                                                            type="button"
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors p-1"
                                                        >
                                                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Security Alert */}
                                        <div className="p-6 rounded-3xl bg-amber-500/5 border border-amber-500/10 shadow-xl shadow-black/5 animate-in slide-in-from-top-4 duration-700">
                                            <div className="flex items-start gap-4">
                                                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                                                    <AlertCircle className="h-5 w-5" />
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-[9px] font-black text-amber-500 uppercase tracking-[0.2em]">Protección Corporativa</p>
                                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                                        Tus credenciales son de uso exclusivo para tu organización. No compartas tu contraseña con externos.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-4 flex flex-col gap-4">
                                            {Object.values(errors).some(v => v) && (
                                                <div className="flex items-center gap-2 text-red-500 bg-red-500/10 p-4 rounded-2xl border border-red-500/20 text-[11px] font-bold animate-in fade-in slide-in-from-top-2">
                                                    <AlertCircle className="h-4 w-4" />
                                                    Debes completar todos los campos marcados en rojo para continuar.
                                                </div>
                                            )}
                                            <Button onClick={handleNextAuth} className="w-full py-8 rounded-[1.75rem] text-lg font-bold shadow-2xl shadow-primary/30 hover:scale-[1.01] active:scale-[0.98] transition-all group">
                                                Continuar al Perfil <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-10">
                                        <div className="space-y-8">
                                            <h3 className="text-xl font-bold flex items-center gap-3 text-foreground/90">
                                                <Briefcase className="h-6 w-6 text-primary" />
                                                Detalles de Organización
                                            </h3>

                                            <div className="grid gap-6">
                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 ml-2">Sector Comercial</label>
                                                    <div className="relative group/input">
                                                        <select 
                                                            value={form.commercialSector} 
                                                            onChange={(e) => setForm({...form, commercialSector: e.target.value})} 
                                                            className="w-full pl-12 pr-10 py-4 rounded-2xl border border-white/10 bg-background/50 text-sm focus:outline-none focus:border-primary/50 transition-all appearance-none cursor-pointer"
                                                        >
                                                            <option value="Tecnología">Tecnología & Software</option>
                                                            <option value="Finanzas">Finanzas & Banca</option>
                                                            <option value="Salud">Salud & Bienestar</option>
                                                            <option value="Manufactura">Manufactura & Industria</option>
                                                            <option value="Comercio">Retail & Comercio</option>
                                                        </select>
                                                        <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within/input:text-primary transition-colors" />
                                                        <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rotate-90" />
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 ml-2">Ubicación Principal</label>
                                                    <div className="relative group/input">
                                                        <input 
                                                            type="text" 
                                                            placeholder="Ciudad / Estado"
                                                            value={form.location} 
                                                            onChange={(e) => setForm({...form, location: e.target.value})} 
                                                            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-white/10 bg-background/50 text-sm focus:outline-none focus:border-primary/50 transition-all" 
                                                        />
                                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within/input:text-primary transition-colors" />
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 ml-2">URL del Sitio Web</label>
                                                    <div className="relative group/input">
                                                        <input 
                                                            type="url" 
                                                            placeholder="https://www.empresa.com"
                                                            value={form.website} 
                                                            onChange={(e) => setForm({...form, website: e.target.value})} 
                                                            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-white/10 bg-background/50 text-sm focus:outline-none focus:border-primary/50 transition-all" 
                                                        />
                                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within/input:text-primary transition-colors" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <Button onClick={handleNextAuth} className="w-full py-8 rounded-[1.75rem] text-lg font-bold shadow-2xl shadow-primary/30 group transition-all hover:scale-[1.01]">
                                            Finalizar Configuración <CheckCircle2 className="h-5 w-5 ml-2 group-hover:scale-110 transition-transform" />
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* RIGHT COLUMN: BENEFITS / SUMMARY */}
                        <div className="lg:sticky lg:top-24 space-y-6">
                            <div className="rounded-[3rem] border border-white/5 bg-card/40 p-10 shadow-3xl backdrop-blur-3xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/20 transition-colors" />
                                
                                <h3 className="text-xl font-bold mb-8 text-foreground/90 flex items-center gap-3">
                                    <Sparkles className="h-6 w-6 text-primary" />
                                    Beneficios Empresa
                                </h3>

                                <div className="space-y-8">
                                    {[
                                        {
                                            icon: Users,
                                            title: "Talento Verificado",
                                            desc: "Accede a profesionales comprobados mediante entrevistas e IA."
                                        },
                                        {
                                            icon: FileText,
                                            title: "Gestión de Vacantes",
                                            desc: "Publica y administra múltiples ofertas de empleo sin límites."
                                        },
                                        {
                                            icon: ShieldCheck,
                                            title: "Seguridad y Pago",
                                            desc: "Pagos seguros y contratos digitales integrados en la nube."
                                        }
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-5 group/item cursor-default">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/5 border border-white/5 text-primary group-hover/item:bg-primary/10 group-hover/item:border-primary/20 transition-all duration-300">
                                                <item.icon className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold group-hover/item:text-primary transition-colors">{item.title}</p>
                                                <p className="text-[11px] text-muted-foreground mt-1.5 leading-relaxed font-medium">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-10 pt-10 border-t border-white/5 space-y-6">
                                    <div className="p-6 rounded-[2rem] bg-primary/5 border border-primary/20 shadow-inner group/quote">
                                        <p className="text-[11px] text-primary/70 leading-relaxed italic font-medium">
                                            "Diseñado para que escalar tu equipo sea tan simple como dar un click. Bienvenido a la nueva era del reclutamiento."
                                        </p>
                                    </div>
                                    
                                    <div className="flex flex-col items-center gap-2 pt-2">
                                        <div className="flex -space-x-3 mb-2">
                                            {[1,2,3,4].map(i => (
                                                <div key={i} className="h-8 w-8 rounded-full bg-white/10 ring-2 ring-card overflow-hidden">
                                                    <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="empresa" className="h-full w-full object-cover" />
                                                </div>
                                            ))}
                                            <div className="h-8 w-8 rounded-full bg-primary/20 ring-2 ring-card flex items-center justify-center text-[10px] font-bold text-primary">
                                                +500
                                            </div>
                                        </div>
                                        <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest text-center">
                                            Empresas contratando en TalentoMX
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {step === 6 && (
                    <div className="max-w-2xl mx-auto rounded-[3.5rem] border border-white/5 bg-card/40 p-16 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] backdrop-blur-3xl text-center space-y-12 animate-in zoom-in-95 duration-700 relative overflow-hidden">
                        <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full" />

                        <div className="relative z-10 flex flex-col items-center">
                            <div className="h-28 w-28 rounded-[2.5rem] bg-success/10 text-success flex items-center justify-center mb-10 ring-[12px] ring-success/5 animate-bounce shadow-2xl shadow-success/10">
                                <CheckCircle2 className="h-14 w-14" />
                            </div>
                            <h2 className="text-4xl font-black tracking-tight mb-5 uppercase font-display">¡Empresa Exitosa!</h2>
                            <p className="text-muted-foreground text-lg leading-relaxed max-w-sm font-medium">
                                Tu acceso corporativo está activo. Ya puedes explorar candidatos y publicar tu primera vacante.
                            </p>
                        </div>

                        <Button
                            onClick={handleNextAuth}
                            className="w-full py-9 text-xl font-bold rounded-[2.25rem] shadow-[0_20px_40px_-10px_rgba(var(--primary),0.3)] relative z-10 hover:scale-[1.02] active:scale-[0.98] transition-transform"
                        >
                            Entrar al Panel Corporativo
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
