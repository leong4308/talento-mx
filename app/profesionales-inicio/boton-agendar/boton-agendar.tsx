"use client"

import { CalendarPlus } from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"

interface BotonAgendarProps {
    className?: string
    isFullWidth?: boolean
    size?: "default" | "sm" | "lg" | "icon"
    text?: string
    onClick?: () => void
}

export function BotonAgendar({ className = "", isFullWidth = false, size = "sm", text = "Agendar", onClick }: BotonAgendarProps) {
    return (
        <Button
            size={size}
            className={`${isFullWidth ? "w-full" : ""} gap-1 text-xs ${className}`}
            onClick={onClick}
        >
            <CalendarPlus className="h-3.5 w-3.5" />
            {text}
        </Button>
    )
}
