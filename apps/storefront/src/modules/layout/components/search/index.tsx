"use client"

import { MagnifyingGlass } from "@medusajs/icons"
import dynamic from "next/dynamic"
import Link from "next/link"
import { useParams } from "next/navigation"

import useToggleState from "@lib/hooks/use-toggle-state"
import SearchDrawer from "./drawer"

const SearchContent = dynamic(() => import("./search-content"), {
  loading: () => <p role="status" className="p-5 text-sm">Loading search…</p>,
})

export default function Search() {
  const { state: isOpen, open, close } = useToggleState()
  const { countryCode } = useParams<{ countryCode: string }>()

  return (
    <>
      <Link
        href={`/${countryCode}/search`}
        prefetch={false}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          open()
        }}
        aria-label="Search products"
        className="nav-action"
        data-testid="nav-search-button"
      >
        <MagnifyingGlass className="h-5 w-5" aria-hidden="true" />
        <span className="hidden small:inline">Search</span>
      </Link>
      <SearchDrawer isOpen={isOpen} close={close}>
        <SearchContent onNavigate={close} />
      </SearchDrawer>
    </>
  )
}
