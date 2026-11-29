import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"

import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
    },
  })

  if (!pricedProducts) {
    return null
  }

  return (
    <section className="content-container py-8 small:py-12">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 small:mb-8">
        <div>
          <p className="eyebrow mb-2">On the shelves</p>
          <h2 className="display-title">{collection.title}</h2>
        </div>
        <InteractiveLink href={`/collections/${collection.handle}`}>
          View collection
        </InteractiveLink>
      </div>
      <ul className="shop-grid">
        {pricedProducts &&
          pricedProducts.map((product) => (
            <li key={product.id}>
              <ProductPreview product={product} region={region} />
            </li>
          ))}
      </ul>
    </section>
  )
}
