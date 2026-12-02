import type { IconName } from "@/components/pawconnect/icon"

/** Web header (≥ 960px). */
export const webNav = [
  { href: "/reportes", label: "Reportes" },
  { href: "/buscar", label: "Buscar por foto" },
  { href: "/mapa", label: "Mapa" },
  { href: "/adopcion", label: "Adopción" },
  { href: "/guias", label: "Guías" },
  { href: "/servicios", label: "Servicios" },
] as const

/** Phone tab bar (< 960px). The middle tab is the publish action. */
export const phoneTabs: { href: string; label: string; icon: IconName; action?: boolean }[] = [
  { href: "/", label: "Inicio", icon: "home" },
  { href: "/mapa", label: "Mapa", icon: "zone" },
  { href: "/publicar", label: "Publicar reporte", icon: "plus", action: true },
  { href: "/mis-casos", label: "Mis casos", icon: "paw" },
  { href: "/mas", label: "Más", icon: "dots" },
]

/** Legal pages waiting for copy approved by the PawConnect team. */
export const pendingRoutes: Record<string, { title: string }> = {
  datos: { title: "Política de tratamiento de datos" },
  terminos: { title: "Términos de uso" },
}
