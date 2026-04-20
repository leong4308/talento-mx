import { Check, Coins, Zap } from "lucide-react"
import { Button } from "@/componentes/interfaz-usuario/boton"
import { LogoTalentoMX } from "@/componentes/interfaz-usuario/logo-talentomx"

const plans = [
  {
    name: "Suelto",
    credits: 1,
    price: 70,
    savings: null,
    recommended: false,
  },
  {
    name: "Explorador",
    credits: 5,
    price: 330,
    savings: 6,
    recommended: false,
  },
  {
    name: "Basico",
    credits: 10,
    price: 650,
    savings: 7,
    recommended: true,
  },
  {
    name: "Estandar",
    credits: 20,
    price: 1260,
    savings: 10,
    recommended: false,
  },
  {
    name: "Pro",
    credits: 50,
    price: 3075,
    savings: 12,
    recommended: false,
  },
  {
    name: "Empresarial",
    credits: 100,
    price: 6000,
    savings: 14,
    recommended: false,
  },
]

export function CreditsSection() {
  return (
    <section id="creditos" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-4 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
            <LogoTalentoMX size={16} />
            <span className="text-xs font-medium text-primary">
              Sistema de creditos
            </span>
          </div>
        </div>
        <h2 className="text-balance text-center font-display text-3xl font-bold text-foreground md:text-4xl">
          Compra creditos, conecta con talento
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-base text-muted-foreground">
          Los creditos son la moneda de TalentoMX. Compra paquetes y usa tus
          creditos para agendar sesiones o rentar herramientas.
        </p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-6 transition-all hover:shadow-md ${plan.recommended
                ? "border-2 border-primary bg-card shadow-lg shadow-primary/10"
                : "border-border bg-card"
                }`}
            >
              {plan.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    <Zap className="h-3 w-3" suppressHydrationWarning />
                    Recomendado
                  </span>
                </div>
              )}

              <div className="mb-4">
                <h3 className="font-display text-lg font-bold text-foreground">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {plan.credits} {plan.credits === 1 ? "credito" : "creditos"}
                </p>
              </div>

              <div className="mb-5 flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold text-foreground">
                  ${plan.price.toLocaleString("es-MX")}
                </span>
                <span className="text-sm text-muted-foreground">MXN</span>
              </div>

              <div className="mb-6 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">
                    {plan.credits} {plan.credits === 1 ? "credito" : "creditos"}{" "}
                    disponibles
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">
                    ${Math.round(plan.price / plan.credits)} MXN por credito
                  </span>
                </div>
                {plan.savings && (
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-success" />
                    <span className="text-sm font-medium text-success">
                      Ahorras {plan.savings}%
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-auto">
                <Button
                  className="w-full"
                  variant={plan.recommended ? "default" : "outline"}
                >
                  Comprar creditos
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
