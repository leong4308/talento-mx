"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Star,
  Shield,
  Award,
  Clock,
  CalendarPlus,
  MessageCircle,
  ChevronLeft,
  Play,
  Coins,
  Flag,
  MapPin,
  Briefcase,
  CheckCircle2,
  ImageIcon,
} from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"
import { Navbar } from "@/componentes/barra-navegacion"
import { Footer } from "@/componentes/pie-pagina"
import { LogoTalentoMX } from "@/componentes/interfaz-usuario/logo-talentomx"
import { BotonMensaje } from "@/app/profesionales-inicio/boton-mensaje/boton-mensaje"

const reviews = [
  {
    id: 1,
    name: "Roberto M.",
    rating: 5,
    date: "Hace 3 dias",
    text: "Excelente servicio, muy profesional y puntual. Resolvio mi problema en menos de una hora.",
  },
  {
    id: 2,
    name: "Laura S.",
    rating: 5,
    date: "Hace 1 semana",
    text: "Super recomendada. Explica todo con claridad y su trabajo es impecable. Volvere a contratarla.",
  },
  {
    id: 3,
    name: "Pedro G.",
    rating: 4,
    date: "Hace 2 semanas",
    text: "Buen trabajo, cumplio con lo acordado. Le doy 4 estrellas porque llego un poco tarde.",
  },
]

const days = ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"]
const availableSlots = [
  { day: "Lun", slots: ["9:00", "10:00", "14:00"] },
  { day: "Mar", slots: ["9:00", "11:00", "15:00", "16:00"] },
  { day: "Mie", slots: ["10:00", "14:00"] },
  { day: "Jue", slots: ["9:00", "10:00", "11:00", "14:00", "15:00"] },
  { day: "Vie", slots: ["9:00", "10:00"] },
]

export default function PerfilPage() {
  const [selectedDay, setSelectedDay] = useState("Lun")
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [proData, setProData] = useState<any>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('tmx_selected_pro')
      if (saved) setProData(JSON.parse(saved))
    }
  }, [])

  // Fallback data if none selected
  const displayPro = proData || {
    name: "Maria Gonzalez",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&h=256",
    speciality: "Contadora Fiscal",
    rating: 4.9,
    reviewCount: 127,
    priceCredits: 5,
    verificationLevel: 4,
    description: "Especialista en declaraciones fiscales para personas físicas y morales.",
    availableToday: true,
    availabilityHours: "09:00 AM - 05:00 PM",
    videoThumbnail: "https://picsum.photos/seed/fallback-vid/800/450",
    portfolio: [
      "https://picsum.photos/seed/fb-p1/400/400",
      "https://picsum.photos/seed/fb-p2/400/400",
      "https://picsum.photos/seed/fb-p3/400/400"
    ]
  }

  const currentDaySlots =
    availableSlots.find((d) => d.day === selectedDay)?.slots || []


  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-20">
        <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
          {/* Back link */}
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
            Volver a resultados
          </Link>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left column - Main info */}
            <div className="lg:col-span-2">
              {/* Profile header */}
              <div className="flex items-start gap-5">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src={displayPro.image}
                    alt={displayPro.name}
                    fill
                    className="object-cover"
                    style={{ top: '0px', left: '0px', right: '0px', bottom: '0px' }}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="font-display text-2xl font-bold text-foreground">
                      {displayPro.name}
                    </h1>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      displayPro.verificationLevel === 4 ? "bg-amber-100 text-amber-700" : "bg-primary/10 text-primary"
                    }`}>
                      {displayPro.verificationLevel === 4 ? <Award className="h-3 w-3" /> : <Shield className="h-3 w-3" />}
                      {displayPro.verificationLevel === 4 ? "Elite" : `Nivel ${displayPro.verificationLevel}`}
                    </span>
                  </div>
                  <p className="mt-1 text-base text-muted-foreground">
                    {displayPro.speciality}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-semibold text-foreground">
                        {displayPro.rating || 'Nuevo'}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        ({displayPro.reviewCount} resenas)
                      </span>
                    </div>
                    <span className="text-muted-foreground">|</span>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {displayPro.location || 'México'}
                    </div>
                    <span className="text-muted-foreground">|</span>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Briefcase className="h-3.5 w-3.5" />
                      {displayPro.experienceText ? 'Experto' : 'Profesional'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Video */}
              <div className="mt-8">
                <h2 className="mb-4 font-display text-lg font-bold text-foreground">
                  Video de presentacion
                </h2>
                <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={displayPro.videoThumbnail || "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&h=450&auto=format&fit=crop"}
                    alt="Video de presentacion"
                    fill
                    className="object-cover opacity-60"
                    style={{ top: '0px', left: '0px', right: '0px', bottom: '0px' }}
                  />
                  <button
                    type="button"
                    className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-lg transition-transform hover:scale-105"
                    aria-label="Reproducir video"
                  >
                    <Play className="ml-1 h-7 w-7" />
                  </button>
                </div>
              </div>

              {/* Portfolio */}
              <div className="mt-8">
                <h2 className="mb-4 font-display text-lg font-bold text-foreground">
                  Portafolio
                </h2>
                <div className="grid grid-cols-3 gap-3">
                  {(displayPro.portfolio || [
                    "https://images.unsplash.com/photo-1454165833767-027ffea9e77b?q=80&w=400&h=400&auto=format&fit=crop", 
                    "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=400&h=400&auto=format&fit=crop", 
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400&h=400&auto=format&fit=crop"
                  ]).map(
                    (img: string, i: number) => (
                      <div
                        key={`${displayPro.id}-port-${i}`}
                        className="group relative aspect-square overflow-hidden rounded-xl bg-muted"
                      >
                        <Image
                          src={img || "/placeholder.svg"}
                          alt={`Portafolio ${i + 1}`}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          style={{ top: '0px', left: '0px', right: '0px', bottom: '0px' }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors group-hover:bg-foreground/20">
                          <ImageIcon className="h-6 w-6 text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Reviews */}
              {displayPro.reviews && displayPro.reviews.length > 0 && (
                <div className="mt-8">
                  <h2 className="mb-4 font-display text-lg font-bold text-foreground">
                    Resenas
                  </h2>
                  <div className="flex flex-col gap-4">
                    {displayPro.reviews.map((review: any, i: number) => (
                      <div
                        key={i}
                        className="rounded-xl border border-border bg-card p-5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                              {review.user?.[0] || 'U'}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-foreground">
                                {review.user}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {review.date || 'Reciente'}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: review.rating || 5 }).map((_, i) => (
                              <Star
                                key={`star-${i}`}
                                className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                              />
                            ))}
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {review.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right column - Booking */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 flex flex-col gap-4">
                {/* Booking card */}
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-display text-2xl font-bold text-foreground">
                      {displayPro.priceCredits} creditos
                    </span>
                    <span className="text-sm text-muted-foreground">
                      /sesion
                    </span>
                  </div>

                  <div className={`mb-4 flex items-center gap-1.5 rounded-lg px-3 py-2 ${displayPro.availableToday ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                    <Clock className="h-4 w-4" />
                    <span className="text-sm font-medium">
                      {displayPro.availableToday ? "Disponible hoy" : "No disponible hoy"}
                    </span>
                  </div>

                  {/* Calendar selector */}
                  <div className="mb-4">
                    <p className="mb-2 text-sm font-medium text-foreground">
                      Selecciona dia
                    </p>
                    <div className="flex gap-1">
                      {days.map((day) => {
                        const hasSlots = availableSlots.some(
                          (d) => d.day === day
                        )
                        return (
                          <button
                            type="button"
                            key={day}
                            onClick={() => {
                              if (hasSlots) {
                                setSelectedDay(day)
                                setSelectedSlot(null)
                              }
                            }}
                            disabled={!hasSlots}
                            className={`flex-1 rounded-lg px-1 py-2 text-xs font-medium transition-colors ${selectedDay === day
                              ? "bg-primary text-primary-foreground"
                              : hasSlots
                                ? "bg-muted text-foreground hover:bg-accent"
                                : "bg-muted/50 text-muted-foreground/40"
                              }`}
                          >
                            {day}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Time slots */}
                  {currentDaySlots.length > 0 && (
                    <div className="mb-5">
                      <p className="mb-2 text-sm font-medium text-foreground">
                        Horarios disponibles
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {currentDaySlots.map((slot) => (
                          <button
                            type="button"
                            key={slot}
                            onClick={() => setSelectedSlot(slot)}
                            className={`rounded-lg px-2 py-2 text-xs font-medium transition-colors ${selectedSlot === slot
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-foreground hover:bg-accent"
                              }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <Button className="w-full gap-2" size="lg">
                    <CalendarPlus className="h-4 w-4" />
                    Reservar con creditos
                  </Button>

                  <BotonMensaje
                    professionalName={displayPro.name}
                    professionalId={displayPro.id}
                    professionalImage={displayPro.image}
                    isLarge
                    className="mt-2"
                  />
                </div>

                {/* Credit balance card */}
                <div className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex shrink-0 items-center justify-center">
                      <LogoTalentoMX size={40} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Tu saldo</p>
                      <p className="font-display text-lg font-bold text-foreground">
                        120 creditos
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full bg-transparent"
                    asChild
                  >
                    <Link href="/#creditos">
                      Comprar mas creditos
                    </Link>
                  </Button>
                </div>

                {/* Trust indicators */}
                <div className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      <span className="text-sm text-foreground">
                        Identidad verificada
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      <span className="text-sm text-foreground">
                        Certificaciones validadas
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-primary" />
                      <span className="text-sm text-foreground">
                        Pago seguro con creditos
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="mt-4 flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive"
                  >
                    <Flag className="h-3 w-3" />
                    Reportar o disputar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
