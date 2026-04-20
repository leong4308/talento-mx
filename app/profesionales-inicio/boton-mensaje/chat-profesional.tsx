"use client"

import React, { useState, useEffect, useRef } from "react"
import { Send, User, ChevronLeft, Brain, Cpu, MessageCircle, Paperclip, FileText, Image as ImageIcon } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/componentes/interfaz-usuario/boton"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/componentes/interfaz-usuario/dialogo"
import { NeuronaVisual } from "@/componentes/ia/neurona-visual"
import { useIABuscador } from "@/ganchos/use-ia-buscador"

interface Message {
    id: string
    text: string
    sender: "user" | "pro"
    timestamp: Date
    fileType?: "image" | "pdf" | "other"
    fileName?: string
    fileUrl?: string
}

interface ChatProfesionalProps {
    professionalName?: string
    professionalImage?: string
    professionalId?: string
    trigger?: React.ReactNode
    initialHasUnread?: boolean
    openWithContact?: string   // nombre del contacto a pre-seleccionar al abrir
    externalOpen?: boolean     // control externo del dialog
    onExternalOpenChange?: (open: boolean) => void
}

export function ChatProfesional({
    professionalName = "Asistente TalentoMX",
    professionalImage = "",
    professionalId = "default-ai",
    trigger,
    initialHasUnread = false,
    openWithContact,
    externalOpen,
    onExternalOpenChange
}: ChatProfesionalProps) {
    // Mock recent chats data — se inyecta el contacto dinámico si se pasa openWithContact
    const recentChats = [
        {
            id: professionalId,
            name: professionalName,
            image: professionalImage,
            lastMsg: "¡Hola! Soy...",
            status: "online",
            initialMsg: `¡Hola! Soy ${professionalName}. ¿En qué puedo ayudarte hoy?`
        },
        ...(openWithContact && openWithContact !== professionalName ? [{
            id: `contact-${openWithContact}`,
            name: openWithContact,
            image: "",
            lastMsg: "Hola, acabo de iniciar la renta.",
            status: "online" as const,
            initialMsg: `Hola, ya recibí el equipo. Cualquier duda te aviso.`
        }] : []),
        {
            id: "pro-2",
            name: "Dra. Elena Ruiz",
            image: "",
            lastMsg: "Gracias por avisar.",
            status: "offline",
            initialMsg: "Hola, soy la Dra. Elena. Revisa los documentos que te envié."
        },
        {
            id: "pro-3",
            name: "Arq. Carlos Sosa",
            image: "",
            lastMsg: "El presupuesto está listo.",
            status: "online",
            initialMsg: "Buen día, ya tengo los planos listos para tu revisión."
        },
    ]

    // Initialize messages state for all chats
    const [allMessages, setAllMessages] = useState<Record<string, Message[]>>(() => {
        const initialStates: Record<string, Message[]> = {}
        recentChats.forEach(chat => {
            initialStates[chat.id] = [
                {
                    id: `init-${chat.id}`,
                    text: chat.initialMsg,
                    sender: "pro",
                    timestamp: new Date()
                }
            ]
        })
        return initialStates
    })

    const [inputValue, setInputValue] = useState("")
    const [open, setOpen] = useState(false)
    const [hasUnread, setHasUnread] = useState(initialHasUnread)
    const [activeChatId, setActiveChatId] = useState(professionalId)
    const scrollRef = useRef<HTMLDivElement>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Control externo: si se pasa externalOpen, lo usamos
    const isOpen = externalOpen !== undefined ? externalOpen : open
    const setIsOpen = (val: boolean) => {
        if (onExternalOpenChange) onExternalOpenChange(val)
        else setOpen(val)
    }

    // Cuando se abre con un contacto externo, auto-seleccionar ese chat
    useEffect(() => {
        if (externalOpen && openWithContact) {
            const contactId = `contact-${openWithContact}`
            setActiveChatId(contactId)
        }
    }, [externalOpen, openWithContact])

    // Current active chat data
    const activeChat = recentChats.find(c => c.id === activeChatId) || recentChats[0]
    const messages = allMessages[activeChatId] || []

    useEffect(() => {
        if (isOpen) {
            setHasUnread(false)
        }
    }, [isOpen])

    // AI aspects
    const { salida, estaPensando, procesarBusqueda, pesos, sesgo, entradas } = useIABuscador()

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages])

    const handleSendMessage = () => {
        if (!inputValue.trim()) return

        const newMessage: Message = {
            id: Date.now().toString(),
            text: inputValue,
            sender: "user",
            timestamp: new Date()
        }

        const currentChatId = activeChatId
        setAllMessages(prev => ({
            ...prev,
            [currentChatId]: [...(prev[currentChatId] || []), newMessage]
        }))
        setInputValue("")

        // IA processing simulation
        procesarBusqueda(inputValue)

        // Simulate pro response after AI "thinks"
        setTimeout(() => {
            const proResponse: Message = {
                id: (Date.now() + 1).toString(),
                text: getSimulatedResponse(inputValue, activeChat.name),
                sender: "pro",
                timestamp: new Date()
            }
            setAllMessages(prev => ({
                ...prev,
                [currentChatId]: [...(prev[currentChatId] || []), proResponse]
            }))
            if (!open) {
                setHasUnread(true)
            }
        }, 1500)
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        const isImage = file.type.startsWith("image/")
        const isPdf = file.type === "application/pdf"

        const newMessage: Message = {
            id: Date.now().toString(),
            text: isImage ? "Imagen enviada" : `Archivo: ${file.name}`,
            sender: "user",
            timestamp: new Date(),
            fileType: isImage ? "image" : isPdf ? "pdf" : "other",
            fileName: file.name,
            fileUrl: URL.createObjectURL(file)
        }

        const currentChatId = activeChatId
        setAllMessages(prev => ({
            ...prev,
            [currentChatId]: [...(prev[currentChatId] || []), newMessage]
        }))

        // Reset input
        if (fileInputRef.current) fileInputRef.current.value = ""
    }
    // Coamentarios automatico quitar
    const getSimulatedResponse = (input: string, name: string) => {
        const lowerInput = input.toLowerCase()
        if (lowerInput.includes("hola") || lowerInput.includes("buenos dias")) {
            return `¡Buen día! Es un gusto saludarte. Soy ${name}.`
        }
        if (lowerInput.includes("precio") || lowerInput.includes("cuanto")) {
            return "Mis tarifas base están en mi perfil, pero podemos ajustarlas según la complejidad de tu proyecto."
        }
        if (lowerInput.includes("disponible") || lowerInput.includes("cuando")) {
            return "Tengo algunos espacios libres esta semana. ¿Qué horario te queda mejor?"
        }
        return "Entiendo perfectamente. Déjame revisar mis notas y te doy una respuesta detallada en un momento."
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <div className="relative cursor-pointer">
                    {trigger || (
                        <Button variant="outline" size="sm" className="gap-1 text-xs bg-transparent">
                            <MessageCircle className="h-3.5 w-3.5" />
                            Mensaje
                        </Button>
                    )}
                    {hasUnread && (
                        <span className="absolute -top-1 -right-1 flex h-3 w-3 z-20">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary border-2 border-white dark:border-gray-900"></span>
                        </span>
                    )}
                </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[950px] w-[95vw] h-[85vh] max-h-[850px] flex flex-row p-0 overflow-hidden bg-card border-border"> {/* Ancho total extendido */}

                {/* Lateral Sidebar: Lista de Chats */}
                <div className="hidden md:flex w-[300px] border-r border-border flex-col bg-muted/20">
                    <div className="p-5 border-b border-border bg-card/50">
                        <h3 className="font-bold text-lg text-foreground">Mensajes</h3>
                        <p className="text-xs text-muted-foreground mt-1">Tus conversaciones recientes</p>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        {recentChats.map((chat) => (
                            <div
                                key={chat.id}
                                className={`flex items-center gap-3 p-4 border-b border-border/50 cursor-pointer transition-all hover:bg-primary/5 ${activeChatId === chat.id ? "bg-primary/10 border-r-2 border-r-primary" : ""}`}
                                onClick={() => setActiveChatId(chat.id)}
                            >
                                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-primary/10">
                                    {chat.image ? (
                                        <img src={chat.image} alt={chat.name} className="object-cover h-full w-full" />
                                    ) : (
                                        <div className="bg-primary/10 flex items-center justify-center h-full w-full">
                                            <User className="h-5 w-5 text-primary" />
                                        </div>
                                    )}
                                    <div className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card ${chat.status === "online" ? "bg-success" : "bg-muted-foreground/30"}`} />
                                </div>
                                <div className="flex flex-col min-w-0">
                                    <span className="text-sm font-bold text-foreground truncate">{chat.name}</span>
                                    <span className="text-xs text-muted-foreground truncate">{chat.lastMsg}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Chat Area */}
                <div className="flex-1 flex flex-col min-w-0">
                    <DialogHeader className="p-4 border-b border-border bg-muted/30">
                        <div className="flex items-center gap-3">
                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-primary/20">
                                {activeChat.image ? (
                                    <img src={activeChat.image} alt={activeChat.name} className="object-cover h-full w-full" />
                                ) : (
                                    <div className="bg-primary/10 flex items-center justify-center h-full w-full">
                                        <User className="h-5 w-5 text-primary" />
                                    </div>
                                )}
                                <div className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-card ${activeChat.status === "online" ? "bg-success" : "bg-muted-foreground/30"}`} />
                            </div>
                            <div className="flex flex-1 flex-col">
                                <DialogTitle className="text-xl font-bold text-foreground leading-none">
                                    {activeChat.name}
                                </DialogTitle>
                                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
                                    {activeChat.status === "online" ? "En línea" : "Desconectado"}
                                </span>
                            </div>
                        </div>
                    </DialogHeader>

                    {/* Chat Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-muted" ref={scrollRef}>
                        {/* Optional Neurona Visualization Overlay when thinking */}
                        <AnimatePresence>
                            {estaPensando && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="sticky top-0 z-10 mb-4 rounded-2xl overflow-hidden border border-primary/20 shadow-lg shadow-primary/5"
                                >
                                    {/* Component Neurona Visualization... */}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {messages.map((m) => (
                            <div key={m.id} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                                <div className={`max-w-[85%] rounded-2xl px-5 py-3 text-base ${m.sender === "user"
                                    ? "bg-primary text-primary-foreground rounded-tr-none shadow-md shadow-primary/10"
                                    : "bg-muted text-foreground rounded-tl-none border border-border"
                                    }`}>
                                    {m.fileType === "image" && m.fileUrl && (
                                        <div className="mb-2 max-w-full overflow-hidden rounded-lg">
                                            <img src={m.fileUrl} alt={m.fileName} className="h-auto w-full object-cover max-h-[300px]" />
                                        </div>
                                    )}
                                    {m.fileType && m.fileType !== "image" && (
                                        <div className="mb-2 flex items-center gap-3 p-3 rounded-xl bg-background/20 border border-white/10">
                                            {m.fileType === "pdf" ? <FileText className="h-8 w-8 text-rose-400" /> : <Paperclip className="h-8 w-8 text-blue-400" />}
                                            <div className="flex flex-col min-w-0">
                                                <span className="text-sm font-bold truncate">{m.fileName}</span>
                                                <span className="text-[10px] opacity-70 uppercase font-bold tracking-widest">{m.fileType}</span>
                                            </div>
                                        </div>
                                    )}
                                    {m.text}
                                    <div className="flex items-center justify-between gap-4 mt-1">
                                        <div className={`text-[9px] opacity-50 ${m.sender === "user" ? "text-right" : "text-left"}`}>
                                            {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                        {m.sender === "user" && (
                                            <div className="text-[9px] opacity-70 font-bold uppercase tracking-tighter">
                                                Enviado
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Footer Input */}
                    <div className="p-4 bg-muted/30 border-t border-border mt-auto">
                        <form
                            className="flex gap-2"
                            onSubmit={(e) => {
                                e.preventDefault()
                                handleSendMessage()
                            }}
                        >
                            <input
                                type="file"
                                className="hidden"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                accept="image/*,application/pdf"
                            />
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                className="h-12 w-12 shrink-0 rounded-xl bg-card border-border hover:bg-primary/5 transition-all text-muted-foreground hover:text-primary"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <Paperclip className="h-5 w-5" />
                            </Button>
                            <input
                                type="text"
                                placeholder="Escribe un mensaje..."
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                className="flex-1 bg-card border border-border rounded-xl px-5 py-3 text-base focus:outline-none focus:ring-1 focus:ring-primary/40 transition-all"
                            />
                            <Button type="submit" size="icon" className="h-12 w-12 shrink-0" disabled={!inputValue.trim()}>
                                <Send className="h-4 w-4" />
                            </Button>
                        </form>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
