import Image from "next/image"
import Link from "next/link"
import { cn } from "cn"
import firma from "../../../public/brand/firma.png"

/** The PawConnect signature (dog-and-cat emblem + wordmark), see public/brand/README.md. */
export function Brand({ compact, className }: { compact?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="PawConnect, inicio" className={cn("inline-flex shrink-0 items-center", className)}>
      <Image
        src={firma}
        alt="PawConnect"
        className={cn("w-auto", compact ? "h-8" : "h-9")}
        sizes={compact ? "137px" : "154px"}
      />
    </Link>
  )
}
