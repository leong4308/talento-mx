import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, DM_Sans } from "next/font/google"
import { ThemeProvider } from "@/componentes/proveedor-tema"
import { Toaster } from "@/componentes/interfaz-usuario/notificador-emergente"

import "./estilos-globales.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "TalentoMX - Hay talento, solo falta apoyarlo",
  description:
    "Plataforma mexicana que conecta profesionales verificados con personas que necesitan servicios especializados. Paga con creditos de forma segura y transparente.",
  generator: "TalentoMX",
  other: {
    "darkreader-lock": "true",
  },
}

export const viewport: Viewport = {
  themeColor: "#1570EF",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${dmSans.variable} font-sans antialiased`}
        style={{
          paddingLeft: 'env(safe-area-inset-left)',
          paddingRight: 'env(safe-area-inset-right)',
        }}
        suppressHydrationWarning
      >
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            try {
              var role = localStorage.getItem('talento_user_role');
              var isRegistered = localStorage.getItem('talento_estudiante_registered') === 'true';
              var pathname = window.location.pathname;
              if ((role || isRegistered) && pathname !== '/' && pathname !== '/registro') {
                document.body.classList.add('is-authenticated');
              }
            } catch (e) {}
          })()
        ` }} />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
