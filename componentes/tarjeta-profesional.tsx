"use client"

import Image from "next/image"
import { useState, useEffect, useCallback } from "react"
import {
  Star,
  Clock,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Award,
  Heart,
} from "lucide-react"
import { BotonVerPerfil } from "@/app/profesionales-inicio/boton-ver_perfil/boton-ver-perfil"
import { BotonMensaje } from "@/app/profesionales-inicio/boton-mensaje/boton-mensaje"
import { BotonAgendar } from "@/app/profesionales-inicio/boton-agendar/boton-agendar"
import { toast } from "sonner"

export type VerificationLevel = 1 | 2 | 3 | 4

export interface Professional {
  id: string
  name: string
  image: string
  speciality: string
  description: string
  rating: number
  reviewCount: number
  priceCredits: number
  verificationLevel: VerificationLevel
  availableToday: boolean
  availabilityDays?: string
  availabilityHours?: string
  isNewTalent?: boolean
  videoThumbnail?: string
  portfolio?: string[]
}

const FAVORITES_KEY = "tmx_favoritos"

function readFavorites(): string[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(FAVORITES_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeFavorites(ids: string[]) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids))
  } catch { }
}

function VerificationBadge({ level }: { level: VerificationLevel }) {
  const config = {
    1: { icon: Shield, label: "Nivel 1", className: "bg-muted text-muted-foreground" },
    2: { icon: ShieldAlert, label: "Nivel 2", className: "bg-primary/10 text-primary" },
    3: { icon: ShieldCheck, label: "Nivel 3", className: "bg-success/10 text-success" },
    4: { icon: Award, label: "Elite", className: "bg-amber-100 text-amber-700" },
  }
  const { icon: Icon, label, className } = config[level]
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${className}`}>
      <Icon className="h-3 w-3" />
      {label}
    </span>
  )
}

export function ProfessionalCard({ pro, onAgendar }: { pro: Professional, onAgendar?: () => void }) {
  const [isFav, setIsFav] = useState(false)

  // Leer estado inicial desde localStorage
  useEffect(() => {
    const ids = readFavorites()
    setIsFav(ids.includes(pro.id))
  }, [pro.id])

  const toggleFav = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      const ids = readFavorites()
      const wasFav = ids.includes(pro.id)
      const next = wasFav ? ids.filter((id) => id !== pro.id) : [...ids, pro.id]
      writeFavorites(next)
      setIsFav(!wasFav)

      // Guardar los datos completos del profesional favorito
      const FAV_DATA_KEY = "tmx_favoritos_data"
      try {
        const rawData = localStorage.getItem(FAV_DATA_KEY)
        const favData: Professional[] = rawData ? JSON.parse(rawData) : []
        if (wasFav) {
          localStorage.setItem(FAV_DATA_KEY, JSON.stringify(favData.filter((f) => f.id !== pro.id)))
          toast.info(`${pro.name} quitado de favoritos`)
        } else {
          localStorage.setItem(FAV_DATA_KEY, JSON.stringify([pro, ...favData.filter((f) => f.id !== pro.id)]))
          toast.success(`¡${pro.name} guardado en favoritos!`, { description: pro.speciality })
        }
      } catch { }
    },
    [pro]
  )

  return (
    <div className={`group flex flex-col overflow-hidden rounded-2xl border transition-all hover:shadow-md ${pro.availableToday
      ? "border-l-[6px] border-l-success border-y-border border-r-border bg-background shadow-sm"
      : "border-border bg-card shadow-sm"
      }`}>
      {/* Top section */}
      <div className="flex items-start gap-4 p-5">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
          <Image
            src={pro.image || "/placeholder.svg"}
            alt={pro.name}
            fill
            className="object-cover"
            style={{ top: '0px', left: '0px', right: '0px', bottom: '0px' }}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-display text-base font-bold text-foreground">
              {pro.name}
            </h3>
            <VerificationBadge level={pro.verificationLevel} />
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {pro.speciality}
          </p>
          <div className="mt-1.5 flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold text-foreground">{pro.rating}</span>
              <span className="text-xs text-muted-foreground">({pro.reviewCount})</span>
            </div>
            <span className="text-xs text-muted-foreground">|</span>
            <span className="text-sm font-semibold text-primary whitespace-nowrap">
              {pro.priceCredits} creditos/sesion
            </span>
          </div>
        </div>

        {/* Botón favorito ❤️ */}
        <button
          onClick={toggleFav}
          title={isFav ? "Quitar de favoritos" : "Guardar en favoritos"}
          className={`shrink-0 p-2 rounded-full transition-all duration-200 ${isFav
              ? "bg-rose-500/15 text-rose-500"
              : "bg-white/5 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-400"
            }`}
        >
          <Heart
            className={`h-4 w-4 transition-all duration-200 ${isFav ? "fill-rose-500 scale-110" : "scale-100"}`}
          />
        </button>
      </div>

      {/* Description */}
      <div className="px-5 pb-3">
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {pro.description}
        </p>
      </div>

      {/* Availability badge */}
      <div className="mx-5 mb-4 flex flex-wrap gap-2">
        {pro.availableToday ? (
          <>
            <span className="inline-flex items-center gap-2 rounded-full bg-success/10 px-3 py-1.5 text-success border border-success/20">
              <Clock className="h-3.5 w-3.5" />
              <span className="text-xs font-bold uppercase tracking-wide">Disponible hoy</span>
            </span>
            {pro.availabilityHours && (
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1.5 text-primary border border-primary/10">
                <Clock className="h-3.5 w-3.5" />
                <span className="text-xs font-bold">{pro.availabilityHours}</span>
              </span>
            )}
          </>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-muted-foreground border border-border">
            <Clock className="h-3.5 w-3.5 opacity-50" />
            <span className="text-xs font-bold uppercase tracking-wide">No disponible hoy</span>
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="mt-auto flex items-center gap-2 border-t border-border p-4">
        <BotonVerPerfil pro={pro} />
        <BotonMensaje
          professionalName={pro.name}
          professionalId={pro.id}
          professionalImage={pro.image}
        />
        <BotonAgendar text={pro.isNewTalent ? "Evaluar" : "Agendar"} onClick={onAgendar} />
      </div>
    </div>
  )
}
