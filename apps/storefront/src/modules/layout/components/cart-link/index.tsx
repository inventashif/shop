import { ShoppingBag } from "@medusajs/icons"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function CartLink({ count }: { count: number }) {
  return (
    <LocalizedClientLink href="/cart" className="nav-action relative h-full" data-testid="nav-cart-link" aria-label={`Cart (${count})`}>
      <ShoppingBag className="h-5 w-5" aria-hidden="true" />
      <span className="hidden small:inline">{`Cart (${count})`}</span>
      {count > 0 && (
        <span aria-hidden="true" className="absolute right-0 top-1.5 rounded-full bg-ink px-1.5 text-[0.625rem] leading-4 text-white small:hidden">
          {count}
        </span>
      )}
    </LocalizedClientLink>
  )
}
