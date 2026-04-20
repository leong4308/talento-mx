"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"

interface BotonVerPerfilProps {
    href?: string
    className?: string
    pro?: any
}

export function BotonVerPerfil({ href = "/profesionales-inicio/boton-ver_perfil/perfil", className, pro }: BotonVerPerfilProps) {
    const handleSelect = () => {
        if (pro && typeof window !== 'undefined') {
            localStorage.setItem('tmx_selected_pro', JSON.stringify(pro))
        }
    }

    return (
        <Button
            variant="outline"
            size="sm"
            className={`flex-1 gap-1 text-xs bg-transparent ${className}`}
            asChild
            onClick={handleSelect}
        >
            <Link href={href}>
                Ver perfil
                <ChevronRight className="h-3 w-3" />
            </Link>
        </Button>
    )
}
