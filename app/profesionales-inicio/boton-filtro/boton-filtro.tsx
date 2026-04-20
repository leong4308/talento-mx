"use client"

interface BotonFiltroProps {
    label: string
    isActive?: boolean
    onClick?: () => void
}

export function BotonFiltro({ label, isActive, onClick }: BotonFiltroProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${isActive
                    ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
        >
            {label}
        </button>
    )
}
