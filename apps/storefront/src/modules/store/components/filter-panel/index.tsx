"use client"

import { ChevronDownMini } from "@medusajs/icons"
import { type ReactNode, useId, useState } from "react"

export default function FilterPanel({ title, children }: { title: string; children: ReactNode }) {
  const id = useId()
  const [expanded, setExpanded] = useState(false)

  return (
    <aside aria-label={title} className="filter-panel">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(!expanded)}
        className="flex min-h-11 w-full items-center justify-between px-4 text-sm font-semibold small:hidden"
      >
        {title}
        <ChevronDownMini className={expanded ? "rotate-180" : ""} aria-hidden="true" />
      </button>
      <p className="eyebrow hidden border-b border-rule p-4 small:block">{title}</p>
      <div id={id} className={`${expanded ? "flex" : "hidden"} flex-col gap-5 p-4 small:flex`}>
        {children}
      </div>
    </aside>
  )
}
