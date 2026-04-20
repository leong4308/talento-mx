"use client"

import { Suspense, useState, useRef, useCallback, useEffect } from "react"
import Link from "next/link"
import {
    Coins,
    Wrench,
    BarChart3,
    Plus,
    Home,
    Settings,
    Package,
    Calendar,
    History,
    ChevronRight,
    AlertCircle,
    Image as ImageIcon,
    MessageSquare,
    Trash2,
    Edit3,
    User,
    X,
    Save,
    Play,
    Bell,
    Send,
    CheckCheck,
    ChevronLeft,
    Eye,
    EyeOff,
    Lock,
    ShieldCheck,
    CheckCircle2,
    ArrowRight
} from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"
import { Navbar } from "@/componentes/barra-navegacion"
import { ChatProfesional } from "@/app/profesionales-inicio/boton-mensaje/chat-profesional"
import { toast } from "sonner"

export default function ProveedorHerramientasPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Cargando...</div>}>
            <HerramientasContent />
        </Suspense>
    )
}

function HerramientasContent() {
    const [activeTab, setActiveTab] = useState("resumen") // resumen, inventario, rentas, historial
    const [showModal, setShowModal] = useState(false)
    const [editingTool, setEditingTool] = useState<any>(null)
    const [imagePreview, setImagePreview] = useState<string | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Modal Recordatorio
    const [reminderModal, setReminderModal] = useState<{ open: boolean; rental: any | null }>({ open: false, rental: null })
    const [reminderMsg, setReminderMsg] = useState("")

    // Chat: abre el ChatProfesional general con el cliente de la renta
    const [chatOpen, setChatOpen] = useState(false)
    const [chatContact, setChatContact] = useState<string | undefined>(undefined)

    // Historial de rentas completadas
    const [completedRentals, setCompletedRentals] = useState<any[]>([])

    // -- STATES --
    const [requests, setRequests] = useState<any[]>([])

    // Load and sync requests from Buscador
    useEffect(() => {
        const loadRequests = () => {
            try {
                const saved = localStorage.getItem("tmx_tool_requests")
                if (saved) {
                    setRequests(JSON.parse(saved))
                } else {
                    // Defaults si nunca ha habido reservas
                    setRequests([
                        { id: 1, client: "Roberto Gómez", tool: "Taladro Industrial", price: "15c / día", date: "Hoy, 10:30 AM", status: "pendiente" },
                        { id: 2, client: "María José", tool: "Generador Eléctrico", price: "45c / día", date: "Ayer", status: "pendiente" }
                    ])
                }
            } catch (e) {
                console.error("Error loading requests", e)
            }
        }

        loadRequests()

        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === "tmx_tool_requests") {
                loadRequests()
            }
        }
        window.addEventListener("storage", handleStorageChange)

        // Polling para refrésco rapido entre pestañas o navegaciones rápidas de NextJS
        const interval = setInterval(loadRequests, 1500)

        return () => {
            window.removeEventListener("storage", handleStorageChange)
            clearInterval(interval)
        }
    }, [])

    // Mantenemos sincronizado el LocalStorage si el proveedor las borra/acepta
    useEffect(() => {
        try {
            if (requests && requests.length > 0) {
                localStorage.setItem("tmx_tool_requests", JSON.stringify(requests))
            } else if (requests && requests.length === 0) {
                // Si la vaciaron
                const existing = localStorage.getItem("tmx_tool_requests")
                if (existing) {
                    // Solo vaciamos si había algo para evitar loops
                    const parsed = JSON.parse(existing)
                    if (parsed.length > 0) {
                        localStorage.setItem("tmx_tool_requests", "[]")
                    }
                }
            }
        } catch (e) { }
    }, [requests])

    const [inventory, setInventory] = useState<Array<{ id: number; name: string; category: string; price: number; stock: number; image?: string }>>([
        { id: 1, name: "Taladro Bosch 18V", category: "Herramienta Manual", price: 15, stock: 4, image: "/images/tools/taladro.png" },
        { id: 2, name: "Mezcladora de Cemento", category: "Maquinaria", price: 60, stock: 1, image: "/images/tools/mezcladora.png" },
        { id: 3, name: "Escalera Telescópica", category: "Acceso", price: 10, stock: 3, image: "/images/tools/escalera.png" },
    ])

    // Default images for known tools (fallback for old localStorage data without images)
    const defaultToolImages: Record<number, string> = {
        1: "/images/tools/taladro.png",
        2: "/images/tools/mezcladora.png",
        3: "/images/tools/escalera.png",
    }

    useEffect(() => {
        try {
            const saved = localStorage.getItem("tmx_tool_inventory")
            if (saved) {
                const parsed = JSON.parse(saved)
                // Migrate: override to correct images for default tools
                const migrated = parsed.map((tool: any) => ({
                    ...tool,
                    image: defaultToolImages[tool.id] || tool.image || undefined
                }))
                setInventory(migrated)
            }
        } catch (e) {
            console.error("Error loading inventory", e)
        }
    }, [])

    useEffect(() => {
        try {
            localStorage.setItem("tmx_tool_inventory", JSON.stringify(inventory))
        } catch (e) {
            console.error("Error saving inventory", e)
        }
    }, [inventory])

    const [activeRentals, setActiveRentals] = useState<Array<any>>([])
    const [now, setNow] = useState(Date.now())

    useEffect(() => {
        const interval = setInterval(() => setNow(Date.now()), 1000)
        return () => clearInterval(interval)
    }, [])

    // Cargar rentas activas
    useEffect(() => {
        try {
            const saved = localStorage.getItem("tmx_tool_active_rentals")
            if (saved) {
                setActiveRentals(JSON.parse(saved))
            } else {
                setActiveRentals([
                    {
                        tool: inventory[1]?.name || "Generador Eléctrico 5kW",
                        client: "Ing. Carlos Ruiz",
                        start: "10 Mar",
                        end: "15 Mar",
                        status: "en_uso",
                        daysLeft: 3,
                        progress: 60,
                        price: "225c total"
                    },
                    {
                        tool: inventory[2]?.name || "Andamio Multidireccional",
                        client: "Constructora Delta",
                        start: "08 Mar",
                        end: "12 Mar",
                        status: "por_devolver",
                        daysLeft: 1,
                        progress: 90,
                        price: "180c total"
                    }
                ])
            }
        } catch (e) {
            console.error("Error loading active rentals", e)
        }
    }, [inventory])

    const [step, setStep] = useState(7) // Empezamos en Registro (7) por defecto
    const [isRegistered, setIsRegistered] = useState(false)
    const [isChecking, setIsChecking] = useState(true)
    const [showPassword, setShowPassword] = useState(false)
    const [errors, setErrors] = useState<Record<string, boolean>>({})

    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        phonePrefix: "+52",
        email: "",
        password: ""
    })

    useEffect(() => {
        const savedForm = localStorage.getItem("talento_herramientas_form")
        if (savedForm) {
            try { 
                const parsed = JSON.parse(savedForm)
                setForm(prev => ({ ...prev, ...parsed })) 
            } catch (e) { }
        }

        const registered = localStorage.getItem("talento_herramientas_registered") === "true"
        const loggedInRole = localStorage.getItem("talento_user_role")

        // SI YA TIENE UN ROL DIFERENTE, REDIRIGIR A SU PROPIO PANEL
        if (loggedInRole && loggedInRole !== "herramientas") {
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

        if (registered && loggedInRole === "herramientas") {
            setIsRegistered(true)
            setStep(0)
            document.cookie = "talento_user_role=herramientas; path=/; max-age=31536000";
        }
        setIsChecking(false)
    }, [])

    useEffect(() => {
        if (form.fullName || form.email) {
            localStorage.setItem("talento_herramientas_form", JSON.stringify(form))
        }
    }, [form])

    const [formData, setFormData] = useState({
        name: "",
        category: "Herramienta Manual",
        price: "",
        stock: "1"
    })

    // -- AUTH HANDLERS --
    const handleNextAuth = () => {
        if (step === 7) {
            const newErrors: Record<string, boolean> = {
                fullName: !form.fullName,
                phone: !form.phone,
                email: !form.email,
                password: !form.password
            };

            setErrors(newErrors);

            if (Object.values(newErrors).some(v => v)) {
                return;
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
                    description: "Gestiona tu inventario con tu cuenta de proveedor.",
                    duration: 5000,
                });
                setTimeout(() => {
                    window.location.href = "/registro";
                }, 2000);
                return;
            }
            setStep(6) // Ir a KYC o confirmación final
        }
        else if (step === 6) {
            toast.success("Registro finalizado. ¡Bienvenido!")
            localStorage.setItem("talento_herramientas_registered", "true")
            localStorage.setItem("talento_user_role", "herramientas")
            document.cookie = "talento_user_role=herramientas; path=/; max-age=31536000";
            setIsRegistered(true)
            setStep(0)
        }
    }

    const handleBackAuth = () => {
        if (isRegistered && step !== 0) {
            setStep(0)
        }
        else if (step === 6) setStep(7)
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

    // -- HANDLERS --
    const handleAcceptRequest = (id: number, client: string) => {
        const reqToAccept = requests.find(r => r.id === id)
        if (reqToAccept) {
            let durationStr = "1 día"
            const match = reqToAccept.price.match(/\((.*?)\)/)
            if (match && match[1]) {
                durationStr = match[1]
            }

            const newRental = {
                id: Date.now(),
                tool: reqToAccept.tool,
                client: reqToAccept.client,
                start: "Hoy",
                end: "Por definir",
                status: "en_uso",
                timeLeftStr: durationStr,
                progress: 10,
                price: reqToAccept.price,
                endTime: null
            }
            setActiveRentals(prev => [newRental, ...prev])
        }

        setRequests(prev => prev.filter(r => r.id !== id))
        toast.success(`Solicitud de ${client} aceptada correctamente`, {
            description: "El cliente ha sido notificado para proceder con el pago."
        })
    }

    const handleStartRental = (index: number) => {
        const newRentals = [...activeRentals]
        const rent = newRentals[index]

        let durationHours = 24 // por defecto 24 horas = 1 dia
        const durationStr = rent.timeLeftStr || `${rent.daysLeft} días`

        const numMatch = durationStr.match(/\d+/)
        const num = numMatch ? parseInt(numMatch[0]) : 1

        if (durationStr.toLowerCase().includes('hora')) {
            durationHours = num
        } else if (durationStr.toLowerCase().includes('día') || durationStr.toLowerCase().includes('dia')) {
            durationHours = num * 24
        }

        const ms = durationHours * 60 * 60 * 1000
        rent.endTime = Date.now() + ms

        setActiveRentals(newRentals)
        toast.success(`Tiempo iniciado para ${rent.client}`, {
            description: "El reloj de renta ha comenzado a correr."
        })
    }

    const formatRemainingTime = (endTime: number) => {
        const diff = endTime - now
        if (diff <= 0) return "Tiempo agotado"

        const h = Math.floor(diff / (1000 * 60 * 60))
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        const s = Math.floor((diff % (1000 * 60)) / 1000)

        return `${h}h ${m}m ${s}s`
    }

    const handleRejectRequest = (id: number, client: string) => {
        setRequests(prev => prev.filter(r => r.id !== id))
        toast.error(`Solicitud de ${client} rechazada`)
    }

    // -- RECORDATORIO --
    const openReminder = (rental: any) => {
        setReminderMsg(`Hola ${rental.client}, te recordamos que la renta de "${rental.tool}" finalizará próximamente. Por favor prepara el equipo para su devolución. ¡Gracias!`)
        setReminderModal({ open: true, rental })
    }
    const sendReminder = () => {
        toast.success(`Recordatorio enviado a ${reminderModal.rental?.client}`, {
            description: reminderMsg.substring(0, 60) + "..."
        })
        setReminderModal({ open: false, rental: null })
    }

    // -- CHAT: abrir el chat general con el cliente de la renta --
    const openChat = (rental: any) => {
        setChatContact(rental.client)
        setChatOpen(true)
    }

    // -- MARCAR DEVUELTO --
    const handleMarkReturned = (index: number) => {
        const rental = activeRentals[index]
        const completed = { ...rental, status: 'devuelto', returnedAt: new Date().toLocaleDateString('es-MX') }
        setCompletedRentals(prev => [completed, ...prev])
        setActiveRentals(prev => prev.filter((_, i) => i !== index))
        toast.success(`¡Equipo devuelto! "${rental.tool}" marcado como entregado.`, {
            description: `Renta de ${rental.client} completada exitosamente.`
        })
    }

    const handleImageChange = useCallback((file: File | null) => {
        if (!file) return
        if (!file.type.startsWith("image/")) {
            toast.error("Por favor selecciona un archivo de imagen válido")
            return
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error("La imagen no puede superar 5MB")
            return
        }
        const reader = new FileReader()
        reader.onload = (e) => setImagePreview(e.target?.result as string)
        reader.readAsDataURL(file)
    }, [])

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        const file = e.dataTransfer.files[0]
        if (file) handleImageChange(file)
    }, [handleImageChange])

    const openModal = (tool: any = null) => {
        if (tool) {
            setEditingTool(tool)
            setFormData({
                name: tool.name,
                category: tool.category,
                price: tool.price.toString(),
                stock: tool.stock.toString()
            })
            setImagePreview(tool.image || null)
        } else {
            setEditingTool(null)
            setFormData({ name: "", category: "Herramienta Manual", price: "", stock: "1" })
            setImagePreview(null)
        }
        setShowModal(true)
    }

    const handleSaveTool = () => {
        if (!formData.name || !formData.price) {
            toast.error("Por favor completa los campos obligatorios")
            return
        }

        if (editingTool) {
            setInventory(prev => prev.map(t => t.id === editingTool.id ? {
                ...t,
                name: formData.name,
                category: formData.category,
                price: parseInt(formData.price),
                stock: parseInt(formData.stock),
                image: imagePreview || t.image
            } : t))
            toast.success("Equipo actualizado correctamente")
        } else {
            const newTool = {
                id: Date.now(),
                name: formData.name,
                category: formData.category,
                price: parseInt(formData.price),
                stock: parseInt(formData.stock),
                image: imagePreview || undefined
            }
            setInventory(prev => [newTool, ...prev])
            toast.success("Nuevo equipo publicado con éxito")
        }
        setShowModal(false)
    }

    const handleDeleteTool = (id: number) => {
        setInventory(prev => prev.filter(t => t.id !== id))
        toast.error("Equipo eliminado del inventario")
    }

    if (isChecking) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-background">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
                <p className="text-muted-foreground text-sm font-medium animate-pulse">Cargando tu panel de proveedor...</p>
            </div>
        )
    }

    return (
        <>
            {step > 0 && (
                <div className="absolute top-8 w-full max-w-4xl left-1/2 -translate-x-1/2 flex items-center justify-between px-4 z-50">
                    <button onClick={handleBackAuth} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                        <ChevronLeft className="h-4 w-4" /> Atrás
                    </button>
                    <div className="flex items-center gap-2">
                        {[7, 6].map((s) => (
                            <div key={s} className={`h-1.5 rounded-full transition-all duration-500 ${step === s ? "w-8 bg-primary" : "w-2 bg-muted-foreground/20"}`} />
                        ))}
                    </div>
                </div>
            )}

            {(step === 7) && (
                <div className="flex min-h-screen flex-col items-center py-24 px-4 bg-background text-foreground animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="w-full max-w-xl">
                        {step === 7 && (
                            <div className="rounded-3xl border border-white/5 bg-card/50 p-8 animate-in fade-in slide-in-from-right-4 shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
                                
                                <div className="mb-8">
                                    <div className="mb-2 flex items-center gap-3">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                                            <Wrench className="h-6 w-6" />
                                        </div>
                                        <h1 className="font-display text-2xl font-bold tracking-tight">Registro de Proveedor</h1>
                                    </div>
                                    <p className="text-muted-foreground text-sm">Crea tu cuenta para empezar a rentar tus herramientas.</p>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="sm:col-span-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Nombre de la Empresa / Persona</label>
                                        <input
                                            type="text"
                                            placeholder="Ej. Herramientas Plus S.A."
                                            value={form.fullName}
                                            onChange={(e) => {
                                                setForm({ ...form, fullName: e.target.value });
                                                setErrors({ ...errors, fullName: false });
                                            }}
                                            className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none transition-colors ${errors.fullName ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                        />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Teléfono de contacto</label>
                                        <div className="flex gap-2">
                                            <select
                                                value={form.phonePrefix}
                                                onChange={(e) => setForm({ ...form, phonePrefix: e.target.value })}
                                                className="rounded-xl border border-white/10 bg-background px-2 py-3 text-sm focus:border-primary focus:outline-none cursor-pointer"
                                            >
                                                <option value="+52">🇲🇽 +52</option>
                                                <option value="+1">🇺🇸 +1</option>
                                            </select>
                                            <input
                                                type="tel"
                                                placeholder="123 456 7890"
                                                value={form.phone}
                                                onChange={(e) => {
                                                    setForm({ ...form, phone: e.target.value });
                                                    setErrors({ ...errors, phone: false });
                                                }}
                                                className={`w-full flex-1 rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none transition-colors ${errors.phone ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                            />
                                        </div>
                                    </div>
                                    <div className="sm:col-span-2 space-y-4 pt-4 border-t border-white/5">
                                        <h3 className="text-sm font-bold flex items-center gap-2">
                                            <Lock className="h-4 w-4 text-primary" /> Credenciales de Acceso
                                        </h3>
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Correo Electrónico</label>
                                                <input
                                                    type="email"
                                                    placeholder="empresa@ejemplo.com"
                                                    value={form.email}
                                                    onChange={(e) => {
                                                        setForm({ ...form, email: e.target.value });
                                                        setErrors({ ...errors, email: false });
                                                    }}
                                                    className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none transition-colors ${errors.email ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Contraseña</label>
                                                <div className="relative">
                                                    <input
                                                        type={showPassword ? "text" : "password"}
                                                        placeholder="••••••••"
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
                                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors p-1"
                                                    >
                                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                                            <AlertCircle className="h-5 w-5 text-amber-500 shrink-0" />
                                            <p className="text-[11px] text-muted-foreground leading-relaxed">
                                                Tus credenciales son <span className="text-foreground font-bold">privadas y seguras</span>. Úsalas para acceder a tu inventario.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 flex flex-col gap-4">
                                    <Button
                                        onClick={handleNextAuth}
                                        className="gap-2 px-10 py-7 rounded-2xl shadow-xl shadow-primary/20 w-full text-base font-bold"
                                    >
                                        Confirmar Registro <ArrowRight className="h-5 w-5" />
                                    </Button>
                                </div>
                            </div>
                        )}


                    </div>
                </div>
            )}

            {step === 6 && (
                <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 bg-background animate-in fade-in slide-in-from-right-4 duration-500 text-center">
                    <div className="w-full max-w-lg bg-card border border-white/5 p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-success/20 rounded-full blur-3xl group-hover:bg-success/30 transition-colors" />
                        
                        <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-success/10 text-success mb-8">
                            <CheckCircle2 className="h-10 w-10 animate-pulse" />
                        </div>

                        <h2 className="text-3xl font-display font-bold mb-6">
                            ¡Cuenta Creada!
                        </h2>

                        <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                            Tu panel de herramientas está listo. Ahora puedes empezar a publicar tus equipos y gestionar tus rentas.
                        </p>

                        <Button size="lg" className="w-full text-lg rounded-2xl py-8 shadow-xl shadow-primary/20 group" onClick={handleNextAuth}>
                            Ir a mi Inventario <ChevronRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>
                </div>
            )}

            {step === 0 && (
                <>
                    <Navbar />
                    <main className="min-h-screen pb-20 bg-background text-foreground">
                        <div className="mx-auto max-w-[1600px] px-4 py-8 lg:px-8">
                            {/* Header */}
                            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div>
                                    <h1 className="font-display text-2xl font-bold">
                                        Panel de Proveedor
                                    </h1>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Gestiona tu inventario de herramientas y equipos para renta
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">

                                    <Button
                                        size="sm"
                                        className="gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                                        onClick={() => openModal()}
                                    >
                                        <Plus className="h-4 w-4" />
                                        Publicar Equipo
                                    </Button>
                                </div>
                            </div>

                            {/* Pestañas (Tabs) con Estilo Moderno */}
                            <div className="flex gap-8 border-b border-border/50 mb-8 overflow-x-auto animate-in fade-in duration-700">
                                {[
                                    { id: "resumen", label: "Vista General", icon: BarChart3 },
                                    { id: "inventario", label: "Mi Inventario", icon: Package },
                                    { id: "rentas", label: "Rentas Activas", icon: Calendar },
                                    { id: "historial", label: "Historial", icon: History },
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`pb-4 px-2 font-medium text-sm whitespace-nowrap transition-all relative flex items-center gap-2 ${activeTab === tab.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                                    >
                                        <tab.icon className="h-4 w-4" />
                                        {tab.label}
                                        {tab.id === 'rentas' && activeRentals.length > 0 && (
                                            <span className="bg-primary/10 text-primary text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-primary/20">{activeRentals.length}</span>
                                        )}
                                        {activeTab === tab.id && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-t-full shadow-[0_-4px_10px_rgba(var(--primary),0.5)]" />}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                                {/* ================================ TAB: RESUMEN ================================ */}
                        {activeTab === "resumen" && (
                            <>
                                {/* Quick Stats Cards */}
                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    <div className="group rounded-3xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                                                <Wrench className="h-6 w-6" />
                                            </div>
                                            <span className="text-xs font-bold text-success bg-success/10 px-2 py-1 rounded-lg">+12%</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground font-medium">Equipos Totales</p>
                                        <p className="font-display text-3xl font-bold mt-1">{inventory.length}</p>
                                    </div>
                                    <div className="group rounded-3xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 group-hover:scale-110 transition-transform">
                                                <Coins className="h-6 w-6" />
                                            </div>
                                        </div>
                                        <p className="text-sm text-muted-foreground font-medium">Ingresos (Créditos)</p>
                                        <p className="font-display text-3xl font-bold mt-1">1,250</p>
                                    </div>
                                    <div className="group rounded-3xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500 group-hover:scale-110 transition-transform">
                                                <Calendar className="h-6 w-6" />
                                            </div>
                                        </div>
                                        <p className="text-sm text-muted-foreground font-medium">Rentas este mes</p>
                                        <p className="font-display text-3xl font-bold mt-1">32</p>
                                    </div>
                                    <div className="group rounded-3xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-success/10 text-success group-hover:scale-110 transition-transform">
                                                <BarChart3 className="h-6 w-6" />
                                            </div>
                                        </div>
                                        <p className="text-sm text-muted-foreground font-medium">Disponibilidad</p>
                                        <p className="font-display text-3xl font-bold mt-1">85%</p>
                                    </div>
                                </div>

                                <div className="grid lg:grid-cols-3 gap-6">
                                    {/* Recent Requests Section */}
                                    <div className="lg:col-span-2 space-y-4">
                                        <div className="flex items-center justify-between px-2">
                                            <h2 className="font-display text-lg font-bold">Solicitudes de Renta Pendientes</h2>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-primary hover:bg-primary/5 font-bold"
                                                onClick={() => setActiveTab("rentas")}
                                            >
                                                Ver todas
                                            </Button>
                                        </div>
                                        <div className="space-y-3">
                                            {requests.length > 0 ? (
                                                requests.map((req) => (
                                                    <div key={req.id} className="bg-card border border-border px-6 py-5 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 group transition-all hover:border-primary/30 animate-in fade-in slide-in-from-right-4 duration-300">
                                                        <div className="flex items-center gap-4">
                                                            <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground font-bold border border-white/5">
                                                                {req.client.charAt(0)}
                                                            </div>
                                                            <div>
                                                                <h4 className="font-bold">{req.client}</h4>
                                                                <p className="text-xs text-muted-foreground mt-0.5">Solicita: <span className="text-foreground font-medium">{req.tool}</span></p>
                                                            </div>
                                                        </div>
                                                        <div className="text-center sm:text-right">
                                                            <p className="text-sm font-bold text-primary">{req.price}</p>
                                                            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{req.date}</p>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                className="rounded-xl border-white/10 hover:bg-destructive/10 hover:text-destructive transition-colors h-10 px-4"
                                                                onClick={() => handleRejectRequest(req.id, req.client)}
                                                            >
                                                                Rechazar
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                className="rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/10 h-10 px-5 font-bold"
                                                                onClick={() => handleAcceptRequest(req.id, req.client)}
                                                            >
                                                                Aceptar
                                                            </Button>
                                                        </div>
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="p-12 text-center border border-dashed border-border rounded-3xl text-muted-foreground italic">
                                                    No hay solicitudes pendientes en este momento.
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Equipment Health/Notifications */}
                                    <div className="space-y-4">
                                        <h2 className="font-display text-lg font-bold px-2">Estado de Equipos</h2>
                                        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
                                            <div className="flex items-center gap-3 mb-6">
                                                <AlertCircle className="h-5 w-5 text-amber-500" />
                                                <h3 className="font-bold text-sm">Requiere Mantenimiento</h3>
                                            </div>
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between p-3 rounded-2xl bg-background border border-border/50">
                                                    <div className="flex items-center gap-2">
                                                        <div className="h-2 w-2 rounded-full bg-amber-500" />
                                                        <span className="text-xs font-semibold">Cortadora de Plasma</span>
                                                    </div>
                                                    <span className="text-[10px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full font-bold">500h uso</span>
                                                </div>
                                                <div className="flex items-center justify-between p-3 rounded-2xl bg-background border border-border/50">
                                                    <div className="flex items-center gap-2">
                                                        <div className="h-2 w-2 rounded-full bg-red-500" />
                                                        <span className="text-xs font-semibold">Andamio Metálico (4m)</span>
                                                    </div>
                                                    <span className="text-[10px] bg-red-500/10 text-red-500 px-2 py-0.5 rounded-full font-bold">Dañado</span>
                                                </div>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                className="w-full mt-6 text-xs font-bold text-muted-foreground border border-dashed border-border rounded-xl"
                                                onClick={() => toast("Generando reporte...")}
                                            >
                                                Revisar reporte técnico
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* ================================ TAB: INVENTARIO ================================ */}
                        {activeTab === "inventario" && (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {/* Add New Card */}
                                <div
                                    className="border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center p-8 gap-4 hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer group min-h-[300px]"
                                    onClick={() => openModal()}
                                >
                                    <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-300">
                                        <Plus className="h-8 w-8 text-muted-foreground group-hover:text-primary" />
                                    </div>
                                    <div className="text-center">
                                        <h4 className="font-bold text-lg">Nuevo Equipo</h4>
                                        <p className="text-sm text-muted-foreground mt-1">Aumenta tu catálogo de renta</p>
                                    </div>
                                </div>

                                {/* Tool Cards */}
                                {inventory.map((tool) => (
                                    <div key={tool.id} className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative animate-in fade-in zoom-in-95 duration-300">
                                        <div className="aspect-[4/3] bg-muted relative flex items-center justify-center overflow-hidden">
                                            {tool.image ? (
                                                <img src={tool.image} alt={tool.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                            ) : (
                                                <ImageIcon className="h-12 w-12 text-muted-foreground opacity-20" />
                                            )}
                                            <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/5 text-[10px] font-bold uppercase tracking-wider z-10">{tool.category}</div>

                                            <button
                                                className="absolute top-4 right-4 h-8 w-8 rounded-full bg-destructive/10 text-destructive opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive hover:text-white flex items-center justify-center z-10"
                                                onClick={(e) => { e.stopPropagation(); handleDeleteTool(tool.id); }}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                        <div className="p-6">
                                            <div className="flex justify-between items-start mb-2">
                                                <h4 className="font-bold text-lg leading-tight">{tool.name}</h4>
                                                <div className="flex items-center gap-1 text-amber-500 font-bold">
                                                    <Coins className="h-4 w-4" />
                                                    <span>{tool.price}</span>
                                                </div>
                                            </div>
                                            <p className="text-xs text-muted-foreground mb-6">Stock: {tool.stock} unidades disponibles</p>
                                            <div className="flex gap-2">
                                                <Button
                                                    variant="outline"
                                                    className="flex-1 rounded-xl h-10 font-bold border-white/10"
                                                    onClick={() => openModal(tool)}
                                                >
                                                    Editar
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    className="h-10 w-10 p-0 rounded-xl border border-white/10"
                                                    onClick={() => toast.info(`Configuración de ${tool.name}`)}
                                                >
                                                    <Settings className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* ================================ TAB: RENTAS ACTIVAS ================================ */}
                        {activeTab === "rentas" && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between px-2">
                                    <h2 className="font-display text-xl font-bold">Equipos en Posesión de Clientes</h2>
                                    <div className="flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-2xl border border-primary/10">
                                        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                                        <span className="text-sm font-bold text-primary">{activeRentals.length} Rentas Activas</span>
                                    </div>
                                </div>

                                <div className="grid gap-6">
                                    {activeRentals.map((rent, i) => (
                                        <div key={i} className="bg-card border border-border rounded-3xl p-6 flex flex-col lg:flex-row items-center gap-8 group hover:border-primary/20 transition-all">
                                            <div className="h-20 w-20 rounded-2xl bg-muted flex items-center justify-center shrink-0 border border-white/5">
                                                <Package className="h-10 w-10 text-muted-foreground opacity-30" />
                                            </div>

                                            <div className="flex-1 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                                                <div>
                                                    <h4 className="font-bold text-lg">{rent.tool}</h4>
                                                    <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                                                        <User className="h-3.5 w-3.5" /> Clt: {rent.client}
                                                    </p>
                                                </div>

                                                <div>
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Progreso de Renta</span>
                                                        <span className="text-xs font-bold text-primary">
                                                            {rent.endTime ? (
                                                                formatRemainingTime(rent.endTime)
                                                            ) : (
                                                                `Esperando inicio (${rent.price?.match(/\((.*?)\)/)?.[1] || rent.timeLeftStr || `${rent.daysLeft} días`})`
                                                            )}
                                                        </span>
                                                    </div>
                                                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden border border-white/5 relative">
                                                        {rent.endTime ? (
                                                            <div
                                                                className="h-full bg-amber-500 transition-all duration-1000"
                                                                style={{
                                                                    width: `${Math.max(0, Math.min(100, ((rent.endTime - now) / (rent.endTime - (rent.endTime - (rent.endTime - now)))) * 100))}%`
                                                                    // Simplicación para mostrar visual de progreso invertido:
                                                                    // Como no guardamos startTime en el objeto por simplificar la iteración actual, usamos progreso puro de la barra que irá vacíandose con simple flex al 100
                                                                }}
                                                            />
                                                        ) : (
                                                            <div
                                                                className={`h-full transition-all duration-1000 ${rent.status === 'por_devolver' ? 'bg-amber-500' : 'bg-primary'}`}
                                                                style={{ width: `${rent.progress}%` }}
                                                            />
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="flex flex-col justify-center">
                                                    <p className="text-sm font-bold text-foreground">Retorno: {rent.end} Mar</p>
                                                    <p className="text-xs font-medium text-muted-foreground">Monto: {rent.price}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3 w-full lg:w-auto">
                                                <Button
                                                    variant="outline"
                                                    className="flex-1 lg:flex-none rounded-xl border-white/10 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all gap-2"
                                                    onClick={() => openReminder(rent)}
                                                >
                                                    <Bell className="h-4 w-4" />
                                                    Recordar
                                                </Button>

                                                {!rent.endTime && (
                                                    <Button
                                                        variant="ghost"
                                                        className="h-11 w-11 p-0 rounded-xl border border-white/5 bg-primary/10 hover:bg-primary/20 text-primary transition-all"
                                                        title="Iniciar renta"
                                                        onClick={() => handleStartRental(i)}
                                                    >
                                                        <Play className="h-5 w-5 ml-1" />
                                                    </Button>
                                                )}

                                                <Button
                                                    variant="ghost"
                                                    className="h-11 w-11 p-0 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-blue-500/10 hover:text-blue-400 transition-all"
                                                    title="Abrir chat"
                                                    onClick={() => openChat(rent)}
                                                >
                                                    <MessageSquare className="h-5 w-5" />
                                                </Button>

                                                <Button
                                                    variant="ghost"
                                                    className="h-11 w-11 p-0 rounded-xl border border-white/5 bg-success/10 hover:bg-success/20 text-success transition-all"
                                                    title="Marcar como devuelto"
                                                    onClick={() => handleMarkReturned(i)}
                                                >
                                                    <CheckCheck className="h-5 w-5" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ================================ TAB: HISTORIAL ================================ */}
                        {activeTab === "historial" && (
                            <div className="space-y-6">
                                <div className="flex items-center justify-between px-2">
                                    <h2 className="font-display text-xl font-bold">Historial de Transacciones</h2>
                                    <Button variant="ghost" size="sm" className="text-xs font-bold gap-2">
                                        Descargar Todo <ChevronRight className="h-3 w-3" />
                                    </Button>
                                </div>

                                <div className="bg-card border border-border rounded-[2.5rem] overflow-hidden shadow-sm">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="bg-white/[0.02] border-b border-border">
                                                    <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-muted-foreground">Fecha</th>
                                                    <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-muted-foreground">Herramienta</th>
                                                    <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-muted-foreground">Cliente</th>
                                                    <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-muted-foreground text-right">Ingreso</th>
                                                    <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-muted-foreground text-center">Acción</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border">
                                                {[
                                                    { date: "05 Mar, 2024", tool: "Nivel Láser 360", client: "Lucía Méndez", revenue: "85c", status: "completado" },
                                                    { date: "02 Mar, 2024", tool: inventory[0]?.name || "Taladro Bosch 18V", client: "Pedro Salas", revenue: "15c", status: "completado" },
                                                    { date: "28 Feb, 2024", tool: inventory[1]?.name || "Mezcladora Cemento", client: "Constructora ABC", revenue: "120c", status: "completado" },
                                                    { date: "25 Feb, 2024", tool: inventory[2]?.name || "Escalera Telescópica", client: "Juan Pérez", revenue: "10c", status: "completado" },
                                                ].map((row, i) => (
                                                    <tr key={i} className="hover:bg-white/[0.01] transition-colors group">
                                                        <td className="px-8 py-6 text-sm font-medium text-muted-foreground">{row.date}</td>
                                                        <td className="px-8 py-6">
                                                            <div className="flex items-center gap-3">
                                                                <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center border border-white/5 transition-transform group-hover:scale-110">
                                                                    <Package className="h-4 w-4 text-muted-foreground opacity-40" />
                                                                </div>
                                                                <span className="font-bold text-foreground">{row.tool}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-8 py-6 text-sm text-muted-foreground">{row.client}</td>
                                                        <td className="px-8 py-6 text-right">
                                                            <div className="flex items-center justify-end gap-1.5 text-primary font-black">
                                                                <Coins className="h-4 w-4" />
                                                                {row.revenue}
                                                            </div>
                                                        </td>
                                                        <td className="px-8 py-6 text-center">
                                                            <button
                                                                className="text-[11px] font-black uppercase tracking-tighter text-muted-foreground hover:text-primary transition-colors border border-white/10 px-3 py-1.5 rounded-lg bg-white/[0.02]"
                                                                onClick={() => toast.success("Recibo generado para descarga")}
                                                            >
                                                                Ver Recibo
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* --- MODAL RECORDATORIO --- */}
            {reminderModal.open && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setReminderModal({ open: false, rental: null })} />
                    <div className="relative bg-card border border-border w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between p-6 border-b border-border/50">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-2xl bg-primary/10 flex items-center justify-center">
                                    <Bell className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold">Enviar Recordatorio</h3>
                                    <p className="text-xs text-muted-foreground">Para: {reminderModal.rental?.client}</p>
                                </div>
                            </div>
                            <button onClick={() => setReminderModal({ open: false, rental: null })} className="h-8 w-8 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 block">Mensaje</label>
                                <textarea
                                    className="w-full bg-muted/50 border border-border rounded-2xl p-4 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm font-medium"
                                    value={reminderMsg}
                                    onChange={(e) => setReminderMsg(e.target.value)}
                                    placeholder="Escribe tu mensaje..."
                                />
                            </div>
                            <div className="flex gap-3">
                                <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setReminderModal({ open: false, rental: null })}>Cancelar</Button>
                                <Button className="flex-1 rounded-xl gap-2" onClick={sendReminder}>
                                    <Send className="h-4 w-4" /> Enviar
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- CHAT GENERAL (reutilizando ChatProfesional) --- */}
            <ChatProfesional
                externalOpen={chatOpen}
                onExternalOpenChange={setChatOpen}
                openWithContact={chatContact}
            />

            {/* --- MODAL DE AGREGAR/EDITAR --- */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setShowModal(false)} />
                    <div className="relative bg-card border border-border w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
                        <div className="flex items-center justify-between p-8 border-b border-border/50 bg-white/[0.02]">
                            <div>
                                <h3 className="text-xl font-display font-bold">{editingTool ? "Editar Equipo" : "Publicar Nuevo Equipo"}</h3>
                                <p className="text-sm text-muted-foreground">Completa los detalles de tu herramienta</p>
                            </div>
                            <button
                                onClick={() => setShowModal(false)}
                                className="h-10 w-10 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="p-8 space-y-6">
                            {/* Foto del Producto */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Foto del Producto</label>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => handleImageChange(e.target.files?.[0] ?? null)}
                                />
                                {imagePreview ? (
                                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-border group">
                                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                                            <button
                                                type="button"
                                                className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition-colors flex items-center justify-center"
                                                onClick={() => fileInputRef.current?.click()}
                                                title="Cambiar foto"
                                            >
                                                <Edit3 className="h-4 w-4" />
                                            </button>
                                            <button
                                                type="button"
                                                className="h-10 w-10 rounded-full bg-destructive/70 backdrop-blur-md text-white hover:bg-destructive transition-colors flex items-center justify-center"
                                                onClick={() => { setImagePreview(null); if (fileInputRef.current) fileInputRef.current.value = "" }}
                                                title="Eliminar foto"
                                            >
                                                <X className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div
                                        className={`w-full aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 cursor-pointer transition-all ${isDragging
                                            ? "border-primary bg-primary/10 scale-[1.01]"
                                            : "border-border hover:border-primary/50 hover:bg-primary/5"
                                            }`}
                                        onClick={() => fileInputRef.current?.click()}
                                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
                                        onDragLeave={() => setIsDragging(false)}
                                        onDrop={handleDrop}
                                    >
                                        <div className={`h-14 w-14 rounded-2xl flex items-center justify-center transition-all ${isDragging ? "bg-primary/20 scale-110" : "bg-muted"
                                            }`}>
                                            <ImageIcon className={`h-7 w-7 transition-colors ${isDragging ? "text-primary" : "text-muted-foreground"}`} />
                                        </div>
                                        <div className="text-center">
                                            <p className="text-sm font-bold text-foreground">
                                                {isDragging ? "Suelta la imagen aquí" : "Sube una foto del equipo"}
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1">Arrastra o haz clic · PNG, JPG, WEBP · Máx. 5MB</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Nombre del Equipo</label>
                                <input
                                    type="text"
                                    placeholder="Ej. Hidrolavadora Industrial"
                                    className="w-full bg-muted/50 border border-border rounded-2xl h-12 px-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Precio (Créditos/Día)</label>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            placeholder="0"
                                            className="w-full bg-muted/50 border border-border rounded-2xl h-12 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-bold"
                                            value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        />
                                        <Coins className="absolute left-4 top-4 h-4 w-4 text-amber-500" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Unidades (Stock)</label>
                                    <input
                                        type="number"
                                        className="w-full bg-muted/50 border border-border rounded-2xl h-12 px-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-bold"
                                        value={formData.stock}
                                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider ml-1">Categoría</label>
                                <select
                                    className="w-full bg-muted/50 border border-border rounded-2xl h-12 px-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium appearance-none"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    <option>Herramienta Manual</option>
                                    <option>Maquinaria</option>
                                    <option>Acceso</option>
                                    <option>Limpieza</option>
                                    <option>Energía</option>
                                </select>
                            </div>
                        </div>

                        <div className="p-8 bg-white/[0.02] border-t border-border/50 flex gap-3">
                            <Button variant="outline" className="flex-1 rounded-2xl h-12 font-bold" onClick={() => setShowModal(false)}>Cancelar</Button>
                            <Button className="flex-1 rounded-2xl h-12 font-bold gap-2" onClick={handleSaveTool}>
                                <Save className="h-4 w-4" />
                                {editingTool ? "Guardar Cambios" : "Publicar Ahora"}
                            </Button>
                        </div>
                    </div>
                </div>
                )}
            </>
        )}
    </>
    )
}
