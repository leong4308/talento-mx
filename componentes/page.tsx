import { Navbar } from "@/componentes/barra-navegacion"
import { HeroSection } from "@/componentes/seccion-principal"
import { HowItWorks } from "@/componentes/como-funciona"
import { CreditsSection } from "@/componentes/seccion-creditos"
import { ProfessionalsSection } from "@/componentes/seccion-profesionales"
import { Footer } from "@/componentes/pie-pagina"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorks />
        <CreditsSection />
        <ProfessionalsSection />
      </main>
      <Footer />
    </>
  )
}
