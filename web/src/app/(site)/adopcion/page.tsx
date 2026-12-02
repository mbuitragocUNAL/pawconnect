import type { Metadata } from "next"
import Link from "next/link"
import { InformativeModuleCard, ReferenceNotice, ResourceLinks } from "@/components/pawconnect/informative-module"
import { informativeModules } from "@/lib/contenido-modulos"

export const metadata: Metadata = { title: "Adopción y hogares de paso" }

const adoptionModules = informativeModules.filter(
  (module) => module.id === "adopcion" || module.id === "hogares"
)

export default function AdoptionPage() {
  return (
    <section className="mx-auto flex max-w-[900px] flex-col gap-6 px-4 py-8 desk:py-14">
      <div className="flex flex-col gap-3">
        <span className="text-[13px] font-medium text-meta">Adopción responsable</span>
        <h1 className="text-[clamp(32px,3vw+20px,52px)] tracking-[-0.04em]">
          Adopta o sé hogar de paso
        </h1>
        <p className="max-w-[65ch] text-base leading-relaxed text-meta">
          PawConnect comparte orientación para los programas del IDPYBA. La disponibilidad de animales y
          las postulaciones se gestionan por los canales oficiales.
        </p>
      </div>
      <ReferenceNotice />
      <div className="grid gap-3">
        {adoptionModules.map((module) => (
          <InformativeModuleCard key={module.id} module={module} open />
        ))}
      </div>
      <aside className="flex flex-col gap-3 rounded-panel border border-line bg-paper p-5">
        <h2 className="m-0 font-heading text-xl font-normal">Canal oficial</h2>
        <p className="m-0 text-sm leading-relaxed text-meta">
          Consulta disponibilidad, próximas jornadas y requisitos directamente con el IDPYBA.
        </p>
        <ResourceLinks links={[{ label: "Visitar animalesbog.gov.co", href: "https://www.animalesbog.gov.co", verify: true }]} />
      </aside>
      <Link href="/guias" className="text-sm font-medium underline underline-offset-4">
        Volver a todas las guías
      </Link>
    </section>
  )
}
