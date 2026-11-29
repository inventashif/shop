import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import ProductCard from "../product-card"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <ProductCard
      handle={product.handle}
      title={product.title}
      thumbnail={product.thumbnail || product.images?.[0]?.url}
      price={cheapestPrice && <PreviewPrice price={cheapestPrice} />}
    />
  )
}
