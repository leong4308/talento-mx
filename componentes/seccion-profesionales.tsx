"use client"

import { Users } from "lucide-react"
import { useState } from "react"
import {
  ProfessionalCard,
  type Professional,
} from "@/componentes/tarjeta-profesional"
import { BotonFiltro } from "@/app/profesionales-inicio/boton-filtro/boton-filtro"

const categories = ["Todos", "Contadores", "Electricistas", "Diseñadores", "Abogados", "Profesores"]

const professionals: Professional[] = [
  {
    id: "1",
    name: "Maria Gonzalez",
    image: "/images/profile-1.svg",
    speciality: "Contadora Fiscal",
    description:
      "Especialista en declaraciones fiscales para personas fisicas y morales. Mas de 8 anos de experiencia con PyMEs en Mexico.",
    rating: 4.9,
    reviewCount: 127,
    priceCredits: 5,
    verificationLevel: 4,
    availableToday: true,
    availabilityDays: "Lun - Vie",
    availabilityHours: "9:00 - 18:00"
  },
  {
    id: "2",
    name: "Carlos Rivera",
    image: "/images/profile-2.svg",
    speciality: "Electricista Certificado",
    description:
      "Instalaciones electricas residenciales y comerciales. Certificado por la SE. Trabajo garantizado y materiales de calidad.",
    rating: 4.8,
    reviewCount: 89,
    priceCredits: 4,
    verificationLevel: 3,
    availableToday: true,
    availabilityDays: "Lun - Sáb",
    availabilityHours: "8:00 - 20:00"
  },
  {
    id: "3",
    name: "Ana Lopez",
    image: "/images/profile-3.svg",
    speciality: "Disenadora UX/UI",
    description:
      "Diseno de interfaces y experiencia de usuario para apps y sitios web. Portfolio con clientes como Kavak y Rappi.",
    rating: 4.7,
    reviewCount: 64,
    priceCredits: 6,
    verificationLevel: 2,
    availableToday: false,
    availabilityDays: "Lun - Jue",
    availabilityHours: "10:00 - 17:00"
  },
]

export function ProfessionalsSection() {
  const [activeCategory, setActiveCategory] = useState("Todos")

  return (
    <section id="profesionales" className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-4 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
            <Users className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-medium text-primary">
              Talento verificado
            </span>
          </div>
        </div>
        <h2 className="text-balance text-center font-display text-3xl font-bold text-foreground md:text-4xl">
          Profesionales destacados
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-base text-muted-foreground">
          Conecta con los mejores profesionales de Mexico, verificados y listos
          para ayudarte.
        </p>

        {/* Categoy Menu / Botones del menu de inicio profesionales destacados */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <BotonFiltro
              key={category}
              label={category}
              isActive={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            />
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {professionals.map((pro) => (
            <ProfessionalCard key={pro.id} pro={pro} />
          ))}
        </div>
      </div>
    </section>
  )
}
