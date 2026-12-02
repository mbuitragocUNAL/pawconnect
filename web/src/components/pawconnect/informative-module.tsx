import { Icon } from "@/components/pawconnect/icon"
import {
  referenceNotice,
  type InformativeModule,
  type ModuleLink,
} from "@/lib/contenido-modulos"

export function ReferenceNotice() {
  return (
    <aside className="rounded-tile border border-line bg-surface p-4 text-sm leading-relaxed">
      <strong className="block font-medium">Ten en cuenta</strong>
      <p className="mb-0 mt-1">{referenceNotice}</p>
    </aside>
  )
}

export function ResourceLinks({ links }: { links: ModuleLink[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2 p-0">
      {links.map((link) => (
        <li key={`${link.href}-${link.label}`}>
          <a
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            className="inline-flex items-start gap-2 font-medium underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            <span>{link.label}</span>
            {link.verify ? (
              <span className="text-xs font-normal text-meta">· Verificar</span>
            ) : null}
            {link.href.startsWith("http") ? (
              <Icon name="arrow" className="mt-0.5 size-4" />
            ) : null}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function InformativeModuleCard({
  module,
  open = false,
}: {
  module: InformativeModule
  open?: boolean
}) {
  return (
    <details
      id={module.id}
      open={open}
      className="group scroll-mt-24 rounded-panel border border-line bg-paper"
    >
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
        <span>
          <strong className="block font-heading text-xl font-normal tracking-tight">
            {module.title}
          </strong>
          <span className="mt-1 block text-sm leading-relaxed text-meta">
            {module.summary}
          </span>
        </span>
        <Icon name="chev" className="mt-1 rotate-90 transition-transform group-open:-rotate-90" />
      </summary>
      <div className="flex flex-col gap-5 border-t border-line px-5 py-5">
        {module.location ? (
          <p className="m-0 text-sm leading-relaxed">
            <strong>Ubicación:</strong> {module.location}
          </p>
        ) : null}
        {module.requirements?.length ? (
          <InfoList title="Quién puede acceder y requisitos" items={module.requirements} />
        ) : null}
        {module.steps?.length ? (
          <InfoList title="Pasos" items={module.steps} ordered />
        ) : null}
        {module.recommendations?.length ? (
          <InfoList title="Información útil" items={module.recommendations} />
        ) : null}
        {module.cost ? (
          <p className="m-0 text-sm leading-relaxed">
            <strong>Costo:</strong> {module.cost}
          </p>
        ) : null}
        {module.verification ? (
          <aside className="rounded-tile border border-line bg-surface p-3.5 text-sm leading-relaxed">
            <strong className="block font-medium">⚠️ Verifica antes de ir</strong>
            <p className="mb-0 mt-1">{module.verification}</p>
          </aside>
        ) : null}
        {module.contacts?.length ? (
          <div className="flex flex-col gap-2">
            <h3 className="m-0 text-base font-medium">Contacto y enlaces</h3>
            <ResourceLinks links={module.contacts} />
          </div>
        ) : null}
        <div className="flex flex-col gap-2">
          <h3 className="m-0 text-base font-medium">Fuentes oficiales</h3>
          <ResourceLinks links={module.sources} />
        </div>
      </div>
    </details>
  )
}

function InfoList({
  title,
  items,
  ordered = false,
}: {
  title: string
  items: string[]
  ordered?: boolean
}) {
  const List = ordered ? "ol" : "ul"
  return (
    <div className="flex flex-col gap-2">
      <h3 className="m-0 text-base font-medium">{title}</h3>
      <List className="m-0 flex flex-col gap-2 pl-5 text-sm leading-relaxed marker:text-meta">
        {items.map((item) => <li key={item}>{item}</li>)}
      </List>
    </div>
  )
}
