"use client"

import { Suspense, useState, useEffect, useMemo } from "react"
import Link from "next/link"
import Image from "next/image"
import {
    Coins,
    Calendar,
    Clock,
    Plus,
    Star,
    Sparkles,
    Zap,
    Search,
    LayoutDashboard,
    Users,
    Wrench,
    Package,
    Image as ImageIcon,
    X,
    Heart,
    BookMarked,
    History,
    Trash2,
    CheckCircle2,
    XCircle,
    CalendarDays,
    ArrowUpRight,
    ArrowDownRight,
    Gift,
    Copy,
    Share2,
    PartyPopper,
    Link as LinkIcon,
    Send,
} from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"
import { Navbar } from "@/componentes/barra-navegacion"
import { ProfessionalCard, type Professional } from "@/componentes/tarjeta-profesional"
import { toast } from "sonner"

const demoUpcomingSessions = [
    {
        id: 1,
        service: "Revision electrica",
        professional: "Carlos Rivera",
        date: "15 Feb 2026, 10:00 AM",
        status: "confirmada",
        credits: 4,
    },
    {
        id: 2,
        service: "Diseno de landing page",
        professional: "Ana Lopez",
        date: "18 Feb 2026, 3:00 PM",
        status: "pendiente",
        credits: 6,
    },
]

const demoTransactionHistory = [
    {
        id: 1,
        description: "Sesion con Maria Gonzalez",
        date: "10 Feb 2026",
        credits: -5,
        type: "gasto",
    },
    {
        id: 2,
        description: "Compra de creditos - Basico",
        date: "8 Feb 2026",
        credits: 10,
        type: "ingreso",
    },
    {
        id: 3,
        description: "Sesion con Pedro Martinez",
        date: "5 Feb 2026",
        credits: -3,
        type: "gasto",
    },
    {
        id: 4,
        description: "Bono de bienvenida",
        date: "1 Feb 2026",
        credits: 2,
        type: "ingreso",
    },
]

const featuredProfessionals: Professional[] = [
    {
        id: "1",
        name: "Maria Gonzalez",
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Contadora Fiscal",
        description: "Especialista en declaraciones fiscales para personas físicas y morales.",
        rating: 4.9,
        reviewCount: 127,
        priceCredits: 5,
        verificationLevel: 4,
        availableToday: true,
        availabilityHours: "09:00 AM - 05:00 PM",
        videoThumbnail: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "2",
        name: "Carlos Rivera",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Electricista Certificado",
        description: "Instalaciones eléctricas residenciales y comerciales de alta calidad.",
        rating: 4.8,
        reviewCount: 89,
        priceCredits: 4,
        verificationLevel: 3,
        availableToday: true,
        availabilityHours: "08:00 AM - 07:00 PM",
        videoThumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1599806112354-67f8b5425a06?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "3",
        name: "Ana Lopez",
        image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Diseñadora UX/UI",
        description: "Diseño de interfaces modernas y experiencia de usuario intuitiva.",
        rating: 4.7,
        reviewCount: 64,
        priceCredits: 6,
        verificationLevel: 2,
        availableToday: false,
        availabilityHours: "10:00 AM - 04:00 PM",
        videoThumbnail: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "4",
        name: "Dr. Roberto Meza",
        image: "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Abogado Corporativo",
        description: "Asesoría legal para empresas, contratos y propiedad intelectual.",
        rating: 5.0,
        reviewCount: 204,
        priceCredits: 8,
        verificationLevel: 4,
        availableToday: true,
        availabilityHours: "09:00 AM - 02:00 PM",
        videoThumbnail: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "5",
        name: "Ing. Sofia Castro",
        image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Arquitecta de Interiores",
        description: "Remodelaciones con enfoque sustentable y diseño minimalista.",
        rating: 4.8,
        reviewCount: 45,
        priceCredits: 7,
        verificationLevel: 3,
        availableToday: true,
        availabilityHours: "09:00 AM - 06:00 PM",
        videoThumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1554224154-26032ffc0d07?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "6",
        name: "Miguel Angel Ruiz",
        image: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Plomero Master",
        description: "Reparación de fugas e instalaciones hidráulicas complejas.",
        rating: 4.9,
        reviewCount: 112,
        priceCredits: 4,
        verificationLevel: 4,
        availableToday: true,
        availabilityHours: "07:00 AM - 08:00 PM",
        videoThumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1581092160607-ee22621dd758?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "7",
        name: "Lucía Méndez",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Marketing Digital",
        description: "Estrategias de crecimiento y gestión de pautas publicitarias.",
        rating: 4.6,
        reviewCount: 38,
        priceCredits: 5,
        verificationLevel: 2,
        availableToday: true,
        availabilityHours: "10:00 AM - 06:00 PM",
        videoThumbnail: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1504639725590-34d0984388bd?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "8",
        name: "Fernando Soto",
        image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Técnico en Refrigeración",
        description: "Mantenimiento preventivo y correctivo de aires acondicionados.",
        rating: 4.7,
        reviewCount: 76,
        priceCredits: 4,
        verificationLevel: 3,
        availableToday: true,
        availabilityHours: "08:00 AM - 05:00 PM",
        videoThumbnail: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
]

const newTalents: Professional[] = [
    {
        id: "nt1",
        name: "Lic. Luis Torres",
        image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Admón. de Empresas",
        description: "Egresado UNAM. Consultoría administrativa y procesos eficiente.",
        rating: 0,
        reviewCount: 0,
        priceCredits: 2,
        verificationLevel: 1,
        availableToday: true,
        availabilityHours: "09:00 AM - 05:00 PM",
        isNewTalent: true,
        videoThumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "nt2",
        name: "Ing. Elena Ruiz",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Desarrollo Web",
        description: "Egresada IPN. Especialista en React y Node.js para startups.",
        rating: 0,
        reviewCount: 0,
        priceCredits: 3,
        verificationLevel: 1,
        availableToday: true,
        availabilityHours: "10:00 AM - 07:00 PM",
        isNewTalent: true,
        videoThumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "nt3",
        name: "Lic. Jorge Mia",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Derecho Civil",
        description: "Egresado ITAM. Apoyo en trámites legales básicos e investigación.",
        rating: 0,
        reviewCount: 0,
        priceCredits: 3,
        verificationLevel: 1,
        availableToday: true,
        availabilityHours: "09:00 AM - 04:00 PM",
        isNewTalent: true,
        videoThumbnail: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1581092160607-ee22621dd758?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "nt4",
        name: "Ing. Daniela Paz",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Ingeniería Civil",
        description: "Egresada Ibero. Dominio de AutoCAD y Revit para presupuestos.",
        rating: 0,
        reviewCount: 0,
        priceCredits: 3,
        verificationLevel: 1,
        availableToday: true,
        availabilityHours: "08:00 AM - 06:00 PM",
        isNewTalent: true,
        videoThumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "nt5",
        name: "Lic. Oscar Bravo",
        image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Diseño Gráfico",
        description: "Egresado UAM. Identidad visual y material para redes sociales.",
        rating: 0,
        reviewCount: 0,
        priceCredits: 2,
        verificationLevel: 1,
        availableToday: true,
        availabilityHours: "10:00 AM - 08:00 PM",
        isNewTalent: true,
        videoThumbnail: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "nt6",
        name: "Ing. Ricardo Vera",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Ingeniería Mecánica",
        description: "Egresado Tec. Diseño de piezas mecánicas y termodinámica.",
        rating: 0,
        reviewCount: 0,
        priceCredits: 3,
        verificationLevel: 1,
        availableToday: true,
        availabilityHours: "09:00 AM - 05:00 PM",
        isNewTalent: true,
        videoThumbnail: "https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "nt7",
        name: "Lic. Karen Silva",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Psicología Clínica",
        description: "Egresada Anáhuac. Orientación psicopedagógica y apoyo en RH.",
        rating: 0,
        reviewCount: 0,
        priceCredits: 2,
        verificationLevel: 1,
        availableToday: true,
        availabilityHours: "11:00 AM - 04:00 PM",
        isNewTalent: true,
        videoThumbnail: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
    {
        id: "nt8",
        name: "Ing. Pablo Erosa",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80",
        speciality: "Ingeniería Industrial",
        description: "Egresado UADY. Optimización de procesos y mejora continua.",
        rating: 0,
        reviewCount: 0,
        priceCredits: 3,
        verificationLevel: 1,
        availableToday: true,
        availabilityHours: "08:00 AM - 05:00 PM",
        isNewTalent: true,
        videoThumbnail: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        portfolio: [
            "https://images.unsplash.com/photo-1599806112354-67f8b5425a06?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80",
            "https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=400&q=80"
        ]
    },
]

export default function BuscadorPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Cargando...</div>}>
            <BuscadorContent />
        </Suspense>
    )
}

// ─── Tipos para Favoritos e Historial ────────────────────────────────────────
interface FavoritoProfesional {
    id: string
    name: string
    image: string
    speciality: string
    priceCredits: number
    rating: number
    reviewCount: number
    verificationLevel: number
    availableToday: boolean
    availabilityHours?: string
    description: string
}

interface SesionHistorial {
    id: number | string
    professional: string
    professionalImage?: string
    service: string
    date: string
    credits: number
    status: "completada" | "cancelada" | "pendiente"
}

// ─── Static session history (demo) ───────────────────────────────────────────
const sessionHistoryDemo: SesionHistorial[] = [
    { id: 101, professional: "Maria Gonzalez", professionalImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80", service: "Declaración Anual ISR", date: "10 Feb 2026", credits: 5, status: "completada" },
    { id: 102, professional: "Carlos Rivera", professionalImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80", service: "Revisión eléctrica domicilio", date: "5 Feb 2026", credits: 4, status: "completada" },
    { id: 103, professional: "Dr. Roberto Meza", professionalImage: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80", service: "Asesoría contrato laboral", date: "28 Ene 2026", credits: 8, status: "completada" },
    { id: 104, professional: "Ana Lopez", professionalImage: "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80", service: "Diseño de landing page", date: "20 Ene 2026", credits: 6, status: "cancelada" },
    { id: 105, professional: "Miguel Angel Ruiz", professionalImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80", service: "Reparación de fuga en baño", date: "12 Ene 2026", credits: 4, status: "completada" },
    { id: 106, professional: "Lucía Méndez", professionalImage: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80", service: "Campaña redes sociales", date: "3 Ene 2026", credits: 5, status: "completada" },
]

function BuscadorContent() {
    const [activeTab, setActiveTab] = useState<'actividad' | 'explorar' | 'herramientas' | 'guardados'>('explorar')
    const [currentTime, setCurrentTime] = useState(new Date())
    const [toolInventory, setToolInventory] = useState<Array<any>>([])
    const [favoritos, setFavoritos] = useState<FavoritoProfesional[]>([])
    const [localRegisteredProfessionals, setLocalRegisteredProfessionals] = useState<Professional[]>([])
    const [sessionHistory, setSessionHistory] = useState<SesionHistorial[]>(sessionHistoryDemo)
    
    // Actividad states
    const [upcomingSessions, setUpcomingSessions] = useState<any[]>(demoUpcomingSessions)
    const [transactionHistory, setTransactionHistory] = useState<any[]>(demoTransactionHistory)
    const [credits, setCredits] = useState<number>(120)

    const handleBook = (pro: Professional) => {
        const cost = pro.isNewTalent ? 0 : pro.priceCredits;
        if (credits < cost) {
            toast.error("Créditos insuficientes para agendar esta sesión.");
            return;
        }

        const newCredits = credits - cost;
        setCredits(newCredits);

        const newSession = {
            id: Date.now(),
            service: pro.speciality,
            professional: pro.name,
            date: "Por definir",
            status: "pendiente",
            credits: cost,
        };
        const updatedSessions = [newSession, ...upcomingSessions];
        setUpcomingSessions(updatedSessions);

        let updatedHistory = transactionHistory;
        if (cost > 0) {
            const newTransaction = {
                id: Date.now(),
                description: `Sesion con ${pro.name}`,
                date: "Hoy",
                credits: -cost,
                type: "gasto",
            };
            updatedHistory = [newTransaction, ...transactionHistory];
            setTransactionHistory(updatedHistory);
        }

        toast.success(`Sesión ${pro.isNewTalent ? 'gratuita ' : ''}agendada con ${pro.name}`);
        
        // Formatear persistencia
        localStorage.setItem("tmx_credits", newCredits.toString());
        localStorage.setItem("tmx_upcoming_sessions", JSON.stringify(updatedSessions));
        localStorage.setItem("tmx_transaction_history", JSON.stringify(updatedHistory));
    }
    const [showReferModal, setShowReferModal] = useState(false)
    const [referCode, setReferCode] = useState("")
    const [referCopied, setReferCopied] = useState(false)
    const [referralList] = useState([
        { name: "Ana Torres", date: "15 Feb 2026", status: "registrado", credits: 5 },
        { name: "Javier López", date: "3 Feb 2026", status: "registrado", credits: 5 },
        { name: "Sofía Medina", date: "28 Ene 2026", status: "pendiente", credits: 0 },
    ])

    // Modal states for rent
    const [selectedTool, setSelectedTool] = useState<any | null>(null)
    const [rentDuration, setRentDuration] = useState<number>(1)
    const [rentType, setRentType] = useState<'dia' | 'hora'>('dia')

    const handleReserveTool = (tool: any) => {
        setSelectedTool(tool)
        setRentDuration(1)
        setRentType('dia')
    }

    const confirmReservation = () => {
        if (!selectedTool) return

        try {
            const existingReqsStr = localStorage.getItem("tmx_tool_requests")

            // Try to parse existing, or provide default if none
            let existingReqs = []
            if (existingReqsStr) {
                existingReqs = JSON.parse(existingReqsStr)
            } else {
                existingReqs = [
                    { id: 1, client: "Roberto Gómez", tool: "Taladro Industrial", price: "15c / día", date: "Hoy, 10:30 AM", status: "pendiente" },
                    { id: 2, client: "María José", tool: "Generador Eléctrico", price: "45c / día", date: "Ayer", status: "pendiente" }
                ]
            }

            const unitPrice = rentType === 'dia' ? selectedTool.price : Math.ceil(selectedTool.price / 8)
            const totalPrice = unitPrice * rentDuration
            const labelDuration = rentDuration === 1 ? rentType : `${rentType}s`

            const newReq = {
                id: Date.now(),
                client: "Carlos (Buscador)",
                tool: selectedTool.name,
                price: `${totalPrice}c (${rentDuration} ${labelDuration})`,
                date: "Hoy (Reciente)",
                status: "pendiente"
            }

            localStorage.setItem("tmx_tool_requests", JSON.stringify([newReq, ...existingReqs]))

            toast.success(`Reserva enviada: ${selectedTool.name}`, {
                description: `Has solicitado rentar por ${rentDuration} ${labelDuration} de un total de ${totalPrice} creditos.`
            })

            setSelectedTool(null)

        } catch (e) {
            toast.error("Hubo un error al reservar el equipo")
            console.error(e)
        }
    }

    const fallbackImages: Record<number, string> = {
        1: "/images/tools/taladro.png",
        2: "/images/tools/mezcladora.png",
        3: "/images/tools/escalera.png",
    }

    useEffect(() => {
        const loggedInRole = localStorage.getItem("talento_user_role")

        // SI YA TIENE UN ROL DIFERENTE, REDIRIGIR A SU PROPIO PANEL
        if (loggedInRole && loggedInRole !== "buscador") {
            const roleUrls: Record<string, string> = {
                'profesional': '/panel-control/profesionales',
                'estudiante': '/panel-control/estudiante',
                'empresa': '/panel-control/Empresas',
                'empresas': '/panel-control/Empresas',
                'herramientas': '/panel-control/proveedor-herramientas',
                'buscador': '/panel-control/buscador'
            }
            window.location.href = roleUrls[loggedInRole] || '/registro'
            return
        }

        try {
            const saved = localStorage.getItem("tmx_tool_inventory")
            if (saved) {
                const parsed = JSON.parse(saved)
                const migrated = parsed.map((tool: any) => ({
                    ...tool,
                    image: fallbackImages[tool.id] || tool.image || undefined
                }))
                setToolInventory(migrated)
            } else {
                setToolInventory([
                    { id: 1, name: "Taladro Bosch 18V", category: "Herramienta Manual", price: 15, stock: 4, image: fallbackImages[1] },
                    { id: 2, name: "Mezcladora de Cemento", category: "Maquinaria", price: 60, stock: 1, image: fallbackImages[2] },
                    { id: 3, name: "Escalera Telescópica", category: "Acceso", price: 10, stock: 3, image: fallbackImages[3] },
                ])
            }
        } catch (e) {
            console.error("Error loading tools", e)
        }

        // Cargar actividad y creditos
        try {
            const sc = localStorage.getItem("tmx_credits")
            if (sc) setCredits(parseInt(sc))
            const sus = localStorage.getItem("tmx_upcoming_sessions")
            if (sus) setUpcomingSessions(JSON.parse(sus))
            const sth = localStorage.getItem("tmx_transaction_history")
            if (sth) setTransactionHistory(JSON.parse(sth))
        } catch (e) { }

        // Cargar favoritos
        try {
            const favData = localStorage.getItem("tmx_favoritos_data")
            if (favData) setFavoritos(JSON.parse(favData))
                
            const registered = localStorage.getItem("tmx_registered_pros")
            if (registered) setLocalRegisteredProfessionals(JSON.parse(registered))
        } catch { }

        // Generar/recuperar código de referido único
        try {
            let code = localStorage.getItem("tmx_refer_code")
            if (!code) {
                const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
                code = "TMX-" + Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("")
                localStorage.setItem("tmx_refer_code", code)
            }
            setReferCode(code)
        } catch { }
    }, [])

    // Escuchar cambios en favoritos cuando la pestaña se activa
    useEffect(() => {
        if (activeTab !== 'actividad') return
        try {
            const favData = localStorage.getItem("tmx_favoritos_data")
            setFavoritos(favData ? JSON.parse(favData) : [])
        } catch { }
    }, [activeTab])

    const referLink = typeof window !== "undefined"
        ? `${window.location.origin}/registro?ref=${referCode}`
        : `https://talentomx.app/registro?ref=${referCode}`

    const copyReferLink = () => {
        navigator.clipboard.writeText(referLink).then(() => {
            setReferCopied(true)
            setTimeout(() => setReferCopied(false), 2500)
            toast.success("¡Enlace copiado!", { description: "Comparte con tus amigos para ganar créditos." })
        })
    }

    const shareWhatsApp = () => {
        const text = encodeURIComponent(`¡Únete a TalentoMX y encuentra profesionales verificados! Únete desde mi enlace:\n${referLink}`)
        window.open(`https://wa.me/?text=${text}`, "_blank")
    }

    const removeFavorito = (id: string) => {
        try {
            const idsRaw = localStorage.getItem("tmx_favoritos")
            const ids: string[] = idsRaw ? JSON.parse(idsRaw) : []
            localStorage.setItem("tmx_favoritos", JSON.stringify(ids.filter((i) => i !== id)))
            const favDataRaw = localStorage.getItem("tmx_favoritos_data")
            const favData: FavoritoProfesional[] = favDataRaw ? JSON.parse(favDataRaw) : []
            const next = favData.filter((f) => f.id !== id)
            localStorage.setItem("tmx_favoritos_data", JSON.stringify(next))
            setFavoritos(next)
        } catch { }
    }

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date())
        }, 60000)
        return () => clearInterval(timer)
    }, [])

    const getPriority = (hours?: string, availableToday?: boolean) => {
        if (!availableToday || !hours) return 3 // NO TRABAJA HOY (Al final de todo)

        try {
            const [startStr, endStr] = hours.split(" - ")
            const parseTime = (timeStr: string) => {
                const [time, modifier] = timeStr.split(" ")
                let [h, m] = time.split(":").map(Number)
                if (modifier === "PM" && h < 12) h += 12
                if (modifier === "AM" && h === 12) h = 0
                return h * 60 + m
            }

            const now = currentTime.getHours() * 60 + currentTime.getMinutes()
            const start = parseTime(startStr)
            const end = parseTime(endStr)

            if (now >= start && now <= end) return 0    // Disponible AHORA (Arriba)
            if (now < start) return 1                  // Disponible mas tarde hoy
            return 2                                   // YA TERMINÓ su turno (Antes que los que no trabajan hoy)
        } catch (e) {
            return 3
        }
    }

    const sortProfessionals = (list: Professional[]) => {
        return [...list].sort((a, b) => {
            const aPrio = getPriority(a.availabilityHours, a.availableToday)
            const bPrio = getPriority(b.availabilityHours, b.availableToday)

            if (aPrio !== bPrio) return aPrio - bPrio

            // Si tienen la misma prioridad de tiempo, ordenar por rating
            return b.rating - a.rating
        })
    }

    // Filtrar y ordenar según la hora actual
    const sortedFeatured = useMemo(() => {
        const fullList = [...featuredProfessionals, ...localRegisteredProfessionals.filter(p => !p.isNewTalent)]
        return sortProfessionals(fullList)
    }, [currentTime, localRegisteredProfessionals])

    const sortedNewTalents = useMemo(() => {
        const fullList = [...newTalents, ...localRegisteredProfessionals.filter(p => p.isNewTalent)]
        return sortProfessionals(fullList)
    }, [currentTime, localRegisteredProfessionals])

    return (
        <>
            <Navbar />
            <main className="min-h-screen pb-20 bg-background text-foreground">
                <div className="mx-auto max-w-[1600px] px-4 py-8 lg:px-8">
                    {/* Header */}
                    <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="font-display text-2xl font-bold">
                                Mi Dashboard
                            </h1>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Bienvenido de vuelta, Carlos -{" "}
                                <span className="font-medium text-primary">Buscador</span>
                            </p>
                        </div>

                        {/* Botón Invitar Amigo */}
                        <button
                            onClick={() => setShowReferModal(true)}
                            className="group flex items-center gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-bold text-emerald-400 transition-all hover:bg-emerald-500/20 hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/10 active:scale-[0.98]"
                        >
                            <Gift className="h-4 w-4 group-hover:rotate-12 transition-transform duration-300" />
                            Invita y Gana $70 MXN
                            <span className="ml-1 text-[10px] font-extrabold bg-emerald-500 text-white px-2 py-0.5 rounded-full uppercase tracking-wider">Nuevo</span>
                        </button>
                        <div className="flex items-center gap-3">
                            <div className="flex rounded-xl bg-card/60 p-1 border border-white/5 backdrop-blur-sm">
                                <button
                                    onClick={() => setActiveTab('explorar')}
                                    className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === 'explorar'
                                        ? 'bg-primary text-primary-foreground shadow-lg'
                                        : 'text-muted-foreground hover:text-foreground'
                                        }`}
                                >
                                    <Users className="h-4 w-4" />
                                    Profesionales
                                </button>
                                <button
                                    onClick={() => setActiveTab('herramientas')}
                                    className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === 'herramientas'
                                        ? 'bg-primary text-primary-foreground shadow-lg'
                                        : 'text-muted-foreground hover:text-foreground'
                                        }`}
                                >
                                    <Wrench className="h-4 w-4" />
                                    Equipos
                                </button>
                                <button
                                    onClick={() => setActiveTab('actividad')}
                                    className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${activeTab === 'actividad'
                                        ? 'bg-primary text-primary-foreground shadow-lg'
                                        : 'text-muted-foreground hover:text-foreground'
                                        }`}
                                >
                                    <LayoutDashboard className="h-4 w-4" />
                                    Mi Actividad
                                    {favoritos.length > 0 && (
                                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${activeTab === 'actividad' ? 'bg-white/20 text-white' : 'bg-rose-500/20 text-rose-400'}`}>
                                            {favoritos.length}
                                        </span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {activeTab === 'actividad' ? (
                        <div className="flex flex-col gap-10">
                            {/* Stats */}
                            <div className="grid gap-4 sm:grid-cols-3">
                                <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-card/40 p-6 shadow-sm backdrop-blur-sm">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                                            <Coins className="h-6 w-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Saldo</p>
                                            <div className="mt-1 flex items-baseline gap-1">
                                                <span className="text-3xl font-bold">{credits}</span>
                                                <span className="text-sm text-muted-foreground">creditos</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-card/40 p-6 shadow-sm backdrop-blur-sm">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                                            <Calendar className="h-6 w-6 text-success" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Sesiones</p>
                                            <div className="mt-1 flex items-baseline gap-1">
                                                <span className="text-3xl font-bold">2</span>
                                                <span className="text-sm text-muted-foreground">esta semana</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-card/40 p-6 shadow-sm backdrop-blur-sm">
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
                                            <Star className="h-6 w-6 text-amber-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Resenas</p>
                                            <div className="mt-1 flex items-baseline gap-1">
                                                <span className="text-3xl font-bold">12</span>
                                                <span className="text-sm text-muted-foreground">este mes</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ── FAVORITOS ──────────────────────────────── */}
                            <section>
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10">
                                            <Heart className="h-5 w-5 fill-rose-500 text-rose-500" />
                                        </div>
                                        <div>
                                            <h2 className="font-display text-xl font-bold">Favoritos</h2>
                                            <p className="text-xs text-muted-foreground">Profesionales que guardaste para volver a contratar</p>
                                        </div>
                                    </div>
                                    {favoritos.length > 0 && (
                                        <span className="text-xs font-semibold text-muted-foreground bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                                            {favoritos.length} guardado{favoritos.length !== 1 ? 's' : ''}
                                        </span>
                                    )}
                                </div>

                                {favoritos.length === 0 ? (
                                    <div className="text-center py-16 rounded-3xl border border-dashed border-border bg-card/20 backdrop-blur-sm">
                                        <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-30" />
                                        <h3 className="text-base font-bold mb-2">Aún no tienes favoritos</h3>
                                        <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                                            Toca el corazón ❤️ en cualquier tarjeta de profesional para guardarlos aquí.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                        {favoritos.map((fav) => (
                                            <div key={fav.id} className="group relative flex items-start gap-4 rounded-2xl border border-white/5 bg-card/30 p-4 backdrop-blur-sm hover:bg-card/50 transition-all hover:shadow-md hover:-translate-y-0.5">
                                                {/* Imagen */}
                                                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                                                    <Image
                                                        src={fav.image || "/images/profile-1.svg"}
                                                        alt={fav.name}
                                                        fill
                                                        className="object-cover"
                                                        style={{ top: '0px', left: '0px', right: '0px', bottom: '0px' }}
                                                    />
                                                </div>
                                                {/* Info */}
                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate font-bold text-sm">{fav.name}</p>
                                                    <p className="text-xs text-muted-foreground truncate">{fav.speciality}</p>
                                                    <div className="mt-2 flex items-center gap-2">
                                                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                                        <span className="text-xs font-semibold">{fav.rating || 'Nuevo'}</span>
                                                        <span className="text-xs text-primary font-bold ml-1">{fav.priceCredits}c/ses</span>
                                                    </div>
                                                </div>
                                                {/* Quitar favorito */}
                                                <button
                                                    onClick={() => removeFavorito(fav.id)}
                                                    title="Quitar de favoritos"
                                                    className="shrink-0 p-1.5 rounded-full bg-white/5 hover:bg-rose-500/15 text-muted-foreground hover:text-rose-400 transition-all"
                                                >
                                                    <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </section>
                            <div className="grid gap-8 lg:grid-cols-12">
                                <div className="lg:col-span-12">
                                    <section className="rounded-3xl border border-white/5 bg-card/20 p-6 backdrop-blur-md">
                                        <div className="mb-6 flex items-center justify-between">
                                            <h2 className="font-display text-xl font-bold">Sesiones proximas</h2>
                                            <Button size="sm" className="gap-2 bg-primary" onClick={() => setActiveTab('explorar')}>
                                                <Plus className="h-4 w-4" />
                                                Nueva sesion
                                            </Button>
                                        </div>
                                        <div className="flex flex-col gap-3">
                                            {upcomingSessions.map((session) => (
                                                <div key={session.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 transition-hover hover:bg-white/[0.04]">
                                                    <div className="flex items-center gap-4">
                                                        <Clock className="h-5 w-5 text-primary" />
                                                        <div>
                                                            <h3 className="text-sm font-bold">{session.service}</h3>
                                                            <p className="text-[10px] text-muted-foreground">{session.professional} • {session.date}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-4 text-right">
                                                        <span className="text-[10px] font-bold uppercase text-success">{session.status}</span>
                                                        <span className="text-sm font-bold">{session.credits}c</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </section>
                                </div>
                            </div>


                            {/* ── HISTORIAL DE SESIONES ─────────────────── */}
                            <section>
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                                            <History className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <h2 className="font-display text-xl font-bold">Historial de Sesiones</h2>
                                            <p className="text-xs text-muted-foreground">Profesionales que ya contrataste</p>
                                        </div>
                                    </div>
                                    <span className="text-xs font-semibold text-muted-foreground bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                                        {sessionHistory.length} sesion{sessionHistory.length !== 1 ? 'es' : ''}
                                    </span>
                                </div>

                                <div className="rounded-3xl border border-white/5 bg-card/20 backdrop-blur-md overflow-hidden">
                                    <div className="divide-y divide-white/5">
                                        {sessionHistory.map((ses) => (
                                            <div key={ses.id} className="flex items-center gap-4 px-6 py-4 hover:bg-white/[0.02] transition-colors">
                                                {/* Avatar */}
                                                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/10">
                                                    <Image
                                                        src={ses.professionalImage || "/images/profile-1.svg"}
                                                        alt={ses.professional}
                                                        fill
                                                        className="object-cover"
                                                        style={{ top: '0px', left: '0px', right: '0px', bottom: '0px' }}
                                                    />
                                                </div>
                                                {/* Info */}
                                                <div className="min-w-0 flex-1">
                                                    <p className="font-bold text-sm truncate">{ses.professional}</p>
                                                    <p className="text-xs text-muted-foreground truncate">{ses.service}</p>
                                                </div>
                                                {/* Fecha */}
                                                <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
                                                    <CalendarDays className="h-3.5 w-3.5" />
                                                    {ses.date}
                                                </div>
                                                {/* Status */}
                                                <div className="shrink-0">
                                                    {ses.status === 'completada' ? (
                                                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-success bg-success/10 border border-success/20 px-2.5 py-1 rounded-full">
                                                            <CheckCircle2 className="h-3 w-3" />
                                                            Completada
                                                        </span>
                                                    ) : ses.status === 'cancelada' ? (
                                                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-destructive bg-destructive/10 border border-destructive/20 px-2.5 py-1 rounded-full">
                                                            <XCircle className="h-3 w-3" />
                                                            Cancelada
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
                                                            Pendiente
                                                        </span>
                                                    )}
                                                </div>
                                                {/* Créditos */}
                                                <div className="shrink-0 flex items-center gap-1 font-bold text-sm">
                                                    <Coins className="h-4 w-4 text-amber-500" />
                                                    <span className="text-destructive">-{ses.credits}c</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </section>

                        </div>
                    ) : activeTab === 'explorar' ? (
                        <div className="flex flex-col gap-10">
                            {/* Search Section */}
                            <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-card/20 p-8 backdrop-blur-md">
                                <div className="relative z-10 mx-auto max-w-4xl text-center">
                                    <h2 className="font-display text-3xl font-bold mb-4">Encuentra al profesional ideal</h2>
                                    <p className="text-muted-foreground mb-8">Más de 500 expertos verificados listos para ayudarte ahora mismo</p>

                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                            <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="¿Qué servicio necesitas hoy? (ej. Contador, Electricista...)"
                                            className="w-full bg-background/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-xl"
                                        />
                                        <Button className="absolute right-2 top-2 bottom-2 rounded-xl px-6 bg-primary hover:bg-primary/90">
                                            Buscar
                                        </Button>
                                    </div>

                                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mr-2">Lo más buscado:</span>
                                        <button className="px-4 py-1.5 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all shadow-sm">
                                            🎁 Nuevos Talentos (Sesión Gratis)
                                        </button>
                                        {["Contadores", "Abogados", "Electricistas", "UX/UI", "Marketing", "Limpieza"].map((tag) => (
                                            <button
                                                key={tag}
                                                className="px-4 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 hover:text-primary transition-all"
                                            >
                                                {tag}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                {/* Subtle background glow */}
                                <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/10 blur-[100px]" />
                                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-64 w-64 rounded-full bg-success/10 blur-[100px]" />
                            </section>

                            {/* Explore Section */}
                            <section>
                                <div className="mb-8 flex flex-col gap-4">
                                    <div className="flex items-center gap-2">
                                        <Sparkles className="h-6 w-6 text-amber-500" />
                                        <h2 className="font-display text-2xl font-bold">Descubrir Profesionales</h2>
                                    </div>
                                    <p className="text-sm text-muted-foreground max-w-2xl">
                                        Filtra por especialidad o revisa los perfiles destacados con mejor calificación.
                                    </p>
                                </div>
                                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                                    {sortedFeatured.map((pro) => (
                                        <ProfessionalCard key={pro.id} pro={pro} onAgendar={() => handleBook(pro)} />
                                    ))}
                                </div>
                            </section>

                            <section className="rounded-3xl bg-primary/5 p-8 border border-white/5">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Zap className="h-6 w-6 text-primary" />
                                            <h2 className="font-display text-2xl font-bold">Nuevos Talentos</h2>
                                        </div>
                                        <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mt-2 max-w-2xl flex items-start gap-4">
                                            <div className="text-3xl">🎁</div>
                                            <div>
                                                <p className="text-sm font-bold text-foreground">¡Te regalamos 1 sesión gratis!</p>
                                                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                                    Queremos que evalúes a nuestros nuevos talentos. No te cuesta nada, tu única obligación es dejar una reseña honesta al finalizar la sesión para ayudarlos a crecer en la plataforma.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" className="bg-transparent">Explorar Todos</Button>
                                </div>
                                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                                    {sortedNewTalents.map((pro) => (
                                        <ProfessionalCard key={`nt-${pro.id}`} pro={pro} onAgendar={() => handleBook(pro)} />
                                    ))}
                                </div>
                            </section>
                        </div>
                    ) : activeTab === 'herramientas' ? (
                        <div className="flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {/* Búsqueda de Herramientas */}
                            <section className="relative overflow-hidden rounded-3xl border border-border bg-card/20 p-8 backdrop-blur-md">
                                <div className="relative z-10 mx-auto max-w-4xl text-center">
                                    <h2 className="font-display text-3xl font-bold mb-4">Renta de Equipos y Herramientas</h2>
                                    <p className="text-muted-foreground mb-8">Encuentra la maquinaria perfecta para tu próximo proyecto, disponible cerca de ti.</p>

                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                            <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        </div>
                                        <input
                                            type="text"
                                            placeholder="¿Qué herramienta necesitas? (ej. Taladro, Generador...)"
                                            className="w-full bg-background/50 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-xl"
                                        />
                                        <Button className="absolute right-2 top-2 bottom-2 rounded-xl px-6 bg-primary hover:bg-primary/90">
                                            Buscar
                                        </Button>
                                    </div>

                                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mr-2">Categorías:</span>
                                        {["Herr. Manual", "Maquinaria Pesada", "Acceso", "Limpieza Industrial"].map((tag) => (
                                            <button
                                                key={tag}
                                                className="px-4 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 hover:text-primary transition-all"
                                            >
                                                {tag}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                {/* Subtle background glow */}
                                <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-amber-500/10 blur-[100px]" />
                            </section>

                            <section>
                                <div className="mb-8 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Wrench className="h-6 w-6 text-primary" />
                                        <h2 className="font-display text-2xl font-bold">Catálogo Disponible</h2>
                                    </div>
                                </div>

                                {toolInventory && toolInventory.length > 0 ? (
                                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                                        {toolInventory.map((tool) => (
                                            <div key={tool.id} className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative animate-in fade-in zoom-in-95 duration-300">
                                                <div className="aspect-[4/3] bg-muted relative flex items-center justify-center overflow-hidden">
                                                    {tool.image ? (
                                                        <img src={tool.image} alt={tool.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                                    ) : (
                                                        <ImageIcon className="h-12 w-12 text-muted-foreground opacity-20" />
                                                    )}
                                                    <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/5 text-[10px] font-bold uppercase tracking-wider z-10">{tool.category}</div>
                                                </div>
                                                <div className="p-6">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <h4 className="font-bold text-lg leading-tight">{tool.name}</h4>
                                                    </div>
                                                    <div className="flex justify-between items-center mt-4">
                                                        <div className="flex items-center gap-1.5 text-amber-500 font-bold bg-amber-500/10 px-3 py-1.5 rounded-xl">
                                                            <Coins className="h-4 w-4" />
                                                            <span>{tool.price}c / día</span>
                                                        </div>
                                                        <span className="text-xs font-bold text-muted-foreground bg-white/5 px-2 py-1 rounded-lg border border-white/5">
                                                            Stock: {tool.stock}
                                                        </span>
                                                    </div>
                                                    <Button
                                                        onClick={() => handleReserveTool(tool)}
                                                        className="w-full mt-6 font-bold rounded-xl h-11 text-sm shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all">
                                                        Reservar Equipo
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-20 rounded-3xl border border-dashed border-border bg-card/20 backdrop-blur-sm">
                                        <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                                        <h3 className="text-lg font-bold mb-2">No hay herramientas disponibles</h3>
                                        <p className="text-muted-foreground max-w-sm mx-auto">
                                            Aún no hay proveedores ofreciendo equipo en este momento. Vuelve más tarde.
                                        </p>
                                    </div>
                                )}
                            </section>
                        </div>
                    ) : null}
                </div>

                {/* RENT DAYS MODAL */}
                {selectedTool && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                        <div className="bg-card w-full max-w-md rounded-3xl border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                            <div className="p-6 border-b border-white/5 flex items-center justify-between">
                                <h3 className="font-bold text-xl">Detalles de Renta</h3>
                                <button
                                    onClick={() => setSelectedTool(null)}
                                    className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                            <div className="p-6 space-y-6">
                                <div className="flex gap-4 items-center bg-primary/5 p-4 rounded-2xl border border-primary/10">
                                    <div className="h-16 w-16 bg-muted rounded-xl flex items-center justify-center shrink-0 border border-white/5 overflow-hidden relative">
                                        {selectedTool.image ? (
                                            <img src={selectedTool.image} className="w-full h-full object-cover" alt="Tool" />
                                        ) : (
                                            <Package className="h-8 w-8 text-muted-foreground opacity-30" />
                                        )}
                                    </div>
                                    <div>
                                        <h4 className="font-bold">{selectedTool.name}</h4>
                                        <p className="text-sm text-primary font-bold mt-1">
                                            {rentType === 'dia' ? `${selectedTool.price}c / día` : `${Math.ceil(selectedTool.price / 8)}c / hora`}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-sm font-bold text-muted-foreground">Tipo de Renta</label>
                                    <div className="flex bg-background/50 border border-white/5 rounded-xl p-1">
                                        <button
                                            onClick={() => { setRentType('hora'); setRentDuration(1); }}
                                            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${rentType === 'hora' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-white/5'}`}
                                        >
                                            Por Horas
                                        </button>
                                        <button
                                            onClick={() => { setRentType('dia'); setRentDuration(1); }}
                                            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${rentType === 'dia' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-white/5'}`}
                                        >
                                            Por Días
                                        </button>
                                    </div>

                                    <div className="space-y-3 pt-2">
                                        <label className="text-sm font-bold text-muted-foreground">¿Cuánt{rentType === 'hora' ? 'as horas' : 'os días'} lo necesitas?</label>
                                        <div className="flex items-center gap-4">
                                            <button
                                                onClick={() => setRentDuration(Math.max(1, rentDuration - 1))}
                                                className="h-12 w-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 font-medium text-lg flex items-center justify-center transition-colors"
                                            >
                                                -
                                            </button>
                                            <div className="flex-1 h-12 rounded-xl bg-background/50 border border-white/10 flex items-center justify-center font-bold text-lg">
                                                {rentDuration} {rentDuration === 1 ? rentType : `${rentType}s`}
                                            </div>
                                            <button
                                                onClick={() => setRentDuration(rentDuration + 1)}
                                                className="h-12 w-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 font-medium text-lg flex items-center justify-center transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                                    <span className="text-sm font-medium text-muted-foreground">Costo Total:</span>
                                    <span className="text-2xl font-bold flex items-center gap-2">
                                        <Coins className="h-5 w-5 text-amber-500" />
                                        {(rentType === 'dia' ? selectedTool.price : Math.ceil(selectedTool.price / 8)) * rentDuration}c
                                    </span>
                                </div>
                            </div>
                            <div className="p-4 bg-muted/30 border-t border-white/5 flex gap-3">
                                <Button
                                    variant="outline"
                                    className="flex-1 border-white/10 rounded-xl"
                                    onClick={() => setSelectedTool(null)}
                                >
                                    Cancelar
                                </Button>
                                <Button
                                    className="flex-1 bg-primary hover:bg-primary/90 rounded-xl font-bold font-display shadow-lg shadow-primary/20"
                                    onClick={confirmReservation}
                                >
                                    Confirmar Renta
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* ═══════════════════════  MODAL REFERIDOS  ═══════════════════════ */}
            {showReferModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
                    <div className="bg-card w-full max-w-lg rounded-3xl border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">

                        {/* Header del modal */}
                        <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-500 p-8 text-white">
                            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                            <div className="absolute -left-4 -bottom-8 h-32 w-32 rounded-full bg-black/10 blur-xl" />
                            <button
                                onClick={() => setShowReferModal(false)}
                                className="absolute top-4 right-4 p-2 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
                            >
                                <X className="h-4 w-4" />
                            </button>
                            <div className="relative z-10">
                                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
                                    <PartyPopper className="h-3.5 w-3.5" />
                                    Programa de Referidos
                                </div>
                                <h2 className="font-display text-3xl font-black mb-2">Invita y Gana</h2>
                                <p className="text-emerald-50 text-sm leading-relaxed">
                                    Por cada amigo que se registre con tu enlace,
                                    <strong className="text-white"> tú ganas 1 crédito (~$70 MXN)</strong> al instante.
                                </p>

                                {/* Estadísticas rápidas */}
                                <div className="mt-6 grid grid-cols-3 gap-3">
                                    <div className="bg-white/15 rounded-2xl p-3 text-center">
                                        <p className="text-2xl font-black">2</p>
                                        <p className="text-[10px] font-semibold text-emerald-100 uppercase tracking-wider mt-0.5">Registrados</p>
                                    </div>
                                    <div className="bg-white/15 rounded-2xl p-3 text-center">
                                        <p className="text-2xl font-black">2c</p>
                                        <p className="text-[10px] font-semibold text-emerald-100 uppercase tracking-wider mt-0.5">Ganados</p>
                                    </div>
                                    <div className="bg-white/15 rounded-2xl p-3 text-center">
                                        <p className="text-2xl font-black">$140</p>
                                        <p className="text-[10px] font-semibold text-emerald-100 uppercase tracking-wider mt-0.5">MXN equiv.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Cuerpo */}
                        <div className="p-6 space-y-5">

                            {/* Tu enlace */}
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block">Tu enlace de invitación</label>
                                <div className="flex gap-2">
                                    <div className="flex-1 flex items-center gap-2 bg-background/60 border border-white/10 rounded-xl px-4 py-3 text-sm font-mono text-muted-foreground overflow-hidden">
                                        <LinkIcon className="h-3.5 w-3.5 shrink-0 text-primary" />
                                        <span className="truncate">{referLink}</span>
                                    </div>
                                    <button
                                        onClick={copyReferLink}
                                        className={`shrink-0 flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all ${referCopied
                                            ? 'bg-emerald-500 text-white'
                                            : 'bg-primary text-primary-foreground hover:bg-primary/90'
                                            }`}
                                    >
                                        {referCopied ? <CheckCircle2 className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                        {referCopied ? "¡Copiado!" : "Copiar"}
                                    </button>
                                </div>
                            </div>

                            {/* Compartir */}
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 block">Compartir por</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={shareWhatsApp}
                                        className="flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] py-3 text-sm font-bold hover:bg-[#25D366]/20 transition-all"
                                    >
                                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                                            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.118 1.532 5.845L.057 24l6.305-1.654A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.847 0-3.584-.48-5.098-1.32l-.364-.216-3.743.982.999-3.648-.237-.378A9.956 9.956 0 012 12c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10z" />
                                        </svg>
                                        WhatsApp
                                    </button>
                                    <button
                                        onClick={copyReferLink}
                                        className="flex items-center justify-center gap-2.5 rounded-xl bg-white/5 border border-white/10 text-muted-foreground py-3 text-sm font-bold hover:bg-white/10 hover:text-foreground transition-all"
                                    >
                                        <Send className="h-4 w-4" />
                                        Copiar Enlace
                                    </button>
                                </div>
                            </div>

                            {/* Cómo funciona */}
                            <div className="bg-muted/30 rounded-2xl p-4 border border-white/5">
                                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">¿Cómo funciona?</p>
                                <div className="flex flex-col gap-2">
                                    {[
                                        { num: "1", text: "Comparte tu enlace de invitación con amigos o familia" },
                                        { num: "2", text: "Tu amigo abre el enlace y crea su cuenta — ¡listo!" },
                                        { num: "3", text: "Al registrarse: tú recibes 1c (~$70 MXN) automáticamente" },
                                    ].map((step) => (
                                        <div key={step.num} className="flex items-start gap-3">
                                            <span className="shrink-0 h-5 w-5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-black flex items-center justify-center">{step.num}</span>
                                            <p className="text-xs text-muted-foreground leading-relaxed">{step.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
