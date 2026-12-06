"use client"

import { useEffect, useState } from "react"
import { cn } from "cn"
import { ReportCard, ReportRow } from "@/components/pawconnect/report-card"
import type { Report } from "@/lib/domain"
import { fetchReports } from "@/lib/reportes"

// The home page shows the same recent reports in up to three places; ask the API once.
let pending: Promise<Report[]> | null = null
function recentReports(): Promise<Report[]> {
  pending ??= fetchReports().catch((error) => {
    pending = null
    throw error
  })
  return pending
}

type State = { status: "loading" } | { status: "ready"; reports: Report[] } | { status: "error" }

function useRecentReports(): State {
  const [state, setState] = useState<State>({ status: "loading" })
  useEffect(() => {
    let alive = true
    recentReports().then(
      (reports) => alive && setState({ status: "ready", reports }),
      () => alive && setState({ status: "error" })
    )
    return () => {
      alive = false
    }
  }, [])
  return state
}

/** The latest public reports from the API, as rows (phone, map overlay) or cards (web grid). */
export function RecentReports({
  variant,
  count,
  className,
}: {
  variant: "rows" | "cards"
  count: number
  className?: string
}) {
  const state = useRecentReports()

  if (state.status === "error") {
    return <p className={cn("text-sm text-meta", className)}>No pudimos cargar los reportes. Intenta de nuevo en un momento.</p>
  }
  if (state.status === "ready" && state.reports.length === 0) {
    return <p className={cn("text-sm text-meta", className)}>Todavía no hay reportes publicados.</p>
  }

  const reports = state.status === "ready" ? state.reports.slice(0, count) : []
  const placeholders = state.status === "loading" ? Array.from({ length: count }, (_, i) => i) : []

  if (variant === "rows") {
    return (
      <div className={cn("contents", className)} aria-busy={state.status === "loading"}>
        {reports.map((r) => (
          <ReportRow key={r.id} report={r} href={`/reportes/${r.id}`} />
        ))}
        {placeholders.map((i) => (
          <div key={i} className="h-[94px] animate-pulse rounded-tile border border-line bg-paper" />
        ))}
      </div>
    )
  }

  return (
    <div
      className={cn("grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5", className)}
      aria-busy={state.status === "loading"}
    >
      {reports.map((r) => (
        <ReportCard key={r.id} report={r} href={`/reportes/${r.id}`} />
      ))}
      {placeholders.map((i) => (
        <div key={i} className="aspect-[4/5] animate-pulse rounded-panel border border-line bg-paper" />
      ))}
    </div>
  )
}
