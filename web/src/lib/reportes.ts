"use client"

import { apiAssetUrl, apiFetch } from "@/lib/api"
import type { Report } from "@/lib/domain"

/** A report as the public API returns it (`GET /api/reportes/`). */
export type ApiReport = {
  id: string
  tipo: "perdido" | "encontrado" | "visto"
  especie: "perro" | "gato"
  nombre: string
  fecha_evento: string
  zona: { nombre: string }
  fotos: { recorte: string }[]
}

type Paginated<T> = { count: number; next: string | null; previous: string | null; results: T[] }

const DAY_MS = 24 * 60 * 60 * 1000

/** "hoy", "ayer", "hace 3 días", or the date when it is older than two weeks. */
export function relativeDay(isoDate: string, now = new Date()): string {
  const date = new Date(`${isoDate}T12:00:00`)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12)
  const days = Math.round((today.getTime() - date.getTime()) / DAY_MS)
  if (days <= 0) return "hoy"
  if (days === 1) return "ayer"
  if (days < 15) return `hace ${days} días`
  return date.toLocaleDateString("es-CO", { day: "numeric", month: "short" })
}

export function toReport(item: ApiReport): Report {
  const animal = item.especie === "perro" ? "Perro" : "Gato"
  return {
    id: item.id,
    type: item.tipo,
    species: item.especie,
    title: item.nombre || `${animal} ${item.tipo}`,
    zone: item.zona.nombre,
    when: relativeDay(item.fecha_evento),
    photo: apiAssetUrl(item.fotos[0]?.recorte),
    alt: `Reporte ${item.nombre || item.especie}`,
  }
}

export async function fetchReports(query?: URLSearchParams): Promise<Report[]> {
  const response = await apiFetch<Paginated<ApiReport> | ApiReport[]>(
    `/reportes/${query?.size ? `?${query}` : ""}`
  )
  const data = Array.isArray(response) ? response : response.results
  return data.map(toReport)
}
