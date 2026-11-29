import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import { getRegion, listRegions } from "@lib/data/regions"
import { toJsonLd } from "@lib/util/product-structured-data"
import { getSiteOrigin, listCountryCodes, STORE_NAME } from "@lib/util/site"
import { buildRegionsReturnPolicies } from "@lib/util/store-policies"

export const dynamic = "force-static"
export const revalidate = 60

export async function generateMetadata(props: {
  params: Promise<{ countryCode: string }>
}): Promise<Metadata> {
  const { countryCode } = await props.params
  const [origin, regions] = await Promise.all([getSiteOrigin(), listRegions()])

  return {
    title: "Inventashif Store — Budget picks under ₹500",
    description:
      "Budget picks under ₹500, delivered across India. Cash on Delivery available.",
    alternates: {
      canonical: `${origin}/${countryCode}`,
      languages: {
        ...Object.fromEntries(
          listCountryCodes(regions).map((code) => [
            `en-${code.toUpperCase()}`,
            `${origin}/${code}`,
          ])
        ),
        "x-default": origin,
      },
    },
  }
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const [region, { collections }, categories] = await Promise.all([
    getRegion(countryCode),
    listCollections({ fields: "id, handle, title" }),
    listCategories({ fields: "id,name,handle,parent_category_id" }),
  ])
  const departments = categories.filter((category) => !category.parent_category_id)

  if (!collections || !region) {
    return null
  }

  const [origin, regions] = await Promise.all([getSiteOrigin(), listRegions()])
  const homeUrl = `${origin}/${countryCode}`
  const returnPolicies = buildRegionsReturnPolicies(regions)
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: STORE_NAME,
      url: origin,
      ...(returnPolicies.length
        ? { hasMerchantReturnPolicy: returnPolicies }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: STORE_NAME,
      url: homeUrl,
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${homeUrl}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }}
      />
      <Hero hasCategories={departments.length > 0} />
      {departments.length > 0 && (
        <nav id="departments" aria-label="Shop by category" className="scroll-mt-20 border-b border-rule bg-white">
          <div className="content-container flex flex-col gap-x-8 gap-y-2 py-3 md:flex-row md:items-center">
            <p className="eyebrow shrink-0">Shop by category</p>
            <ul className="flex min-w-0 items-center gap-2 overflow-x-auto pb-1 md:flex-wrap md:pb-0">
              {departments.map(({ id, handle, name }) => (
                <li key={id} className="shrink-0">
                  <LocalizedClientLink href={`/categories/${handle}`} className="inline-flex min-h-11 items-center rounded-full border border-rule px-4 text-sm text-ink hover:border-brass hover:bg-linen focus-visible:outline-offset-[-3px]">
                    {name}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
      <div>
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>
    </>
  )
}
