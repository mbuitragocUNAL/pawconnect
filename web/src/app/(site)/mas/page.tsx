import type { Metadata } from "next"
import Link from "next/link"
import { Icon, type IconName } from "@/components/pawconnect/icon"
import { ReferenceNotice } from "@/components/pawconnect/informative-module"

export const metadata: Metadata = { title: "Más información" }

const links: { href: string; title: string; description: string; icon: IconName }[] = [
  {
    href: "/guias",
    title: "Guías y trámites",
    description: "Salud, tenencia responsable, denuncias y orientación jurídica.",
    icon: "book",
  },
  {
    href: "/adopcion",
    title: "Adopción y hogares de paso",
    description: "Consulta los programas del IDPYBA y cómo participar.",
    icon: "heart",
  },
  {
    href: "/servicios",
    title: "Servicios y contactos",
    description: "Canales oficiales de atención para Bogotá y Cundinamarca.",
    icon: "bell",
  },
  {
    href: "/mapa",
    title: "Mapa de reportes",
    description: "Explora los reportes publicados sin revelar ubicaciones exactas.",
    icon: "zone",
  },
]

export default function MorePage() {
  return (
    <section className="mx-auto flex max-w-[760px] flex-col gap-6 px-4 py-8 desk:py-14">
      <div className="flex flex-col gap-3">
        <span className="text-[13px] font-medium text-meta">PawConnect</span>
        <h1 className="text-[clamp(32px,3vw+20px,52px)] tracking-[-0.04em]">Más información</h1>
        <p className="text-base leading-relaxed text-meta">
          Accesos a recursos y canales de orientación para el cuidado animal.
        </p>
      </div>
      <ReferenceNotice />
      <nav aria-label="Más información" className="grid gap-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center gap-4 rounded-panel border border-line bg-paper p-5 no-underline transition-colors hover:border-line-strong"
          >
            <Icon name={link.icon} className="size-6" />
            <span className="min-w-0 flex-1">
              <strong className="block font-heading text-xl font-normal">{link.title}</strong>
              <span className="mt-1 block text-sm text-meta">{link.description}</span>
            </span>
            <Icon name="chev" />
          </Link>
        ))}
      </nav>
    </section>
  )
}
