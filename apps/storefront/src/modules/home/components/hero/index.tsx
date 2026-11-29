import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <section aria-labelledby="shop-hero-title" className="bg-[#fbf5ee] text-[#43253d]">
      <div className="relative isolate overflow-hidden">
        <Image
          src="/hero-banner.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40 small:opacity-100"
        />
        <div className="relative mx-auto flex max-w-xl flex-col items-center px-6 py-16 text-center small:py-24">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em]">
            Inventashif Store
          </p>
          <h1 id="shop-hero-title" className="font-serif text-5xl leading-none tracking-tight small:text-7xl">
            Everyday finds.<br /><em>Under ₹500.</em>
          </h1>
          <p className="my-6 max-w-xs text-base">
            Beauty, fashion and little things for home, delivered across India.
          </p>
          <LocalizedClientLink href="/store" className="rounded-full bg-[#43253d] px-7 py-3 font-semibold text-white hover:bg-[#613552] focus-visible:outline-offset-4">
            Shop the collection <span aria-hidden="true">→</span>
          </LocalizedClientLink>
        </div>
      </div>
      <ul aria-label="Delivery information" className="flex flex-wrap justify-center gap-x-6 gap-y-1 bg-[#43253d] px-4 py-3 text-center text-xs font-medium text-white">
        <li>Cash on Delivery</li>
        <li>Free shipping</li>
        <li>Ships in 2–3 working days</li>
      </ul>
    </section>
  )
}

export default Hero
