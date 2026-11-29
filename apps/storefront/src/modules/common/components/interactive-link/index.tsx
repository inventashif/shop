import { ArrowUpRightMini } from "@medusajs/icons"
import LocalizedClientLink from "../localized-client-link"
type InteractiveLinkProps = {
  href: string
  children?: React.ReactNode
  onClick?: () => void
}

const InteractiveLink = ({
  href,
  children,
  onClick,
  ...props
}: InteractiveLinkProps) => {
  return (
    <LocalizedClientLink
      className="group inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brass underline decoration-rule underline-offset-4 hover:decoration-brass"
      href={href}
      onClick={onClick}
      {...props}
    >
      <span>{children}</span>
      <ArrowUpRightMini
        aria-hidden="true"
      />
    </LocalizedClientLink>
  )
}

export default InteractiveLink
