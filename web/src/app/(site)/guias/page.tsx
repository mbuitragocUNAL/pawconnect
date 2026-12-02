import type { Metadata } from "next"
import Link from "next/link"
import { InformativeModuleCard, ReferenceNotice } from "@/components/pawconnect/informative-module"
import { informativeModules } from "@/lib/contenido-modulos"

export const metadata: Metadata = { title: "Guías y trámites" }

const guides = informativeModules.filter(
  (module) => !["adopcion", "hogares"].includes(module.id)
)

export default function GuidesPage() {
  return (
    <section className="mx-auto flex max-w-[900px] flex-col gap-6 px-4 py-8 desk:py-14">
      <div className="flex flex-col gap-3">
        <span className="text-[13px] font-medium text-meta">Bogotá y Cundinamarca</span>
        <h1 className="text-[clamp(32px,3vw+20px,52px)] tracking-[-0.04em]">
          Guías para cuidar a tu animal
        </h1>
        <p className="max-w-[65ch] text-base leading-relaxed text-meta">
          Información práctica de programas y canales oficiales. Elige un tema para consultar requisitos,
          pasos y enlaces de referencia.
        </p>
      </div>
      <ReferenceNotice />
      <div className="grid gap-3">
        {guides.map((module) => (
          <InformativeModuleCard key={module.id} module={module} />
        ))}
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        <Link href="/adopcion" className="font-medium underline underline-offset-4">
          Adopción y hogares de paso
        </Link>
        <Link href="/servicios" className="font-medium underline underline-offset-4">
          Servicios y contactos útiles
        </Link>
      </div>
    </section>
  )
}
