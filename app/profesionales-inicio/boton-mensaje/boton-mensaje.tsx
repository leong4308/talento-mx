"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"
import { ChatProfesional } from "./chat-profesional"

interface BotonMensajeProps {
    professionalName: string
    professionalId: string
    professionalImage?: string
    className?: string
    isLarge?: boolean
}

export function BotonMensaje({
    professionalName,
    professionalId,
    professionalImage,
    className = "",
    isLarge = false
}: BotonMensajeProps) {
    return (
        <ChatProfesional
            professionalName={professionalName}
            professionalId={professionalId}
            professionalImage={professionalImage}
            trigger={
                <Button
                    variant="outline"
                    size={isLarge ? "lg" : "sm"}
                    className={`${isLarge ? "w-full" : ""} gap-1 text-xs bg-transparent ${className}`}
                >
                    <MessageCircle className={`${isLarge ? "h-4 w-4" : "h-3.5 w-3.5"}`} />
                    {isLarge ? "Mensaje gratis" : "Mensaje"}
                </Button>
            }
        />
    )
}
