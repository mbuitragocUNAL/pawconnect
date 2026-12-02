import type { Metadata } from "next"
import Link from "next/link"
import { InformativeModuleCard, ReferenceNotice, ResourceLinks } from "@/components/pawconnect/informative-module"
import { informativeModules, quickContacts } from "@/lib/contenido-modulos"

export const metadata: Metadata = { title: "Servicios y contactos útiles" }

const serviceModules = informativeModules.filter((module) =>
  ["vacunacion", "maltrato", "urgencias", "tenencia", "juridico", "cundinamarca"].includes(module.id)
)

export default function ServicesPage() {
  return (
    <section className="mx-auto flex max-w-[900px] flex-col gap-6 px-4 py-8 desk:py-14">
      <div className="flex flex-col gap-3">
        <span className="text-[13px] font-medium text-meta">Canales oficiales</span>
        <h1 className="text-[clamp(32px,3vw+20px,52px)] tracking-[-0.04em]">
          Servicios y orientación
        </h1>
        <p className="max-w-[65ch] text-base leading-relaxed text-meta">
          Encuentra contactos de atención y orientación para Bogotá y Cundinamarca. Ante una emergencia,
          llama al 123.
        </p>
      </div>
      <ReferenceNotice />
      <aside className="flex flex-col gap-3 rounded-panel border border-line bg-paper p-5">
        <h2 className="m-0 font-heading text-xl font-normal">Directorio rápido de contactos</h2>
        <ResourceLinks links={quickContacts} />
        <div className="border-t border-line pt-3 text-sm leading-relaxed">
          <strong className="block font-medium">Sede administrativa del IDPYBA</strong>
          <p className="mb-0 mt-1">
            Carrera 10 # 26-51, Torre Sur, piso 8 (Edificio Residencias Tequendama).
            Atención indicada: lunes a viernes, 8:00 a. m. a 5:00 p. m.
          </p>
        </div>
      </aside>
      <div className="grid gap-3">
        {serviceModules.map((module) => (
          <InformativeModuleCard key={module.id} module={module} />
        ))}
      </div>
      <aside className="rounded-tile border border-line bg-surface p-4 text-sm leading-relaxed">
        <strong className="block font-medium">Sobre el mapa de prestadores</strong>
        <p className="mb-0 mt-1">
          Este contenido no incluye un directorio completo de veterinarias, guarderías o paseadores con
          ubicaciones verificadas. Por eso no mostramos ubicaciones inventadas; el mapa de servicios requiere
          registros aprobados en PawConnect.
        </p>
      </aside>
      <div className="flex flex-wrap gap-4 text-sm">
        <Link href="/guias" className="font-medium underline underline-offset-4">
          Ver todas las guías
        </Link>
        <Link href="/adopcion" className="font-medium underline underline-offset-4">
          Adopción y hogares de paso
        </Link>
      </div>
    </section>
  )
}
