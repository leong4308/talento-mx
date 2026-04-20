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
    GraduationCap,
    CheckCircle2,
    ArrowRight,
    MapPin,
    Info,
    Play,
    Image as ImageIcon,
    Award,
    ShieldCheck,
    User,
    Briefcase,
    Code,
    Layers,
    MessageSquare,
    ChevronRight,
    QrCode,
    Smartphone,
    Camera,
    FileCheck,
    Zap,
    FileText,
    UploadCloud,
    AlertCircle,
    CreditCard,
    ChevronLeft,
    X,
    Eye,
    EyeOff,
    Lock,
    Pause,
    Timer,
    Send
} from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"
import { Navbar } from "@/componentes/barra-navegacion"
import { toast } from "sonner"

const earnings = [
    { month: "Oct", amount: 400 },
    { month: "Nov", amount: 650 },
    { month: "Dic", amount: 900 },
    { month: "Ene", amount: 1200 },
    { month: "Feb", amount: 1100 },
]

function getEmbedUrl(url: string) {
    if (!url) return null;
    let videoId = "";
    if (url.includes("youtube.com/watch?v=")) {
        videoId = url.split("v=")[1]?.split("&")[0];
        return `https://www.youtube.com/embed/${videoId}`;
    } else if (url.includes("youtu.be/")) {
        videoId = url.split("youtu.be/")[1]?.split("?")[0];
        return `https://www.youtube.com/embed/${videoId}`;
    } else if (url.includes("vimeo.com/")) {
        videoId = url.split("vimeo.com/")[1]?.split("?")[0];
        return `https://player.vimeo.com/video/${videoId}`;
    }
    return url;
}

export default function NuevoTalentoPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Cargando...</div>}>
            <NuevoTalentoContent />
        </Suspense>
    )
}

function NuevoTalentoContent() {
    const [isRegistered, setIsRegistered] = useState(false)
    const [isChecking, setIsChecking] = useState(true)
    const [appInstalled, setAppInstalled] = useState(true)
    const [showCertificateModal, setShowCertificateModal] = useState(false)
    const [activeTab, setActiveTab] = useState("resumen")
    const [step, setStep] = useState<number>(7)
    const [acceptedTerms, setAcceptedTerms] = useState(false)
    const [form, setForm] = useState({
        experience: "estudiante",
        specialty: "",
        about: "",
        price: "80",
        timeStart: "09:00 AM",
        timeEnd: "06:00 PM",
        days: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
        cardNumber: "",
        cardName: "",
        cardExpiry: "",
        cardCvv: "",
        fullName: "",
        phone: "",
        matricula: "",
        institutionalEmail: "",
        career: "",
        university: "",
        phonePrefix: "+52",
        profilePhoto: "",
        videoUrl: "",
        password: "",
        portfolioImages: ["", "", ""],
        skills: "",
        experienceText: "",
        reviews: []
    })
    const [showPassword, setShowPassword] = useState(false) // Estado para el ojo de la contraseña
    const [errors, setErrors] = useState<Record<string, boolean>>({}) // Estado para campos con error

    useEffect(() => {
        const savedForm = localStorage.getItem("talento_estudiante_form")
        if (savedForm) {
            try { 
                const parsed = JSON.parse(savedForm)
                setForm(prev => ({ 
                    ...prev, 
                    ...parsed,
                    portfolioImages: parsed.portfolioImages || ["", "", ""] // Asegurar que el array exista
                })) 
            } catch (e) { }
        }

        const registered = localStorage.getItem("talento_estudiante_registered") === "true"
        const loggedInRole = localStorage.getItem("talento_user_role")

        // SI YA TIENE UN ROL DIFERENTE, REDIRIGIR A SU PROPIO PANEL
        if (loggedInRole && loggedInRole !== "estudiante") {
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

        if (registered && loggedInRole === "estudiante") {
            setIsRegistered(true)
            setStep(0)
            // Ensure cookie for Navbar sync
            document.cookie = "talento_user_role=estudiante; path=/; max-age=31536000";
        }
        setIsChecking(false)
    }, [])

    useEffect(() => {
        localStorage.setItem("talento_estudiante_form", JSON.stringify(form))
    }, [form])

    const [selectedPreviewDay, setSelectedPreviewDay] = useState("Lun")
    const [selectedPreviewSlot, setSelectedPreviewSlot] = useState<string | null>(null)
    const [toggledActivities, setToggledActivities] = useState<string[]>([])
    const [selectedActivity, setSelectedActivity] = useState<any | null>(null)
    const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: boolean }>({})

    // Estado para la confirmación de entrega
    const [confirmingActivity, setConfirmingActivity] = useState<any | null>(null)

    // NUEVO: Persistencia de actividades completadas
    useEffect(() => {
        const saved = localStorage.getItem("talento_estudiante_activities");
        if (saved) {
            try {
                setToggledActivities(JSON.parse(saved));
            } catch (e) {
                console.error("Error parsing saved activities", e);
            }
        }
    }, []);

    useEffect(() => {
        if (toggledActivities.length > 0) {
            localStorage.setItem("talento_estudiante_activities", JSON.stringify(toggledActivities));
        }
    }, [toggledActivities]);


    const currentActivities = (() => {
        const careerLower = (form.career || "").toLowerCase();
        let activities = [];

        if (careerLower.includes("sistemas") || careerLower.includes("software") || careerLower.includes("computaci")) {
            activities = [
                { title: "Definir e implementar modelo de base de datos relacional", time: "1 Hora", tag: "Teórico", done: false, desc: "Abre el Requirement Doc y diseña el esquema Entidad-Relación considerando las reglas de normalización para una aplicación e-commerce.", linkText: "Reglas de normalización SQL", linkUrl: "https://learn.microsoft.com/es-es/office/troubleshoot/access/database-normalization-description" },
                { title: "Desarrollar y documentar endpoints REST con Swagger", time: "1.5 Horas", tag: "Práctico", done: false, desc: "Crea y prueba nuevos endpoints REST. Asegúrate de implementar correctamente los métodos GET y POST, y de documentarlos usando la especificación OpenAPI.", linkText: "Especificación OpenAPI", linkUrl: "https://swagger.io/specification/" },
                { title: "Realizar Code Review de un Pull Request", time: "30 Mins", tag: "Administrativo", done: false, desc: "Revisa los últimos Pull Requests en el repositorio principal y deja comentarios constructivos sobre el estilo, vulnerabilidades o código espagueti.", linkText: "Mejores prácticas Code Review", linkUrl: "https://google.github.io/eng-practices/review/reviewer/" },
                { title: "Investigar arquitecturas Serverless y Edge Computing", time: "30 Mins", tag: "Opcional", done: false, desc: "Lee acerca de las diferencias de latencia entre el cómputo en la nube estándar y el Edge Computing utilizando Cloudflare Workers o Vercel Edge.", linkText: "Guía de Edge Computing", linkUrl: "https://vercel.com/docs/functions/edge-functions" }
            ];
        } else if (careerLower.includes("derecho") || careerLower.includes("ley") || careerLower.includes("abogad")) {
            activities = [
                { title: "Revisión de amparo directo por violación procesal", time: "1 Hora", tag: "Teórico", done: false, desc: "Examina los legajos asignados, identificando los puntos de controversia principales y buscando jurisprudencia aplicable en el tribunal superior.", linkText: "Semanario Judicial de la SCJN", linkUrl: "https://sjf2.scjn.gob.mx/busqueda-principal-tesis" },
                { title: "Redactar escrito de contestación de demanda", time: "1.5 Horas", tag: "Práctico", done: false, desc: "A partir de un caso ficticio provisto, redacta el escrito inicial de contestación a la demanda, asegurando cumplir con los términos procesales vigentes y oponiendo las excepciones pertinentes.", linkText: "Código Federal de Procedimientos Civiles", linkUrl: "https://www.diputados.gob.mx/LeyesBiblio/pdf/16.pdf" },
                { title: "Acuerdo de confidencialidad (NDA) para empresa", time: "30 Mins", tag: "Administrativo", done: false, desc: "Adapta el formato genérico de Non-Disclosure Agreement (NDA) para un nuevo cliente corporativo que está protegiendo secretos industriales.", linkText: "Contratos y NDAs", linkUrl: "https://www.wipo.int/sme/es/documents/ndas.htm" },
                { title: "Actualizarse sobre la jurisprudencia más reciente", time: "30 Mins", tag: "Opcional", done: false, desc: "Revisa el Semanario Judicial para encontrar nuevas tesis jurisprudenciales de la Suprema Corte relacionadas con derechos laborales y de amparo.", linkText: "Consulta de Jurisprudencia", linkUrl: "https://sjf2.scjn.gob.mx/busqueda-principal-tesis" }
            ];
        } else if (careerLower.includes("diseño") || careerLower.includes("design") || careerLower.includes("arte")) {
            activities = [
                { title: "Crear wireframes interactivos en Figma para E-commerce", time: "1 Hora", tag: "Creatividad", done: false, desc: "Desarrolla la estructura inicial (Low Fidelity) para las 'landing pages' de una tienda en línea enfocándote en optimizar la ruta de compra (Checkout).", linkText: "Mejores prácticas de Checkout UX", linkUrl: "https://www.nngroup.com/articles/checkout-usability/" },
                { title: "Diseño de Design System y Componentes", time: "1.5 Horas", tag: "Práctico", done: false, desc: "Construye una librería de componentes en Figma (Botones, Inputs, Modales) con sus respectivos estados (hover, active, disabled) y tokens de diseño.", linkText: "Guía de Design Systems", linkUrl: "https://m3.material.io/" },
                { title: "Exportación de Assets y Handoff a Developers", time: "30 Mins", tag: "Administrativo", done: false, desc: "Prepara todas las iconografías en formato SVG y asegura que el archivo Figma esté listo para que los programadores inspeccionen márgenes y colores.", linkText: "Handoff para Developers", linkUrl: "https://help.figma.com/hc/en-us/articles/360040028114-Guide-to-developer-handoff" },
                { title: "Búsqueda de ideas en Bento UI y Glassmorphism", time: "30 Mins", tag: "Opcional", done: false, desc: "Explora la tendencia 'Bento Box UI' y crea un moodboard para la nueva aplicación financiera del portafolio.", linkText: "Bento UI Inspiration", linkUrl: "https://bentogrids.com/" }
            ];
        } else if (careerLower.includes("arquitectura") || careerLower.includes("civil")) {
            activities = [
                { title: "Revisar normativas locales y cálculo estructural", time: "1 Hora", tag: "Técnico", done: false, desc: "Haz un checklist técnico verificando los lineamientos de la zona tarifaria y los coeficientes de ocupación (CUS, COS) para el nuevo complejo.", linkText: "Reglamento de Construcción", linkUrl: "https://www.gob.mx/conavi/documentos/reglamento-de-construccion" },
                { title: "Topografía y modelado de terreno en Revit", time: "1.5 Horas", tag: "Práctico", done: false, desc: "A partir de la nube de puntos o las curvas de nivel, modela la superficie topográfica y configura un estudio de asoleamiento.", linkText: "Estudios Solares en Revit", linkUrl: "https://knowledge.autodesk.com/" },
                { title: "Generar cuantificación de obra y materiales", time: "30 Mins", tag: "Administrativo", done: false, desc: "Extrae los volúmenes de concreto, acero estructural y varilla para generar un catálogo de conceptos exportable a Excel/Neodata.", linkText: "Catálogo de conceptos y generadores", linkUrl: "https://www.cmic.org/" },
                { title: "Explorar tendencias del minimalismo arquitectónico", time: "30 Mins", tag: "Opcional", done: false, desc: "Busca casos prácticos sobre arquitectura sostenible y la integración de energías pasivas (ventilación cruzada) en diseño habitacional.", linkText: "Arquitectura Sostenible", linkUrl: "https://www.archdaily.mx/mx/tag/arquitectura-sustentable" }
            ];
        } else if (careerLower.includes("contabilidad") || careerLower.includes("administra") || careerLower.includes("finanzas")) {
            activities = [
                { title: "Conciliación bancaria y revisión de balanza de comprobación", time: "1 Hora", tag: "Teórico", done: false, desc: "Realiza el cruce de los reportes bancarios mensuales contra las facturas (CFDI) ingresadas al sistema ERP para detectar discrepancias y corregirlas.", linkText: "Guía de CFDI de pago", linkUrl: "https://www.sat.gob.mx/consultas/92764/comprobante-de-recepcion-de-pagos" },
                { title: "Presupuesto maestro y Flujo de Efectivo", time: "1.5 Horas", tag: "Práctico", done: false, desc: "Identifica las partidas de ingresos, gastos fijos, variables e impuestos, y proyecta el flujo de caja libre (Free Cash Flow) para los próximos 6 meses.", linkText: "Cash Flow vs Ingresos (HBR)", linkUrl: "https://hbr.org/2015/05/a-refresher-on-free-cash-flow" },
                { title: "Cálculo de impuestos provisionales (ISR e IVA)", time: "30 Mins", tag: "Administrativo", done: true, desc: "Simula el papel de trabajo para presentar una declaración de pagos provisionales mensuales de personas morales de régimen general.", linkText: "Portal de declaraciones SAT", linkUrl: "https://www.sat.gob.mx/personas/declaraciones" },
                { title: "Análisis financiero (Liquidez y Solvencia)", time: "30 Mins", tag: "Opcional", done: false, desc: "Utiliza un balance general ficticio para calcular la prueba ácida y el ROI de la empresa para poder dar recomendaciones a los directivos corporativos.", linkText: "Ratios Financieros básicos", linkUrl: "https://es.investing.com/education/fundamental-analysis/financial-ratios" }
            ];
        } else {
            activities = [
                { title: `Revisión bibliográfica avanzada para ${form.career || "tu sector profesional"}`, time: "1 Hora", tag: "Teórico", done: false, desc: "Investiga el marco legal o el contexto teórico más reciente para tu profesión en revistas académicas y extrae el estado del arte.", linkText: "Google Scholar Académico", linkUrl: "https://scholar.google.com/" },
                { title: "Crear reporte técnico de actividades semanales", time: "1.5 Horas", tag: "Práctico", done: false, desc: "Completa el formato de reporte ejecutivo sobre los avances logrados esta semana en tu área de prácticas profesionales.", linkText: "Formato de Reporte Semanal", linkUrl: "https://example.com/reports/template" },
                { title: "Revisión de correos y seguimiento de tareas", time: "30 Mins", tag: "Administrativo", done: true, desc: "Limpiar bandeja de entrada, responder tickets prioritarios y actualizar el tablero de gestión de proyectos personal.", linkText: "Metodologías de Productividad", linkUrl: "https://todoist.com/es/productivity-methods" },
                { title: "Búsqueda de tendencias e innovación en el sector", time: "30 Mins", tag: "Opcional", done: false, desc: "Lee los últimos 3 artículos de los líderes de opinión en tu industria para proponer una mejora en los procesos de la empresa.", linkText: "Noticias y Tendencias", linkUrl: "https://news.google.com" }
            ];
        }
        return activities;
    })();

    const { pendientesCount, horasCompletadasActividades, totalHorasDisponibles } = (() => {
        let pendientes = 0;
        let sumHoras = 0;
        let totalH = 0;

        currentActivities.forEach(act => {
            const isCompleted = toggledActivities.includes(act.title);
            
            // Lógica inteligente de parsing: detecta si son horas o minutos
            const val = parseFloat(act.time.split(' ')[0]) || 0;
            const isMinutes = act.time.toLowerCase().includes('min');
            const valorHora = isMinutes ? val / 60 : val;
            
            totalH += valorHora;

            if (isCompleted) {
                sumHoras += valorHora;
            } else {
                pendientes++;
            }
        });

        return { 
            pendientesCount: pendientes, 
            horasCompletadasActividades: sumHoras,
            totalHorasDisponibles: totalH
        };
    })();

    // Simulamos que ya tiene algunas horas base ganadas de semanas anteriores
    const HORAS_BASE = 145; 
    const progresoGlobalTotal = HORAS_BASE + horasCompletadasActividades;

    // Función para formatear el tiempo HH:mm:ss
    const formatTime = (totalSeconds: number) => {
        const hrs = Math.floor(totalSeconds / 3600);
        const mins = Math.floor((totalSeconds % 3600) / 60);
        const secs = totalSeconds % 60;
        return `${hrs.toString().padStart(2, '0')}h ${mins.toString().padStart(2, '0')}m ${secs.toString().padStart(2, '0')}s`;
    };

    const availableSlots = [
        { day: "Lun", slots: ["10:00", "11:00", "15:00"] },
        { day: "Mar", slots: ["9:00", "10:00", "14:00", "16:00"] },
        { day: "Mie", slots: ["11:00", "15:00"] },
        { day: "Jue", slots: ["10:00", "14:00", "15:00"] },
        { day: "Vie", slots: ["9:00", "11:00"] },
    ]
    const days = ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"]
    const currentDaySlots = availableSlots.find((d) => d.day === selectedPreviewDay)?.slots || []

    const handleNext = () => {
        if (step === 7) {
            const newErrors: Record<string, boolean> = {
                fullName: !form.fullName,
                phone: !form.phone,
                matricula: !form.matricula,
                university: !form.university,
                career: !form.career,
                institutionalEmail: !form.institutionalEmail,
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

            if (registeredEmails.includes(form.institutionalEmail.toLowerCase())) {
                toast.error("Este correo ya está registrado. Por favor, inicia sesión.", {
                    description: "Si olvidaste tu contraseña, puedes recuperarla en la pantalla de inicio.",
                    duration: 5000,
                });
                setTimeout(() => {
                    window.location.href = "/registro";
                }, 2000);
                return;
            }
            setStep(1)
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
            toast.success("Configuración finalizada. ¡Bienvenido a tu panel!")
            localStorage.setItem("talento_estudiante_registered", "true")
            localStorage.setItem("talento_user_role", "estudiante")
            document.cookie = "talento_user_role=estudiante; path=/; max-age=31536000";
            setIsRegistered(true)
            setStep(0)
        }
        else if (step < 3) {
            setStep(step + 1)
        }
    }
    const handleBack = () => {
        if (isRegistered && (step === 4 || step === 7)) {
            setStep(0)
        }
        else if (step === 1) setStep(7)
        else if (step === 4) setStep(3)
        else if (step === 5) setStep(4)
        else if (step === 6) setStep(5)
        else if (step > 1 && step !== 7) {
            setStep(step - 1)
        } else {
            window.location.href = "/registro"
        }
    }

    const handleWithdraw = () => {
        toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
            loading: 'Procesando retiro de ganancias...',
            success: '¡Retiro procesado! Tus ganancias de nuevo talento se verán reflejadas pronto.',
            error: 'Hubo un problema con la transferencia.',
        })
    }

    const handleConfig = () => {
        toast.info("Cargando configuración del panel...")
    }

    const handleEditProfile = () => {
        toast.info("Abriendo editor de Nuevo Talento...")
        setStep(4)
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

    const handleSaveSchedule = () => {
        toast.success("¡Horarios guardados! Ahora aparecerás en el buscador.")
    }

    const handleVideoPresentation = () => {
        toast.info("Viendo Video de presentación...")
    }

    const handleViewFullProfile = () => {
        toast.info("Generando vista completa del perfil...")
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const handlePortfolioProject = (i: number) => {
        toast.info(`Viendo detalles del Proyecto ${i}...`)
    }


    if (isChecking) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-background">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
                <p className="text-muted-foreground text-sm font-medium animate-pulse">Cargando tu panel de talento...</p>
            </div>
        )
    }

    return (
        <>
            {/* 
            BLOQUEO DE APP - Comentado para uso futuro
            {step > 0 && !appInstalled && (
                <div className="min-h-screen flex items-center justify-center p-4 bg-background animate-in fade-in duration-700">
                    <div className="w-full max-w-5xl bg-primary/5 border border-primary/20 rounded-[3rem] p-8 sm:p-16 flex flex-col items-center text-center gap-10 backdrop-blur-3xl shadow-2xl shadow-primary/10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
                        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />

                        <div className="relative z-10 w-full flex flex-col items-center">
                            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-bold px-5 py-2.5 rounded-full mb-10 uppercase tracking-[0.2em] shadow-lg shadow-primary/5 border border-primary/20">
                                <ShieldCheck className="h-4 w-4" /> Verificación de Talento Requerida
                            </div>

                            <h2 className="text-4xl sm:text-6xl font-display font-bold mb-6 leading-[1.1] tracking-tight">
                                Valida tu perfil <br />
                                <span className="text-primary italic">desde tu celular</span>
                            </h2>

                            <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mb-12 leading-relaxed">
                                Para destacar como nuevo talento, es vital validar tus <span className="text-foreground font-semibold">títulos y documentos oficiales</span>.
                                La App facilita este proceso con escaneo inteligente mediante IA.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mb-16">
                                <div className="bg-card/50 border border-white/5 p-6 rounded-3xl flex flex-col items-center gap-4 group hover:bg-card hover:border-primary/30 transition-all">
                                    <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                        <Camera className="h-7 w-7" />
                                    </div>
                                    <h3 className="font-bold text-lg">Fotos de Perfil</h3>
                                    <p className="text-sm text-muted-foreground">Toma fotos profesionales con guía inteligente de encuadre.</p>
                                </div>
                                <div className="bg-card/50 border border-white/5 p-6 rounded-3xl flex flex-col items-center gap-4 group hover:bg-card hover:border-primary/30 transition-all">
                                    <div className="h-14 w-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                                        <FileCheck className="h-7 w-7" />
                                    </div>
                                    <h3 className="font-bold text-lg">Documentación</h3>
                                    <p className="text-sm text-muted-foreground">Escanea identificaciones y títulos escolares en segundos.</p>
                                </div>
                                <div className="bg-card/50 border border-white/5 p-6 rounded-3xl flex flex-col items-center gap-4 group hover:bg-card hover:border-primary/30 transition-all">
                                    <div className="h-14 w-14 rounded-2xl bg-success/10 flex items-center justify-center text-success group-hover:scale-110 transition-transform">
                                        <Zap className="h-7 w-7" />
                                    </div>
                                    <h3 className="font-bold text-lg">Sin Esperas</h3>
                                    <p className="text-sm text-muted-foreground">Tu perfil será revisado prioritariamente si usas la App.</p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center gap-16 w-full justify-center">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                                    <div className="bg-white p-7 rounded-[3rem] shadow-[0_0_60px_rgba(255,255,255,0.15)] hover:scale-105 transition-transform duration-500 relative z-10">
                                        <img
                                            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://talentomx.app&color=000000&margin=0"
                                            alt="QR para instalar la app"
                                            className="w-48 h-48 sm:w-56 sm:h-56"
                                        />
                                    </div>
                                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-foreground text-background text-[10px] font-black px-4 py-1.5 rounded-full z-20 whitespace-nowrap tracking-tighter uppercase">
                                        Escaneo Seguro Ip6
                                    </div>
                                </div>
                                <div className="flex flex-col gap-6 text-left max-w-sm">
                                    <h4 className="font-display font-bold text-xl mb-2 text-primary">Ventajas para Nuevos Talentos</h4>
                                    <ul className="space-y-4">
                                        <li className="flex items-start gap-3">
                                            <div className="h-6 w-6 rounded-full bg-success/20 flex items-center justify-center text-success shrink-0 mt-0.5">
                                                <ShieldCheck className="h-3.5 w-3.5" />
                                            </div>
                                            <p className="text-sm">Simplifica la carga de tu historial académico.</p>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <div className="h-6 w-6 rounded-full bg-success/20 flex items-center justify-center text-success shrink-0 mt-0.5">
                                                <ShieldCheck className="h-3.5 w-3.5" />
                                            </div>
                                            <p className="text-sm">Acceso a herramientas de edición de portafolio móvil.</p>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <div className="h-6 w-6 rounded-full bg-success/20 flex items-center justify-center text-success shrink-0 mt-0.5">
                                                <ShieldCheck className="h-3.5 w-3.5" />
                                            </div>
                                            <p className="text-sm">Insignia de "Perfil Verificado por App" instantánea.</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <div className="mt-20 flex items-center gap-3 text-primary/40 animate-pulse">
                                <div className="h-2 w-2 rounded-full bg-primary" />
                                <p className="text-xs font-medium uppercase tracking-[0.3em]">Esperando sincronización con la App...</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            */}

            {step > 0 && appInstalled && (
                <div className="absolute top-8 w-full max-w-4xl left-1/2 -translate-x-1/2 flex items-center justify-between px-4 z-50">
                    <button onClick={handleBack} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                        <ChevronLeft className="h-4 w-4" /> Atrás
                    </button>
                    <div className="flex items-center gap-2">
                        {[7, 1, 2, 3, 4, 5, 6].map((s) => (
                            <div key={s} className={`h-1.5 rounded-full transition-all duration-500 ${step === s ? "w-8 bg-primary" : "w-2 bg-muted-foreground/20"}`} />
                        ))}
                    </div>
                </div>
            )}

            {(step === 1 || step === 2 || step === 3 || step === 7) && appInstalled && (
                <div className="flex min-h-screen flex-col items-center py-24 px-4 bg-background text-foreground animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className={`w-full max-w-4xl grid gap-8 lg:grid-cols-[1fr_350px]`}>
                        {/* Lado izquierdo: Formularios */}
                        <div className="flex flex-col gap-6">
                            <div>
                                    <div className="mb-2 flex items-center gap-3">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary">
                                            <GraduationCap className="h-6 w-6" />
                                        </div>
                                        <h1 className="font-display text-2xl font-bold tracking-tight">
                                            {isRegistered ? "Editar Perfil de Nuevo Talento" : "Registro de Nuevo Talento"}
                                        </h1>
                                    </div>
                                    <p className="text-muted-foreground text-sm">
                                        {isRegistered 
                                            ? "Actualiza tu información pública para destacar ante los clientes." 
                                            : "Adquiere tu Plan de Prácticas y empieza a ganar experiencia verificable hoy mismo."}
                                    </p>
                            </div>

                            {step === 7 && (
                                <div className="rounded-3xl border border-white/5 bg-card/50 p-6 animate-in fade-in slide-in-from-right-4">
                                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                                        <User className="h-5 w-5 text-primary" />
                                        Información Personal
                                    </h2>
                                    <p className="text-xs text-muted-foreground mb-6">
                                        Completa tus datos académicos para validar tu perfil de estudiante.
                                    </p>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="sm:col-span-2">
                                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Nombre Completo</label>
                                            <input
                                                type="text"
                                                maxLength={50}
                                                placeholder="Ej. Juan Pérez López"
                                                value={form.fullName}
                                                onChange={(e) => {
                                                    setForm({ ...form, fullName: e.target.value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '') });
                                                    setErrors({ ...errors, fullName: false });
                                                }}
                                                className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none transition-colors ${errors.fullName ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Número de Teléfono</label>
                                            <div className="flex gap-2">
                                                <select
                                                    value={form.phonePrefix || "+52"}
                                                    onChange={(e) => setForm({ ...form, phonePrefix: e.target.value })}
                                                    className="rounded-xl border border-white/10 bg-background px-3 py-3 text-sm focus:border-primary focus:outline-none cursor-pointer"
                                                >
                                                    <option value="+52">🇲🇽 +52</option>
                                                    <option value="+1">🇺🇸 +1</option>
                                                    <option value="+34">🇪🇸 +34</option>
                                                    <option value="+54">🇦🇷 +54</option>
                                                    <option value="+57">🇨🇴 +57</option>
                                                    <option value="+56">🇨🇱 +56</option>
                                                </select>
                                                <input
                                                    type="tel"
                                                    maxLength={10}
                                                    placeholder="961 123 4567"
                                                    value={form.phone}
                                                    onChange={(e) => {
                                                        setForm({ ...form, phone: e.target.value.replace(/[^0-9]/g, '') });
                                                        setErrors({ ...errors, phone: false });
                                                    }}
                                                    className={`w-full flex-1 rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none transition-colors ${errors.phone ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Matrícula</label>
                                            <input
                                                type="text"
                                                maxLength={20}
                                                placeholder="Ej. 202100456"
                                                value={form.matricula}
                                                onChange={(e) => {
                                                    setForm({ ...form, matricula: e.target.value.replace(/[^a-zA-Z0-9-]/g, '').toUpperCase() });
                                                    setErrors({ ...errors, matricula: false });
                                                }}
                                                className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none transition-colors ${errors.matricula ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Universidad</label>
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
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Carrera</label>
                                            <select
                                                value={form.career}
                                                onChange={(e) => {
                                                    setForm({ ...form, career: e.target.value });
                                                    setErrors({ ...errors, career: false });
                                                }}
                                                className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-1 appearance-none cursor-pointer transition-colors ${errors.career ? "border-red-500 bg-red-500/5 focus:border-red-500 focus:ring-red-500" : "border-white/10 focus:border-primary focus:ring-primary"}`}
                                            >
                                                <option value="" disabled>Selecciona tu carrera</option>
                                                <option value="Ingeniería en Sistemas Computacionales / Software">Ingeniería en Sistemas Computacionales / Software</option>
                                                <option value="Licenciatura en Derecho o Leyes">Licenciatura en Derecho o Leyes</option>
                                                <option value="Licenciatura en Diseño Gráfico / Artes">Licenciatura en Diseño Gráfico / Artes</option>
                                                <option value="Arquitectura e Ingeniería Civil">Arquitectura e Ingeniería Civil</option>
                                                <option value="Contabilidad, Administración y Finanzas">Contabilidad, Administración y Finanzas</option>
                                                <option value="Medicina o Ciencias de la Salud">Medicina o Ciencias de la Salud</option>
                                                <option value="Licenciatura en Psicología">Licenciatura en Psicología</option>
                                                <option value="Otra Carrera General">Otra licenciatura o ingeniería...</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* SECCIÓN DE CREDENCIALES */}
                                    <div className="mt-8 pt-8 border-t border-white/5 space-y-6">
                                        <h3 className="text-lg font-bold flex items-center gap-2">
                                            <Lock className="h-5 w-5 text-primary" />
                                            Credenciales de acceso
                                        </h3>
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Correo Institucional</label>
                                                <input
                                                    type="email"
                                                    maxLength={40}
                                                    placeholder="ejemplo@universidad.edu.mx"
                                                    value={form.institutionalEmail}
                                                    onChange={(e) => {
                                                        setForm({ ...form, institutionalEmail: e.target.value.replace(/\s/g, '').toLowerCase() });
                                                        setErrors({ ...errors, institutionalEmail: false });
                                                    }}
                                                    className={`w-full rounded-xl border bg-background px-4 py-3 text-sm focus:outline-none transition-colors ${errors.institutionalEmail ? "border-red-500 bg-red-500/5 focus:border-red-500" : "border-white/10 focus:border-primary"}`}
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Contraseña</label>
                                                <div className="relative">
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
                                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors p-1"
                                                    >
                                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* ALERTA DE SEGURIDAD */}
                                    <div className="mt-6 flex items-start gap-4 p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20 shadow-lg animate-in slide-in-from-top-4 duration-700">
                                        <AlertCircle className="h-6 w-6 text-amber-500 shrink-0 mt-0.5" />
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em] mb-1">Guarda tus credenciales</p>
                                            <p className="text-[11px] text-muted-foreground leading-relaxed">
                                                Tu <span className="text-foreground font-bold underline decoration-primary/30">Correo Institucional</span> y <span className="text-foreground font-bold underline decoration-primary/30">Contraseña</span> son tus llaves de acceso. ¡Anótalas y no las olvides!
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-8 flex justify-end">
                                        <Button
                                            onClick={handleNext}
                                            className="gap-2 px-10 py-7 rounded-2xl shadow-xl shadow-primary/20 w-full sm:w-auto text-base font-bold"
                                        >
                                            Continuar Registro <ArrowRight className="h-5 w-5" />
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {step === 1 && (
                                <div className="rounded-3xl border border-white/5 bg-card/50 p-6 animate-in fade-in slide-in-from-right-4">
                                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                                        <FileText className="h-5 w-5 text-primary" />
                                        Validacion de Identidad (KYC)
                                    </h2>
                                    <p className="text-xs text-muted-foreground mb-6">
                                        Por seguridad de la comunidad, necesitamos validar tu identidad antes de permitirte dar servicios. Tus datos están encriptados y protegidos.
                                    </p>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block">INE o Pasaporte</label>
                                            <div className="border-2 border-dashed border-white/10 hover:border-primary/50 transition-colors rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer bg-black/20">
                                                <UploadCloud className="h-8 w-8 text-muted-foreground mb-3" />
                                                <p className="text-sm font-semibold">Sube el frente y reverso de tu INE</p>
                                                <p className="text-[11px] text-muted-foreground mt-1">Formatos: JPG, PNG o PDF (Max. 5MB)</p>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block">Comprobante de Domicilio</label>
                                            <div className="border-2 border-dashed border-white/10 hover:border-primary/50 transition-colors rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer bg-black/20">
                                                <UploadCloud className="h-8 w-8 text-muted-foreground mb-3" />
                                                <p className="text-sm font-semibold">Recibo de luz, agua o internet</p>
                                                <p className="text-[11px] text-muted-foreground mt-1">No mayor a 3 meses de antigüedad</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-8 flex justify-end">
                                        <Button onClick={handleNext} className="gap-2 px-8">
                                            Continuar <ShieldCheck className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="rounded-3xl border border-white/5 bg-card/50 p-6 animate-in fade-in slide-in-from-right-4">
                                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                                        <CreditCard className="h-5 w-5 text-primary" />
                                        Metodo de Pago
                                    </h2>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Numero de Tarjeta</label>
                                            <input
                                                type="text"
                                                maxLength={19}
                                                placeholder="0000 0000 0000 0000"
                                                value={form.cardNumber}
                                                onChange={(e) => {
                                                    const formatted = e.target.value.replace(/\D/g, '').match(/.{1,4}/g)?.join(' ') || '';
                                                    setForm({ ...form, cardNumber: formatted.substring(0, 19) });
                                                }}
                                                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Nombre en la tarjeta</label>
                                            <input
                                                type="text"
                                                maxLength={50}
                                                placeholder="Ej. Juan Perez"
                                                value={form.cardName}
                                                onChange={(e) => setForm({ ...form, cardName: e.target.value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').toUpperCase() })}
                                                className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">Expiracion (MM/AA)</label>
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
                                                    className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1 block">CVV</label>
                                                <input
                                                    type="text"
                                                    placeholder="123"
                                                    maxLength={4}
                                                    value={form.cardCvv}
                                                    onChange={(e) => setForm({ ...form, cardCvv: e.target.value })}
                                                    className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-8 flex justify-end">
                                        <Button onClick={handleNext} className="gap-2 px-8">
                                            Revisar y Confirmar
                                        </Button>
                                    </div>
                                </div>
                            )}


                            {step === 3 && (
                                <div className="rounded-3xl border border-primary/20 bg-primary/5 p-6 animate-in fade-in slide-in-from-right-4">
                                    <h2 className="text-lg font-bold mb-4">Terminos y Acuerdos de Experiencia</h2>
                                    <p className="text-sm text-foreground leading-relaxed mb-6">
                                        Al suscribirte a TalentoMX como "Nuevo Talento", entiendes que nuestra meta conjunta es ayudarte a construir un historial verificable que atraiga a cientos de futuros clientes.
                                    </p>

                                    <div className="bg-background/50 border border-white/5 rounded-xl p-5 mb-6 space-y-4">
                                        <div className="flex gap-3">
                                            <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                                            <p className="text-sm text-muted-foreground">Me comprometo a brindar <strong className="text-foreground">Sesiones de Evaluacion Gratuitas</strong> a usuarios referidos por la plataforma, con el objetivo exclusivo de acumular horas de experiencia avaladas y recibir mis primeras reseñas.</p>
                                        </div>
                                        <div className="flex gap-3">
                                            <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                                            <p className="text-sm text-muted-foreground">Entiendo que despues de mis primeras 5 reseñas positivas, mi cuenta se graduara automaticamente permitiendome cobrar los creditos completos.</p>
                                        </div>
                                        <div className="flex gap-3">
                                            <AlertCircle className="h-5 w-5 text-amber-500 shrink-0" />
                                            <p className="text-sm text-muted-foreground">Si no asisto a mis sesiones de practica acordadas, la plataforma podra suspender mi cuenta para garantizar la calidad del servicio.</p>
                                        </div>
                                    </div>

                                    <label className="flex items-start gap-3 cursor-pointer p-4 rounded-xl border border-primary/20 bg-primary/10 hover:bg-primary/20 transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={acceptedTerms}
                                            onChange={(e) => setAcceptedTerms(e.target.checked)}
                                            className="mt-1 h-5 w-5 rounded border-primary bg-background text-primary focus:ring-primary"
                                        />
                                        <div>
                                            <p className="text-sm font-bold text-primary">Acepto los Términos de Práctica Profesional</p>
                                            <p className="text-[11px] text-muted-foreground mt-0.5">Autorizo el cargo recurrente mensual de $500 MXN hasta cancelar la suscripción.</p>
                                        </div>
                                    </label>

                                    <div className="mt-8 flex justify-end">
                                        <Button
                                            onClick={handleNext}
                                            disabled={!acceptedTerms}
                                            className={`gap-2 px-8 ${acceptedTerms ? 'bg-primary' : 'bg-muted-foreground/30 text-white/50 cursor-not-allowed'}`}
                                        >
                                            Pagar Suscripcion y Comenzar
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Lado derecho: Resumen del Pedido */}
                        {true && (
                            <div className="flex flex-col gap-6 lg:block hidden">
                                <div className="sticky top-24 rounded-3xl border border-white/5 bg-card/30 p-6 backdrop-blur-md">
                                    <h3 className="font-display font-bold text-lg mb-4">Resumen de Subscripcion</h3>

                                    <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/5">
                                        <div>
                                            <p className="font-semibold text-sm">Plan de Practicas</p>
                                            <p className="text-[10px] text-muted-foreground">Renovacion automatica (Mensual)</p>
                                        </div>
                                        <p className="font-bold">$500</p>
                                    </div>

                                    <ul className="space-y-3 mb-6">
                                        <li className="flex items-start gap-2 text-sm text-muted-foreground">
                                            <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                                            Generacion de experiencia valida
                                        </li>
                                        <li className="flex items-start gap-2 text-sm text-muted-foreground">
                                            <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                                            Trafico de clientes referidos (Gratis)
                                        </li>
                                        <li className="flex items-start gap-2 text-sm text-muted-foreground">
                                            <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                                            Perfil destacado en "Nuevos Talentos"
                                        </li>
                                        <li className="flex items-start gap-2 text-sm text-muted-foreground">
                                            <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                                            Calificaciones auditadas y certificadas
                                        </li>
                                    </ul>

                                    <div className="flex justify-between items-center font-black text-lg text-primary pt-4 border-t border-white/5">
                                        <p>Total Mensual:</p>
                                        <p>$500 <span className="text-xs">MXN</span></p>
                                    </div>

                                    <div className="mt-4 flex items-start gap-2 p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                                        <Info className="h-4 w-4 shrink-0 mt-0.5" />
                                        <p className="text-[10px] leading-relaxed font-medium">Cuentas con garantía de 7 días. Cancela en cualquier momento sin compromisos a largo plazo.</p>
                                    </div>
                                </div>
                            </div>
                        )}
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
                                Ahora nuestro equipo de moderación <span className="text-foreground font-semibold">validará tu perfil de talento</span> para garantizar la calidad en la plataforma.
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
                            Entendido, ir al Perfil <ChevronRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>

                        <p className="mt-6 text-xs text-muted-foreground uppercase tracking-widest font-bold opacity-50">
                            Tiempo estimado de respuesta: &lt; 24 horas
                        </p>
                    </div>
                </div>
            )}

            {step === 4 && appInstalled && (
                <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 bg-background animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="text-center mb-10 max-w-xl">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
                            <GraduationCap className="h-6 w-6" />
                        </div>
                        <h2 className="text-3xl font-display font-bold mb-3">
                            {isRegistered ? "Actualiza tu perfil público" : "Comienza tu carrera como Nuevo Talento"}
                        </h2>
                        <p className="text-muted-foreground">Esta información es la que verán los clientes al buscarte en la plataforma.</p>
                    </div>

                    <div className="w-full max-w-xl grid gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tu Especialidad Principal</label>
                            <input
                                type="text"
                                maxLength={60}
                                placeholder="Ej. Abogado Corporativo, Fontanero Certificado..."
                                value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                                className="w-full bg-card/50 border border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Sobre Ti (Biografía)</label>
                            <textarea
                                rows={4} placeholder="Describe tus estudios, proyectos y por qué deben elegirte..."
                                value={form.about} onChange={(e) => setForm({ ...form, about: e.target.value })}
                                className="w-full bg-card/50 border border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-primary focus:outline-none transition-all resize-none"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tarifa Deseada (Créditos por hora - Recomendamos tarifas competitivas)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">$</span>
                                <input
                                    type="text"
                                    placeholder="0.00"
                                    value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value.replace(/[^0-9.]/g, '') })}
                                    className="w-full bg-card/50 border border-white/5 rounded-2xl p-4 pl-8 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Tus Habilidades (Separadas por comas)</label>
                            <input
                                type="text"
                                placeholder="Ej. Diseño UI/UX, JavaScript, React, Trabajo en equipo..."
                                value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })}
                                className="w-full bg-card/50 border border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Proyectos Destacados (Ej. Proyecto Final, Prácticas...)</label>
                            <input
                                type="text"
                                placeholder="Ej. Sistema para PYMES (2023), Prácticas en Startup (2022)..."
                                value={form.experienceText} onChange={(e) => setForm({ ...form, experienceText: e.target.value })}
                                className="w-full bg-card/50 border border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                            />
                        </div>

                        {/* Foto de Perfil */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Foto de Perfil</label>
                            <div className="relative flex items-center gap-4">
                                <div className="h-20 w-20 rounded-2xl bg-card border border-white/5 flex items-center justify-center overflow-hidden shrink-0">
                                    {form.profilePhoto ? (
                                        <img src={form.profilePhoto} alt="Preview" className="h-full w-full object-cover" />
                                    ) : (
                                        <Camera className="h-8 w-8 text-muted-foreground/30" />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <div className="flex gap-2 mb-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            className="flex-1 gap-2 bg-background border-dashed border-white/20 hover:border-primary/50"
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
                                    </div>
                                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest opacity-60">Sube una foto JPG/PNG máx 2MB.</p>
                                </div>
                            </div>
                        </div>

                        {/* Video de Presentación */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Video de Presentación (YouTube / Loom / Google Drive)</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Escribe el link de tu video de presentación..."
                                    value={form.videoUrl}
                                    onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                                    className="w-full bg-card/50 border border-white/5 rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                                />
                                <Play className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                            </div>
                        </div>

                        {/* Portafolio (3 fotos) */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Portafolio (3 Imágenes Destacadas)</label>
                            <div className="grid grid-cols-3 gap-4">
                                {[0, 1, 2].map((i) => (
                                    <div key={i} className="flex flex-col gap-2">
                                        <div className="aspect-square rounded-2xl bg-card border border-white/5 flex items-center justify-center overflow-hidden relative group cursor-pointer"
                                            onClick={() => document.getElementById(`portfolio-upload-${i}`)?.click()}
                                        >
                                            {form.portfolioImages?.[i] ? (
                                                <img src={form.portfolioImages[i]} alt={`Project ${i + 1}`} className="h-full w-full object-cover" />
                                            ) : (
                                                <div className="flex flex-col items-center gap-2">
                                                    <UploadCloud className="h-6 w-6 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                                                    <span className="text-[8px] font-bold text-muted-foreground/50 uppercase tracking-tighter">Subir archivo</span>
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
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 w-full max-w-xs">
                        <Button size="lg" className="w-full text-lg rounded-2xl py-6 shadow-xl" disabled={!form.specialty || !form.about || !form.price || !form.skills} onClick={handleNext}>
                            {isRegistered ? "Guardar y Continuar" : "Siguiente"} <ArrowRight className="h-5 w-5 ml-2" />
                        </Button>
                    </div>
                </div>
            )}

            {step === 5 && appInstalled && (
                <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 bg-background animate-in fade-in slide-in-from-right-4 duration-500">
                    <div className="text-center mb-10 max-w-xl">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-success/10 text-success mb-4">
                            <Calendar className="h-6 w-6" />
                        </div>
                        <h2 className="text-3xl font-display font-bold mb-3">Define tu disponibilidad</h2>
                        <p className="text-muted-foreground">Sube tus horarios para que los clientes puedan agendar sesiones contigo.</p>
                    </div>

                    <div className="w-full max-w-2xl bg-card border border-white/5 p-8 rounded-3xl shadow-xl">
                        <div className="mb-8">
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4 block">Días de Trabajo</label>
                            <div className="flex flex-wrap gap-3">
                                {["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"].map((day) => {
                                    const isSelected = form.days.includes(day)
                                    return (
                                        <button
                                            key={day}
                                            onClick={() => {
                                                const newDays = isSelected ? form.days.filter(d => d !== day) : [...form.days, day]
                                                setForm({ ...form, days: newDays })
                                            }}
                                            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${isSelected ? 'bg-primary text-primary-foreground shadow-md' : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground'}`}
                                        >
                                            {day}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-8">
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                                    <Clock className="h-4 w-4" /> Hora de Inicio
                                </label>
                                <select
                                    className="w-full bg-background border border-white/10 rounded-xl p-4 outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                                    value={form.timeStart} onChange={(e) => setForm({ ...form, timeStart: e.target.value })}
                                >
                                    <option>07:00 AM</option><option>08:00 AM</option><option>09:00 AM</option><option>10:00 AM</option>
                                    <option>11:00 AM</option><option>12:00 PM</option><option>01:00 PM</option><option>02:00 PM</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                                    <Clock className="h-4 w-4" /> Hora de Cierre
                                </label>
                                <select
                                    className="w-full bg-background border border-white/10 rounded-xl p-4 outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                                    value={form.timeEnd} onChange={(e) => setForm({ ...form, timeEnd: e.target.value })}
                                >
                                    <option>04:00 PM</option><option>05:00 PM</option><option>06:00 PM</option><option>07:00 PM</option>
                                    <option>08:00 PM</option><option>09:00 PM</option><option>10:00 PM</option><option>11:00 PM</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 w-full max-w-xs">
                        <Button size="lg" className="w-full text-lg rounded-2xl py-6 shadow-xl" onClick={handleNext}>
                            {isRegistered ? "Guardar Cambios" : "Finalizar Perfil"} <CheckCircle2 className="h-5 w-5 ml-2" />
                        </Button>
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
                                        Mi Panel de Nuevo Talento
                                    </h1>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Bienvenido de vuelta -{" "}
                                        <span className="font-medium text-primary">{form.specialty || "Nuevo Talento"}</span>
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="sm" className="gap-2 bg-transparent" asChild>
                                        <Link href="/">
                                            <Home className="h-4 w-4" />
                                            Inicio
                                        </Link>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="gap-2 bg-transparent"
                                        onClick={() => setStep(7)}
                                    >
                                        <Settings className="h-4 w-4" />
                                        Configuracion
                                    </Button>

                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="flex gap-6 border-b border-border/50 mb-8 overflow-x-auto">
                                <button
                                    onClick={() => setActiveTab("perfil")}
                                    className={`pb-4 px-2 font-medium text-sm whitespace-nowrap transition-colors relative ${activeTab === 'perfil' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                                >
                                    Mi Perfil Público
                                    {activeTab === 'perfil' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-t-full" />}
                                </button>
                                <button
                                    onClick={() => setActiveTab("certificado")}
                                    className={`pb-4 px-2 font-medium text-sm whitespace-nowrap transition-colors relative ${activeTab === 'certificado' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                                >
                                    Certificado 300 Hrs
                                    {activeTab === 'certificado' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-t-full" />}
                                </button>
                                <button
                                    onClick={() => setActiveTab("resumen")}
                                    className={`pb-4 px-2 font-medium text-sm whitespace-nowrap transition-colors relative ${activeTab === 'resumen' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                                >
                                    Resumen del negocio
                                    {activeTab === 'resumen' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-t-full" />}
                                </button>
                            </div>

                            <div className="flex flex-col gap-6">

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
                                                                <h2 className="text-3xl font-display font-bold">Carlos</h2>
                                                                <div className="flex items-center gap-1.5 bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                                                                    <Star className="h-4 w-4" /> Nuevo Talento
                                                                </div>
                                                            </div>
                                                            <p className="text-lg text-muted-foreground font-medium">{form.specialty || "Nuevo Talento Individual"}</p>
                                                        </div>
                                                        <Button
                                                            className="gap-2 shadow-lg hover:shadow-xl transition-all w-full sm:w-auto"
                                                            onClick={handleEditProfile}
                                                        >
                                                            Editar Perfil
                                                        </Button>
                                                    </div>

                                                    <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-foreground/80 bg-background/50 p-4 rounded-2xl border border-white/5 inline-flex backdrop-blur-sm">
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex items-center justify-center bg-amber-500/10 rounded-full w-8 h-8">
                                                                <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                                                            </div>
                                                            <div>
                                                                <span className="font-bold block leading-none">4.9</span>
                                                                <span className="text-muted-foreground text-[10px] uppercase tracking-wider font-semibold">127 Reseñas</span>
                                                            </div>
                                                        </div>
                                                        <div className="w-px h-8 bg-border hidden sm:block"></div>
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex items-center justify-center bg-primary/10 rounded-full w-8 h-8">
                                                                <MapPin className="h-4 w-4 text-primary" />
                                                            </div>
                                                            <div>
                                                                <span className="font-bold block leading-none">México</span>
                                                                <span className="text-muted-foreground text-[10px] uppercase tracking-wider font-semibold">Ciudad de México</span>
                                                            </div>
                                                        </div>
                                                        <div className="w-px h-8 bg-border hidden sm:block"></div>
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex items-center justify-center bg-success/10 rounded-full w-8 h-8">
                                                                <Briefcase className="h-4 w-4 text-success" />
                                                            </div>
                                                            <div>
                                                                <span className="font-bold block leading-none">Nuevo Talento</span>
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
                                                        <Info className="h-6 w-6 text-primary" /> Sobre mí
                                                    </h3>
                                                    <p className="text-muted-foreground leading-relaxed text-lg bg-card p-8 rounded-3xl border border-white/5 whitespace-pre-line shadow-sm">
                                                        {form.about || "Aún no has escrito tu biografía."}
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
                                                            onClick={handleVideoPresentation}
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
                                                                        handlePortfolioProject(i + 1)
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

                                                {/* Sección 1: Habilidades Técnicas */}
                                                <div>
                                                    <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                                                        <Code className="h-6 w-6 text-primary" /> Habilidades Destacadas
                                                    </h3>
                                                    <div className="flex flex-wrap gap-3 bg-card p-8 rounded-3xl border border-white/5 shadow-sm">
                                                        {(form.skills || "Diseño UI/UX, JavaScript Moderno, Trabajo en Equipo, Aprendizaje Rápido, Inglés Técnico, Adaptabilidad").split(',').map((skill) => (
                                                            <div key={skill.trim()} className="bg-background/50 border border-primary/20 px-4 py-2 rounded-xl text-sm font-semibold text-foreground flex items-center gap-2 shadow-sm transition-all hover:translate-y-[-2px] hover:bg-primary/5">
                                                                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                                                {skill.trim()}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Sección 2: Experiencia/Proyectos */}
                                                <div>
                                                    <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                                                        <Layers className="h-6 w-6 text-primary" /> Proyectos y Prácticas
                                                    </h3>
                                                    <div className="space-y-6">
                                                        {form.experienceText ? (
                                                            <div className="bg-card p-8 rounded-3xl border border-white/5 whitespace-pre-line text-muted-foreground leading-relaxed shadow-sm">
                                                                {form.experienceText}
                                                            </div>
                                                        ) : (
                                                            <div className="space-y-6">
                                                                {[
                                                                    { title: "Proyecto Final de Carrera", detail: "Sistema de gestión para PYMES", year: "2023" },
                                                                    { title: "Prácticas Profesionales", detail: "Asistente de Desarrollo en Startup X", year: "2022" }
                                                                ].map((proj, i) => (
                                                                    <div key={i} className="bg-card p-6 rounded-3xl border border-white/5 flex gap-6 items-center group hover:border-primary/30 transition-all shadow-sm">
                                                                        <div className="h-14 w-14 rounded-2xl bg-success/10 flex items-center justify-center shrink-0 group-hover:bg-success/20 transition-colors">
                                                                            <Briefcase className="h-6 w-6 text-success" />
                                                                        </div>
                                                                        <div className="flex-1">
                                                                            <h4 className="font-bold text-lg">{proj.title}</h4>
                                                                            <p className="text-muted-foreground text-sm">{proj.detail} • {proj.year}</p>
                                                                        </div>
                                                                        <ChevronRight className="h-5 w-5 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Sección 3: Educación */}
                                                <div>
                                                    <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                                                        <GraduationCap className="h-6 w-6 text-primary" /> Educación Académica
                                                    </h3>
                                                    <div className="bg-card p-8 rounded-3xl border border-white/5 shadow-sm space-y-8">
                                                        <div className="flex gap-4 items-start relative before:absolute before:left-[19px] before:top-10 before:bottom-[-20px] before:w-0.5 before:bg-border/50 last:before:hidden">
                                                            <div className="mt-1 h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 z-10 border border-primary/20">
                                                                <GraduationCap className="h-5 w-5 text-primary" />
                                                            </div>
                                                            <div>
                                                                <h4 className="font-bold">{form.career || "Carrera no especificada"}</h4>
                                                                <p className="text-muted-foreground text-sm">{form.university || "Universidad no especificada"} • Estudiante Activo</p>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-4 items-start">
                                                            <div className="mt-1 h-10 w-10 rounded-xl bg-success/10 flex items-center justify-center shrink-0 z-10 border border-success/20">
                                                                <ShieldCheck className="h-5 w-5 text-success" />
                                                            </div>
                                                            <div>
                                                                <h4 className="font-bold">Certificado en Desarrollo Web Full Stack</h4>
                                                                <p className="text-muted-foreground text-sm">Platzi / Udemy • 2022</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Sección 4: Reseñas */}
                                                <div>
                                                    <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
                                                        <MessageSquare className="h-6 w-6 text-primary" /> Recomendaciones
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
                                                                    < ImageIcon className="h-6 w-6 text-white/5 opacity-40 shrink-0" />
                                                                    <span className="absolute inset-0 flex items-center justify-center text-white/10 text-[6px] uppercase font-black tracking-widest translate-y-3">Image</span>
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                                                                        <h3 className="text-lg font-display font-bold text-white tracking-tight truncate">Dr. Roberto Meza</h3>
                                                                        <div className="flex items-center gap-1 bg-primary/20 text-primary text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter shrink-0">
                                                                            <Star className="h-2.5 w-2.5" /> Nuevo Talento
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
                                                                        <span className="text-primary text-[10px] font-black uppercase tracking-tight">Candidato Promesa</span>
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


                                {activeTab === "certificado" && (
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 py-6 mb-12">
                                        {/* Columna Izquierda: Reloj y Certificado compactado */}
                                        <div className="flex flex-col gap-6 lg:col-span-5 xl:col-span-4 shrink-0">
                                            {/* Reloj de Actividades (Basado en Créditos Reales) */}
                                            <div className="bg-card border border-border rounded-3xl p-8 shadow-sm flex flex-col items-start justify-center relative overflow-hidden h-auto group/timer">
                                                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />

                                                <div className="flex items-start justify-between w-full mb-8 relative z-10">
                                                    <div className="flex flex-col items-start text-left">
                                                        <h2 className="text-xl font-display font-bold text-foreground mb-1">Jornada Diaria</h2>
                                                        <p className="text-muted-foreground text-[11px] uppercase tracking-wider font-bold">Meta: Completar 2 Horas de valor</p>
                                                    </div>
                                                    <div className="p-3 rounded-2xl bg-primary/10 text-primary shrink-0 opacity-80">
                                                        <Award className="h-6 w-6" />
                                                    </div>
                                                </div>

                                                <div className="w-full">
                                                    <div className="flex items-center justify-between mb-3">
                                                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                                            {horasCompletadasActividades >= 2 ? (
                                                                <span className="text-success flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Meta de hoy cumplida</span>
                                                            ) : (
                                                                <span className="text-amber-500/80">Créditos de hoy</span>
                                                            )}
                                                        </span>
                                                        <span className="text-sm font-bold text-primary tracking-widest tabular-nums">
                                                            {formatTime(horasCompletadasActividades * 3600)}
                                                        </span>
                                                    </div>
                                                    <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden border border-white/5 relative">
                                                        <div
                                                            className={`h-full transition-all duration-700 ease-out shadow-[0_0_10px_rgba(var(--primary),0.3)] ${horasCompletadasActividades >= 2 ? 'bg-success shadow-success/20' : 'bg-primary'}`}
                                                            style={{ width: `${Math.min((horasCompletadasActividades / 2) * 100, 100)}%` }} // Meta 2h
                                                        />
                                                    </div>
                                                    <div className="flex justify-between mt-2 text-xs font-bold">
                                                        <span className="text-muted-foreground/30">0h</span>
                                                        <div className="flex items-center gap-1 text-muted-foreground/60">
                                                            <span>Avance diario</span>
                                                            <div className="h-1 w-1 rounded-full bg-muted-foreground/30" />
                                                            <span>2h Meta</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Sección del Certificado */}
                                            <div className="bg-gradient-to-br from-card to-card border border-border rounded-3xl p-8 shadow-sm flex flex-col h-full relative overflow-hidden">
                                                <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/5 rounded-full blur-3xl" />

                                                <div className="flex items-start justify-between mb-6 relative z-10">
                                                    <div>
                                                        <h3 className="text-xl font-display font-bold mb-1">Certificado de Aprobación</h3>
                                                        <p className="text-[11px] text-muted-foreground uppercase tracking-widest font-bold">Progreso global de 300 Horas</p>
                                                    </div>
                                                    <div className="bg-amber-500/10 text-amber-500 p-3 rounded-2xl shrink-0">
                                                        <Award className="h-6 w-6" />
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-2 gap-4 mb-4 relative z-10">
                                                    <div className="bg-success/5 border border-success/20 rounded-2xl p-4 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-sm shadow-success/10">
                                                        <div className="absolute inset-0 bg-success/10 blur-xl" />
                                                        <p className="text-muted-foreground text-[10px] uppercase font-bold tracking-wider mb-2 relative z-10">Horas Totales</p>
                                                        <p className="text-3xl font-display font-bold text-success relative z-10">
                                                            {Math.floor(progresoGlobalTotal)} <span className="text-xs font-bold text-success/60">/ 300</span>
                                                        </p>
                                                    </div>
                                                    <div className="bg-background/50 border border-border rounded-2xl p-4 flex flex-col items-center justify-center text-center">
                                                        <p className="text-muted-foreground text-[10px] uppercase font-bold tracking-wider mb-2">Inasistencias</p>
                                                        <p className="text-3xl font-display font-bold text-foreground">0 <span className="text-xs text-muted-foreground">/ 2</span></p>
                                                    </div>
                                                </div>

                                                <div className="bg-destructive/10 border border-destructive/20 text-destructive rounded-xl p-3 mb-6 relative z-10 flex gap-3 text-[11px] leading-relaxed items-start text-left shadow-sm">
                                                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                                                    <p>
                                                        <strong className="block mb-0.5">¡Aviso importante!</strong>
                                                        Si faltas más de 2 veces tendrás una sanción, pues tienes que ser responsable con tus compromisos de prácticas.
                                                    </p>
                                                </div>

                                                <Button
                                                    size="lg"
                                                    className="w-full gap-2 rounded-xl mt-auto font-bold relative z-10 bg-success hover:bg-success/90 text-white border-0 shadow-lg shadow-success/20 animate-pulse"
                                                    onClick={() => setShowCertificateModal(true)}
                                                >
                                                    <Award className="h-5 w-5" /> Ver e Imprimir Certificado
                                                </Button>
                                            </div>
                                        </div>

                                        {/* Columna Derecha: Actividades por realizar más ancha */}
                                        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm flex flex-col h-full relative overflow-hidden lg:col-span-7 xl:col-span-8">
                                            <div className="flex items-center justify-between mb-6">
                                                <h3 className="font-display font-bold text-lg flex items-center gap-2 text-foreground">
                                                    <CheckCircle2 className="h-5 w-5 text-primary" /> Actividades por realizar
                                                </h3>
                                                <span className="text-xs font-bold bg-primary/10 px-3 py-1 rounded-full text-primary">Pendientes: {pendientesCount}</span>
                                            </div>

                                            <div className="bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-xl p-4 mb-6 flex gap-3 text-[13px] leading-relaxed relative z-10">
                                                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                                                <p>
                                                    Las actividades de este panel están adaptadas automáticamente a tu perfil como estudiante de <strong>{form.career || "Licenciatura o Ingeniería"}</strong>. Recuerda que cuentas con <strong>3 días</strong> para validar tu práctica actual de 6 horas.
                                                </p>
                                            </div>

                                            <div className="grid gap-4 flex-1 overflow-y-auto pr-2 pb-4">
                                                {currentActivities.map((act, i) => {
                                                        const isChecked = toggledActivities.includes(act.title);
                                                        
                                                        // Lógica de Parsing para esta actividad específica
                                                        const val = parseFloat(act.time.split(' ')[0]) || 0;
                                                        const isMinutes = act.time.toLowerCase().includes('min');
                                                        const valorActividad = isMinutes ? val / 60 : val;

                                                        // NUEVA RESTRICCIÓN INTELIGENTE:
                                                        // Bloquear si (Horas Actuales + Valor de esta tarea) > 2 Horas
                                                        const horasRestantes = 2 - horasCompletadasActividades;
                                                        // Aumentamos el margen a 0.05 para ser más flexibles con los decimales
                                                        const isDisabled = !isChecked && valorActividad > (horasRestantes + 0.05);

                                                        const handleToggle = (e: React.MouseEvent) => {
                                                            e.stopPropagation();
                                                            
                                                            if (isChecked) {
                                                                // Desmarcar no requiere confirmación pesada
                                                                const current = [...toggledActivities];
                                                                setToggledActivities(current.filter(t => t !== act.title));
                                                                return;
                                                            }

                                                            if (valorActividad > horasRestantes) {
                                                                toast.error("No hay cupo suficiente", {
                                                                    description: `Esta tarea de ${act.time} excede tus ${formatTime(horasRestantes * 3600)} restantes de hoy.`
                                                                });
                                                                return;
                                                            }

                                                            // En lugar de marcar, abrimos el confirmador
                                                            setConfirmingActivity(act);
                                                        };

                                                    const getTagColor = (tag: string) => {
                                                        const t = tag.toLowerCase();
                                                        if (t.includes('teórico')) return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
                                                        if (t.includes('práctico')) return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
                                                        if (t.includes('administrativo')) return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
                                                        if (t.includes('opcional')) return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
                                                        return 'bg-primary/10 text-primary border-primary/20';
                                                    };

                                                    const getIcon = (tag: string) => {
                                                        const t = tag.toLowerCase();
                                                        if (t.includes('teórico')) return <FileText className="h-3 w-3" />;
                                                        if (t.includes('práctico')) return <Code className="h-3 w-3" />;
                                                        if (t.includes('administrativo')) return <ShieldCheck className="h-3 w-3" />;
                                                        return <Zap className="h-3 w-3" />;
                                                    };

                                                    return (
                                                        <div key={i}
                                                            onClick={() => setSelectedActivity(act)}
                                                            className={`group relative flex items-start gap-4 p-5 rounded-[2rem] border transition-all duration-300 ${isChecked 
                                                                ? 'bg-success/5 border-success/20 opacity-60' 
                                                                : 'bg-card/30 hover:bg-card border-white/5 hover:border-primary/40 group cursor-pointer shadow-xl shadow-black/5 hover:scale-[1.01]'} ${isDisabled ? 'grayscale opacity-40 cursor-not-allowed pointer-events-none' : ''}`}>
                                                            
                                                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <ArrowRight className="h-4 w-4 text-primary" />
                                                            </div>

                                                            <button
                                                                onClick={handleToggle}
                                                                disabled={isDisabled}
                                                                className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${isChecked ? 'bg-success border-success text-white' : 'border-white/10 hover:border-primary cursor-pointer'}`}>
                                                                {isChecked && <CheckCircle2 className="h-3.5 w-3.5" />}
                                                            </button>

                                                            <div className="space-y-3 flex-1 min-w-0">
                                                                <p className={`text-[15px] font-bold leading-tight ${isChecked ? 'line-through text-muted-foreground' : 'text-foreground/90'}`}>{act.title}</p>
                                                                <div className="flex flex-wrap items-center gap-3">
                                                                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-black text-primary uppercase tracking-widest shadow-sm">
                                                                        <Award className="h-3 w-3" /> Valora: {act.time}
                                                                    </div>
                                                                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                                                                        <Clock className="h-3 w-3" /> {act.time}
                                                                    </div>
                                                                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest ${getTagColor(act.tag)}`}>
                                                                        {getIcon(act.tag)} {act.tag}
                                                                    </div>
                                                                    {!isChecked && (
                                                                        <span className="text-[10px] font-black text-amber-500/80 uppercase tracking-tighter animate-pulse">Alta prioridad</span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                )}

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
                                                {earnings.map((earning: any) => {
                                                    const maxAmount = Math.max(...earnings.map((e: any) => e.amount))
                                                    const height = (earning.amount / maxAmount) * 100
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
                            </div>
                        </div>
                    </main>
                </>
            )}

            {/* MODAL DE CONFIRMACIÓN DE ENTREGA */}
            {confirmingActivity && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
                    <div className="w-full max-w-sm bg-card border border-border shadow-2xl p-8 rounded-[2.5rem] text-center animate-in zoom-in-95 duration-200">
                        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                            <Send className="h-8 w-8 text-primary animate-bounce-slow" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">¿Entregar actividad?</h3>
                        <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
                            Estás por entregar <span className="text-foreground font-bold">"{confirmingActivity.title}"</span>. 
                            Se acreditarán <span className="text-primary font-bold">{confirmingActivity.time}</span> a tu certificado oficial de 300h.
                        </p>
                        <div className="grid grid-cols-1 gap-3">
                            <Button 
                                className="rounded-2xl h-12 font-bold shadow-lg shadow-primary/20"
                                onClick={() => {
                                    setToggledActivities([...toggledActivities, confirmingActivity.title]);
                                    setConfirmingActivity(null);
                                    setSelectedActivity(null); // Cerramos los dos al final
                                    toast.success("¡Actividad entregada!", {
                                        description: `Has sumado ${confirmingActivity.time} a tu progreso.`
                                    });
                                }}
                            >
                                Sí, entregar ahora
                            </Button>
                            <Button 
                                variant="ghost" 
                                className="rounded-2xl h-12 font-medium"
                                onClick={() => setConfirmingActivity(null)}
                            >
                                Cancelar
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL DE ACTIVIDAD */}
            {selectedActivity && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-md p-4 animate-in fade-in duration-300">
                    <div className="w-full max-w-md bg-card border border-border shadow-2xl p-6 sm:p-8 rounded-3xl relative">
                        <Button
                            variant="ghost"
                            className="absolute top-4 right-4 h-8 w-8 p-0 rounded-full bg-muted/50 hover:bg-muted"
                            onClick={() => setSelectedActivity(null)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                        <div className="flex items-center gap-3 mb-5 mt-2">
                            <div className="bg-primary/10 text-primary p-2.5 rounded-xl shrink-0">
                                <Info className="h-5 w-5" />
                            </div>
                            <h3 className="font-display font-bold text-xl leading-tight pr-6">{selectedActivity.title}</h3>
                        </div>

                        <div className="bg-muted/30 border border-white/5 rounded-2xl p-5 mb-4">
                            <p className="text-[13px] font-medium text-muted-foreground leading-relaxed mb-4">
                                {selectedActivity.desc}
                            </p>
                            {selectedActivity.linkUrl && (
                                <div className="mb-4">
                                    <a href={selectedActivity.linkUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/20 hover:border-primary/40 shadow-sm">
                                        <ArrowRight className="h-3.5 w-3.5" />
                                        {selectedActivity.linkText || "Ver referencia externa"}
                                    </a>
                                </div>
                            )}
                            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
                                <span className="text-[11px] font-bold text-foreground flex items-center gap-1 uppercase tracking-wider">
                                    <Clock className="h-3.5 w-3.5 text-primary" /> {selectedActivity.time}
                                </span>
                                <span className="text-[10px] font-bold bg-primary/10 text-primary px-2.5 py-1 rounded-md uppercase tracking-wider ml-auto">
                                    {selectedActivity.tag}
                                </span>
                            </div>
                        </div>

                        {/* Área de carga de evidencia */}
                        <div className="relative border-2 border-dashed border-border/50 rounded-2xl bg-card/50 p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/30 hover:border-primary/50 transition-colors mb-6 group overflow-hidden">
                            <input
                                type="file"
                                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                onChange={(e) => {
                                    if (e.target.files && e.target.files.length > 0) {
                                        setUploadedFiles(prev => ({ ...prev, [selectedActivity.title]: true }))
                                        toast.success("Evidencia subida correctamente")
                                        // YA NO AUTO-COMPLETAMOS. El estudiante debe dar al botón de abajo.
                                    }
                                }}
                            />
                            {uploadedFiles[selectedActivity.title] ? (
                                <div className="flex flex-col items-center animate-in zoom-in duration-300">
                                    <div className="h-12 w-12 bg-success/10 rounded-full flex items-center justify-center text-success mb-3 shadow-inner">
                                        <FileCheck className="h-6 w-6" />
                                    </div>
                                    <p className="font-semibold text-sm text-foreground">evidencia_lista.pdf</p>
                                    <p className="text-xs text-success mt-1 font-medium">Archivo adjunto exitosamente</p>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center opacity-80 group-hover:opacity-100 transition-opacity">
                                    <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-3 group-hover:scale-110 transition-transform">
                                        <UploadCloud className="h-6 w-6" />
                                    </div>
                                    <p className="font-semibold text-sm text-foreground">Sube tu evidencia o entregable</p>
                                    <p className="text-xs text-muted-foreground mt-1 px-4">Haz clic aquí o arrastra un archivo PDF, ZIP o Imagen</p>
                                </div>
                            )}
                        </div>

                        <Button
                            className={`w-full gap-2 rounded-xl h-12 font-bold transition-all shadow-md ${(selectedActivity.done ? !toggledActivities.includes(selectedActivity.title) : toggledActivities.includes(selectedActivity.title))
                                ? 'bg-muted hover:bg-muted text-foreground opacity-80'
                                : 'bg-success hover:bg-success/90 text-white shadow-success/20'
                                }`}
                            onClick={() => {
                                const isChecked = toggledActivities.includes(selectedActivity.title);
                                
                                if (isChecked) {
                                    // Desmarcar
                                    setToggledActivities(prev => prev.filter(t => t !== selectedActivity.title));
                                    setSelectedActivity(null);
                                    return;
                                }

                                // REVISAR LÍMITE DE 2H DESDE AQUÍ TAMBIÉN
                                const val = parseFloat(selectedActivity.time.split(' ')[0]) || 0;
                                const isMinutes = selectedActivity.time.toLowerCase().includes('min');
                                const valorActividad = isMinutes ? val / 60 : val;
                                const horasRestantes = 2 - horasCompletadasActividades;

                                if (valorActividad > (horasRestantes + 0.05)) { // Margen para evitar errores decimales
                                    toast.error("No hay cupo suficiente", {
                                        description: `Esta tarea de ${selectedActivity.time} excede tus ${formatTime(horasRestantes * 3600)} restantes.`
                                    });
                                    return;
                                }

                                // Disparar confirmación
                                setConfirmingActivity(selectedActivity);
                                // Nota: Quitamos setSelectedActivity(null) de aquí para que 
                                // el aviso salga "encima" del modal de detalles.
                            }}
                        >
                            <CheckCircle2 className="h-5 w-5" />
                            {(selectedActivity.done ? !toggledActivities.includes(selectedActivity.title) : toggledActivities.includes(selectedActivity.title))
                                ? 'Desmarcar actividad'
                                : 'Completar actividad'}
                        </Button>
                    </div>
                </div>
            )}

            {/* MODAL DE CERTIFICADO */}
            {showCertificateModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-md p-4 sm:p-8 animate-in fade-in duration-300">
                    <div className="w-full max-w-4xl max-h-full overflow-y-auto bg-white text-black p-8 sm:p-14 rounded-3xl shadow-2xl relative">
                        {/* Background ornaments para el certificado */}
                        <div className="absolute top-0 left-0 w-full h-4 bg-primary" />
                        <div className="absolute bottom-0 left-0 w-full h-4 bg-primary" />
                        <div className="absolute top-0 left-0 w-32 h-32 border-l-4 border-t-4 border-primary/20 m-6" />
                        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-4 border-b-4 border-primary/20 m-6" />

                        <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-10">
                            <div className="mb-8">
                                <h1 className="text-4xl sm:text-5xl font-serif font-black tracking-tight text-primary uppercase relative">
                                    Talento MX
                                    <span className="absolute -top-3 -right-6 text-xl text-primary/30 rotate-12">★</span>
                                </h1>
                                <p className="text-xs font-bold tracking-[0.4em] uppercase text-black/50 mt-2">Validez Oficial Estudiantil</p>
                            </div>

                            <p className="text-lg italic text-black/60 mb-3">Se otorga el presente</p>

                            <h2 className="text-4xl sm:text-[3.5rem] font-display font-medium text-black mb-12 leading-none">Certificado de Aprobación</h2>

                            <p className="text-sm text-black/50 uppercase tracking-[0.2em] font-bold mb-4">Otorgado a:</p>
                            <h3 className="text-3xl sm:text-5xl font-bold font-serif border-b-2 border-primary/30 pb-4 px-12 inline-block mb-10 text-primary uppercase tracking-wide">
                                {form.fullName || "Nombre del Alumno"}
                            </h3>

                            <p className="text-lg md:text-xl leading-relaxed max-w-2xl text-black/70 mb-16">
                                Por haber concluido satisfactoriamente la meta de <strong>300 horas</strong> correspondientes a su bloque de
                                práctica profesional en la especialidad de <strong>{form.career || "su licenciatura"}</strong> a través de nuestra plataforma,
                                demostrando absoluto compromiso y validando sus aptitudes.
                            </p>

                            <div className="flex flex-col sm:flex-row w-full justify-between items-end mt-8 border-t border-black/10 pt-10 px-4 gap-8">
                                <div className="text-left w-full sm:w-auto text-center sm:text-left">
                                    <div className="w-40 border-b border-black/30 mb-2 mx-auto sm:mx-0"></div>
                                    <p className="font-bold text-sm">Dirección de Talento Académico</p>
                                    <p className="text-xs text-black/50">Plataforma Talento MX</p>
                                </div>

                                <div className="flex flex-col items-center justify-center shrink-0 order-first sm:order-none">
                                    <div className="h-24 w-24 bg-primary/10 rounded-full flex items-center justify-center border-4 border-primary/20 mb-3 shadow-inner relative">
                                        <Award className="h-10 w-10 text-primary" />
                                        <div className="absolute -right-2 -bottom-2 bg-amber-500 text-white rounded-full p-1 text-[8px] font-black uppercase tracking-wider">Sellado</div>
                                    </div>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-black/40">Autenticidad Digital</p>
                                </div>

                                <div className="text-right w-full sm:w-auto text-center sm:text-right">
                                    <div className="w-40 border-b border-black/30 mb-2 mx-auto sm:mx-0 sm:ml-auto"></div>
                                    <p className="font-bold text-sm">Fecha de Emisión</p>
                                    <p className="text-xs text-black/50">{new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-6 right-6 z-20 print:hidden flex gap-4">
                            <Button
                                variant="outline"
                                className="rounded-xl shadow-md border-black/10 text-black hover:bg-black/5"
                                onClick={() => window.print()}
                            >
                                <FileText className="h-4 w-4 mr-2" /> Imprimir
                            </Button>
                            <Button
                                variant="outline"
                                className="h-10 w-10 p-0 rounded-full shadow-md border-transparent bg-black/5 text-black hover:bg-black/10 hover:text-destructive transition-colors"
                                onClick={() => setShowCertificateModal(false)}
                            >
                                <span className="rotate-45 block text-2xl leading-none font-light">+</span>
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
