"use client"

import { LucideIcon } from "lucide-react"

interface BotonCategoriaProps {
    icon: LucideIcon
    label: string
    color: string
    onClick?: () => void
}

export function BotonCategoria({ icon: Icon, label, color, onClick }: BotonCategoriaProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="flex flex-col items-start gap-3 rounded-xl border border-border bg-card px-4 py-4 text-left transition-all hover:border-primary/30 hover:shadow-sm group"
        >
            <Icon className={`h-5 w-5 ${color} transition-transform group-hover:scale-110`} />
            <span className="text-sm font-medium text-foreground">
                {label}
            </span>
        </button>
    )
}
