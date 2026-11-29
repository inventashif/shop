import React, { Suspense } from "react"

import VariantImageGallery from "@modules/products/components/image-gallery/variant-image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  return (
    <>
      <div
        className="content-container pb-8"
        data-testid="product-container"
      >
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 py-3 text-xs text-ui-fg-subtle">
          <LocalizedClientLink href="/store" className="py-1.5 hover:underline">Shop all</LocalizedClientLink>
          <span aria-hidden="true">/</span>
          <span>Product details</span>
        </nav>
        <div className="grid items-start gap-6 small:grid-cols-[1.05fr_1fr] small:gap-12 large:gap-20">
          <VariantImageGallery product={product} />
          <div className="flex min-w-0 flex-col gap-5 small:py-4">
            <ProductInfo product={product} />
            <ProductOnboardingCta />
            <ProductActions product={product} region={region} />
            <ProductTabs product={product} />
          </div>
        </div>
      </div>
      <div
        className="content-container pb-12 small:pb-16"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </>
  )
}

export default ProductTemplate
