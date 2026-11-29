import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div id="product-info">
      <div className="flex flex-col items-start gap-y-3">
        {product.collection && (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="eyebrow hover:underline"
          >
            {product.collection.title}
          </LocalizedClientLink>
        )}
        <h1
          className="font-display text-[clamp(1.8rem,3vw,2.9rem)] leading-[1.1] tracking-tight"
          data-testid="product-title"
        >
          {product.title}
        </h1>

        <p
          className="text-base leading-relaxed text-ui-fg-subtle whitespace-pre-line"
          data-testid="product-description"
        >
          {product.description}
        </p>
      </div>
    </div>
  )
}

export default ProductInfo
