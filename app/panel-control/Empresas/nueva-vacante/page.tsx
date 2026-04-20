"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
    ChevronLeft,
    Building2,
    Briefcase,
    MapPin,
    DollarSign,
    Plus,
    X,
    CheckCircle2,
    AlignLeft,
    Timer,
    Sparkles,
    Users,
    ArrowRight
} from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"
import { Navbar } from "@/componentes/barra-navegacion"

export default function NuevaVacantePage() {
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [matchingState, setMatchingState] = useState(false)
    const [matchedCandidates, setMatchedCandidates] = useState<any[]>([])
    const [form, setForm] = useState({
        title: "",
        department: "",
        location: "Remoto",
        type: "Tiempo Completo",
        salary: "",
        description: "",
    })

    const [resourceInput, setResourceInput] = useState("")
    const [resources, setResources] = useState<string[]>([
        "Comunicación efectiva",
        "Resolución de problemas"
    ])

    const handleAddResource = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && resourceInput.trim() !== '') {
            e.preventDefault()
            if (!resources.includes(resourceInput.trim())) {
                setResources([...resources, resourceInput.trim()])
            }
            setResourceInput("")
        }
    }

    const removeResource = (indexToRemove: number) => {
        setResources(resources.filter((_, index) => index !== indexToRemove))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simular que el sistema analiza IA o BD y encuentra el primer candidato
        setTimeout(() => {
            setIsSubmitting(false)
            setMatchingState(true)

            // Simular candidatos encontrados
            const candidates = [
                { id: 101, name: "Ana Martínez", match: 98, role: form.title || "Especialista Frontend", status: "Disponible Ya", skills: resources.length > 0 ? resources.slice(0, 3) : ["Comunicación efectiva", "Resolución de problemas", "Liderazgo"], image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150" },
                { id: 102, name: "Carlos López", match: 91, role: form.title || "Diseñador UI/UX", status: "Disponible Ya", skills: resources.length > 0 ? resources.slice(0, 2) : ["Trabajo en equipo", "Adaptabilidad"], image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150" },
            ]
            setMatchedCandidates(candidates)

            // Guardar la vacante en localStorage
            const savedVacancies = localStorage.getItem("talento_empresas_vacantes")
            const vacancies = savedVacancies ? JSON.parse(savedVacancies) : []
            const newVacancy = {
                ...form,
                id: Date.now(),
                resources,
                apps: Math.floor(Math.random() * 5),
                status: "Activa",
                date: new Date().toLocaleDateString()
            }
            vacancies.unshift(newVacancy)
            localStorage.setItem("talento_empresas_vacantes", JSON.stringify(vacancies))

        }, 1500)
    }

    // Cuando el usuario confirma los matches
    const handleFinalize = () => {
        router.push("/panel-control/Empresas")
    }

    if (matchingState) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-background">
                    <div className="w-full max-w-3xl animate-in zoom-in-95 duration-500 flex flex-col items-center">
                        <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                            <Sparkles className="h-10 w-10 text-primary animate-pulse" />
                        </div>
                        <h2 className="text-4xl font-display font-bold text-center mb-2">¡Vacante Publicada!</h2>
                        <p className="text-muted-foreground text-center mb-10 max-w-xl text-lg">
                            Nuestra IA analizó tus requisitos y hemos asignado automáticamente a los candidatos ideales que cumplen con el perfil.
                        </p>

                        <div className="w-full space-y-4 mb-10">
                            {matchedCandidates.map((candidate, i) => (
                                <div key={candidate.id} className="bg-card border-2 border-primary/20 rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-xl relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
                                    {i === 0 && (
                                        <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-bl-xl shadow-md">
                                            Asignación Directa
                                        </div>
                                    )}

                                    <div className="h-20 w-20 rounded-full overflow-hidden border-4 border-background shadow-lg flex items-center justify-center shrink-0 bg-muted">
                                        <img src={candidate.image} alt={candidate.name} className="h-full w-full object-cover" />
                                    </div>
                                    <div className="flex-1 text-center sm:text-left">
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-1">
                                            <h3 className="text-xl font-bold font-display">{candidate.name}</h3>
                                            <span className="inline-flex items-center gap-1 bg-success/20 text-success text-xs font-bold px-2 py-0.5 rounded-md">
                                                <CheckCircle2 className="h-3 w-3" /> {candidate.match}% Compatibilidad
                                            </span>
                                        </div>
                                        <p className="text-sm text-foreground/80 mb-3">{candidate.role}</p>
                                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                                            {candidate.skills.map((skill: string, i: number) => (
                                                <span key={i} className="text-xs font-semibold px-2 py-1 rounded bg-muted/60 text-muted-foreground border border-black/5">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="shrink-0 flex flex-col gap-2 w-full sm:w-auto mt-4 sm:mt-0">
                                        <Button 
                                            className="w-full sm:w-auto shadow-md"
                                            onClick={() => {
                                                const pro = {
                                                    id: candidate.id.toString(),
                                                    name: candidate.name,
                                                    speciality: candidate.role,
                                                    rating: 5,
                                                    reviewCount: 0,
                                                    priceCredits: 10,
                                                    image: candidate.image,
                                                    verificationLevel: 3,
                                                    description: `Profesional experto con un match del ${candidate.match}% para tu vacante.`
                                                };
                                                localStorage.setItem('tmx_selected_pro', JSON.stringify(pro));
                                                window.location.href = "/profesionales-inicio/boton-ver_perfil/perfil";
                                            }}
                                        >
                                            Ver Perfil
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Button onClick={handleFinalize} size="lg" className="gap-2 px-10 py-6 text-lg rounded-2xl shadow-lg">
                            Ir al Panel de Empresas <ArrowRight className="h-5 w-5" />
                        </Button>
                    </div>
                </main>
            </>
        )
    }

    return (
        <>
            <Navbar />
            <main className="min-h-screen pb-20 bg-background">
                <div className="mx-auto max-w-[1000px] px-4 py-8 lg:px-8">
                    {/* Header */}
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div>
                            <Link
                                href="/panel-control/Empresas"
                                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-3"
                            >
                                <ChevronLeft className="h-4 w-4" />
                                Volver al panel
                            </Link>
                            <h1 className="font-display text-3xl font-bold text-foreground">
                                Crear Nueva Vacante
                            </h1>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Define los detalles del puesto y los recursos que necesitas de los candidatos.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">

                        {/* Información General */}
                        <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm">
                            <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
                                <Briefcase className="h-5 w-5 text-primary" />
                                Información General
                            </h2>

                            <div className="grid gap-6 sm:grid-cols-2 mb-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Título del Puesto</label>
                                    <input
                                        type="text"
                                        placeholder="Ej. Desarrollador Frontend Senior"
                                        required
                                        value={form.title}
                                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                                        className="w-full bg-background border border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Departamento / Área</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Ej. Tecnología"
                                            required
                                            value={form.department}
                                            onChange={(e) => setForm({ ...form, department: e.target.value })}
                                            className="w-full bg-background border border-white/5 rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                                        />
                                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-3">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                        <MapPin className="h-3.5 w-3.5" /> Ubicación
                                    </label>
                                    <select
                                        value={form.location}
                                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                                        className="w-full bg-background border border-white/5 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                                    >
                                        <option value="Remoto">Remoto</option>
                                        <option value="Hibrido">Híbrido</option>
                                        <option value="Presencial">Presencial</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                        <Timer className="h-3.5 w-3.5" /> Tipo de Empleo
                                    </label>
                                    <select
                                        value={form.type}
                                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                                        className="w-full bg-background border border-white/5 rounded-2xl p-4 outline-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                                    >
                                        <option value="Tiempo Completo">Tiempo Completo</option>
                                        <option value="Medio Tiempo">Medio Tiempo</option>
                                        <option value="Por Proyecto">Por Proyecto / Freelance</option>
                                        <option value="Prácticas">Prácticas (Internship)</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                        <DollarSign className="h-3.5 w-3.5" /> Salario Estimado
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Ej. $30,000 - $40,000 MXN"
                                        value={form.salary}
                                        onChange={(e) => setForm({ ...form, salary: e.target.value })}
                                        className="w-full bg-background border border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Descripción y Detalles */}
                        <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm">
                            <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
                                <AlignLeft className="h-5 w-5 text-primary" />
                                Descripción y Responsabilidades
                            </h2>
                            <textarea
                                rows={6}
                                placeholder="Describe el rol, qué proyectos manejará, los objetivos del puesto..."
                                required
                                value={form.description}
                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                                className="w-full bg-background border border-white/5 rounded-2xl p-5 focus:ring-2 focus:ring-primary focus:outline-none transition-all resize-y"
                            />
                        </div>

                        {/* Recursos Necesarios */}
                        <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm border-l-4 border-l-primary relative overflow-hidden">
                            {/* Decorative glow */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 blur-3xl rounded-full" />

                            <h2 className="text-xl font-display font-bold mb-2 flex items-center gap-2 relative z-10">
                                Recursos Necesarios
                            </h2>
                            <p className="text-sm text-muted-foreground mb-6 relative z-10">
                                Define las habilidades, herramientas tecnológicas, certificaciones o nivel de experiencia que necesitas que posea el talento.
                            </p>

                            <div className="relative z-10">
                                <div className="flex flex-wrap gap-2 mb-4 bg-background p-4 rounded-2xl border border-white/5 min-h-[80px]">
                                    {resources.map((resource, index) => (
                                        <span
                                            key={index}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20 transition-all hover:bg-primary/20"
                                        >
                                            {resource}
                                            <button
                                                type="button"
                                                onClick={() => removeResource(index)}
                                                className="hover:text-foreground hover:bg-white/10 rounded-full p-0.5"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </span>
                                    ))}
                                    {resources.length === 0 && (
                                        <span className="text-sm text-muted-foreground/50 italic py-1.5">No has agregado recursos aún.</span>
                                    )}
                                </div>

                                <div className="flex items-center gap-3">
                                    <input
                                        type="text"
                                        placeholder="Ej. React JS, Inglés Avanzado, Certificado AWS..."
                                        value={resourceInput}
                                        onChange={(e) => setResourceInput(e.target.value)}
                                        onKeyDown={handleAddResource}
                                        className="flex-1 bg-background border border-white/5 rounded-xl p-4 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                                    />
                                    <Button
                                        type="button"
                                        onClick={(e) => handleAddResource({ key: 'Enter', preventDefault: () => { } } as any)}
                                        className="shrink-0 h-[56px] px-6 rounded-xl gap-2 font-bold"
                                    >
                                        <Plus className="h-4 w-4" /> Agregar
                                    </Button>
                                </div>
                                <p className="text-xs text-muted-foreground mt-3">
                                    Presiona <kbd className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono border border-white/10 mx-1">Enter</kbd> para agregar una etiqueta rápida.
                                </p>
                            </div>
                        </div>

                        {/* Acciones */}
                        <div className="flex items-center justify-end gap-4 pt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => router.push("/panel-control/Empresas")}
                                className="px-6 py-6 text-base rounded-xl"
                            >
                                Cancelar
                            </Button>
                            <Button
                                type="submit"
                                disabled={!form.title || !form.department || isSubmitting}
                                className={`px-8 py-6 text-base rounded-xl shadow-xl transition-all ${isSubmitting ? 'bg-success hover:bg-success' : 'bg-primary shadow-primary/20'}`}
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center gap-2">
                                        <CheckCircle2 className="h-5 w-5 animate-pulse" />
                                        Publicando...
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-2">
                                        <CheckCircle2 className="h-5 w-5" />
                                        Publicar Vacante
                                    </span>
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </main>
        </>
    )
}
