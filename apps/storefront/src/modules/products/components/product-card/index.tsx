import { ArrowUpRightMini } from "@medusajs/icons"
import type { ReactNode } from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"

type ProductCardProps = {
  handle: string
  title: string
  thumbnail?: string | null
  price: ReactNode
}

export default function ProductCard({ handle, title, thumbnail, price }: ProductCardProps) {
  return (
    <LocalizedClientLink href={`/products/${handle}`} className="shop-card group">
      <div data-testid="product-wrapper">
        <Thumbnail thumbnail={thumbnail} size="full" className="border-b border-rule" />
        <div className="shop-card-copy">
          <p className="line-clamp-2 min-h-10 text-sm font-medium leading-5 text-ink sm:text-base sm:leading-6 sm:min-h-12" data-testid="product-title">
            {title}
          </p>
          <div className="flex items-end justify-between gap-1">
            <div className="flex flex-wrap items-baseline gap-x-2">{price}</div>
            <ArrowUpRightMini className="mb-0.5 shrink-0 text-brass" aria-hidden="true" />
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
