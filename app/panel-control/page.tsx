"use client"
// Indica que este componente se ejecuta en el cliente (navegador),
// necesario para usar hooks como useSearchParams.

import { Suspense } from "react"
// Importa Suspense para manejar carga asíncrona con un fallback (pantalla de carga).

import { useSearchParams } from "next/navigation"
// Hook de Next.js para leer los parámetros de la URL (?rol=...).

import BuscadorPage from "./buscador/page"
// Importa la página para el rol "buscador".

import ProfesionalPage from "./profesionales/page"
// Importa la página para el rol "profesional".

import ProveedorHerramientasPage from "./proveedor-herramientas/page"
// Importa la página para el rol "herramientas".

type Role = "buscador" | "profesional" | "herramientas"
// Define un tipo de dato para restringir los roles válidos.

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          Cargando...
        </div>
      }
    >
      {/* Mientras carga el contenido, muestra "Cargando..." */}
      <DashboardContent />
      {/* Renderiza el contenido principal */}
    </Suspense>
  )
}

function DashboardContent() {
  const searchParams = useSearchParams()
  // Obtiene los parámetros de la URL.

  const rolUrl = (searchParams.get("rol") as Role)
  const rolLocal = typeof window !== 'undefined' ? localStorage.getItem('talento_user_role') : null

  // Priorizar el rol de la sesión iniciada
  const rol = (rolLocal as Role) || rolUrl || "buscador"

  if (rol === "profesional") {
    return <ProfesionalPage />
  }

  if (rol === "herramientas") {
    return <ProveedorHerramientasPage />
  }

  if (rol === "estudiante" as any) {
    window.location.href = "/panel-control/estudiante"
    return null
  }

  return <BuscadorPage />
}