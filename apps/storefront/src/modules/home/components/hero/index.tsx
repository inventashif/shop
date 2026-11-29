import { ArrowRight } from "@medusajs/icons"
import Image from "next/image"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function Hero({ hasCategories }: { hasCategories: boolean }) {
  return (
    <section aria-labelledby="edit-title" className="edit-hero text-white">
      <div className="content-container grid items-center gap-7 py-8 sm:py-10 md:grid-cols-2 md:gap-10 small:gap-16 small:py-14">
        <div>
          <p className="eyebrow flex items-center gap-3 text-champagne">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            The Inventashif edit
          </p>
          <h1 id="edit-title" className="my-4 font-display text-[clamp(2.8rem,5.3vw,5rem)] leading-[1.02] tracking-[-0.045em]">
            Little luxuries.<br />
            <em className="text-champagne">Everyday prices.</em>
          </h1>
          <p className="max-w-sm text-[0.95rem] leading-relaxed text-slate-200 small:text-base">
            Printed sarees, golden jhumkas and playful phone covers.
            All under ₹500.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
            <LocalizedClientLink href="/store" className="inline-flex min-h-11 items-center gap-3 rounded-sm bg-champagne px-5 text-sm font-semibold text-ink hover:bg-white">
              Shop all finds <ArrowRight aria-hidden="true" />
            </LocalizedClientLink>
            {hasCategories && (
              <a href="#departments" className="inline-flex min-h-11 items-center text-sm font-medium text-white underline decoration-white/50 underline-offset-4 hover:decoration-white">
                Browse categories
              </a>
            )}
          </div>
        </div>
        <figure className="relative mb-1.5 mr-1.5 border border-white/20 bg-linen p-1.5 text-ink after:pointer-events-none after:absolute after:-inset-y-px after:-inset-x-px after:translate-x-1.5 after:translate-y-1.5 after:border-b after:border-r after:border-champagne/60">
          <picture>
            <source media="(min-width: 1024px)" srcSet="/everyday-edit-1200.webp" />
            <Image
              src="/everyday-edit-640.webp"
              width={640}
              height={365}
              loading="eager"
              fetchPriority="high"
              alt="A peach bear phone case, folded textiles, perfume and gold jhumkas on linen"
              className="block h-auto w-full"
            />
          </picture>
          <figcaption className="flex items-baseline justify-between gap-3 px-2 pb-1 pt-2 sm:px-3">
            <span className="font-display text-base italic sm:text-lg">Texture, scent &amp; shine</span>
            <span className="eyebrow text-[0.625rem]">Plate No. 01</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
