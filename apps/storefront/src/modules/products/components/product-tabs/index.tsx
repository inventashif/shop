"use client"

import Back from "@modules/common/icons/back"
import FastDelivery from "@modules/common/icons/fast-delivery"
import Refresh from "@modules/common/icons/refresh"

import Accordion from "./accordion"
import { HttpTypes } from "@medusajs/types"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const tabs = [
    {
      label: "Product Information",
      component: <ProductInfoTab product={product} />,
    },
    {
      label: "Shipping & Returns",
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full">
      <Accordion type="multiple">
        {tabs.map((tab, i) => (
          <Accordion.Item
            key={i}
            title={tab.label}
            headingSize="medium"
            value={tab.label}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  // Only show details that actually exist; empty fields used to render as
  // a table full of dashes, which reads like an unfinished template.
  const rows: { label: string; value: string }[] = [
    { label: "Material", value: product.material || "" },
    { label: "Country of origin", value: product.origin_country || "" },
    { label: "Type", value: product.type?.value || "" },
    {
      label: "Weight",
      value: product.weight ? `${product.weight} g` : "",
    },
    {
      label: "Dimensions",
      value:
        product.length && product.width && product.height
          ? `${product.length}L x ${product.width}W x ${product.height}H`
          : "",
    },
  ].filter((row) => row.value)

  return (
    <div className="text-small-regular py-8">
      {rows.length ? (
        <div className="grid grid-cols-2 gap-x-8">
          <div className="flex flex-col gap-y-4">
            {rows.slice(0, Math.ceil(rows.length / 2)).map((row) => (
              <div key={row.label}>
                <span className="font-semibold">{row.label}</span>
                <p>{row.value}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-y-4">
            {rows.slice(Math.ceil(rows.length / 2)).map((row) => (
              <div key={row.label}>
                <span className="font-semibold">{row.label}</span>
                <p>{row.value}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-ui-fg-subtle">
          More details for this product are on the way — it ships in 2–3
          working days and Cash on Delivery is available.
        </p>
      )}
    </div>
  )
}

const ShippingInfoTab = () => {
  return (
    <div className="text-small-regular py-8">
      <div className="grid grid-cols-1 gap-y-8">
        <div className="flex items-start gap-x-2">
          <FastDelivery />
          <div>
            <span className="font-semibold">Fast delivery</span>
            <p className="max-w-sm">
              Your order arrives in 2–3 working days, anywhere in India.
              Shipping is free.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-x-2">
          <Refresh />
          <div>
            <span className="font-semibold">Cash on Delivery</span>
            <p className="max-w-sm">
              Pay in cash when your order arrives. No advance payment needed.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-x-2">
          <Back />
          <div>
            <span className="font-semibold">Easy returns</span>
            <p className="max-w-sm">
              Something arrived damaged or wrong? Tell us within 7 days and
              we&apos;ll sort it out.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductTabs
