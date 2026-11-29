import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Button, Heading } from "@modules/common/components/ui"

const Hero = () => {
  return (
    <div className="relative h-[52vh] min-h-[420px] w-full border-b border-ui-border-base overflow-hidden">
      <Image
        src="/hero-banner.webp"
        alt="Budget picks under ₹500 — phone covers, beauty, fashion, jewellery and home essentials"
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-white/70" />
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center px-6 small:p-32 gap-6">
        <span>
          <Heading
            level="h1"
            className="text-3xl leading-10 text-ui-fg-base font-normal"
          >
            Inventashif Store
          </Heading>
          <Heading
            level="h2"
            className="text-3xl leading-10 text-ui-fg-subtle font-normal"
          >
            Budget picks under ₹500 — delivered across India.
          </Heading>
        </span>
        <p className="text-ui-fg-subtle text-base">
          Cash on Delivery available · Free shipping · Ships in 2–3 working
          days
        </p>
        <LocalizedClientLink href="/store">
          <Button variant="primary">Shop now</Button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default Hero
