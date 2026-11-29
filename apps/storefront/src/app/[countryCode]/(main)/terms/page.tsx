import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Terms of service",
  description: `Terms that apply to purchases from ${STORE_NAME}.`,
}

export default function TermsPage() {
  return (
    <PolicyPage title="Terms of service">
      <p>
        By placing an order with {STORE_NAME} you agree to these terms. Prices,
        product availability and shipping options are shown on the product
        pages and at checkout, and may change without notice.
      </p>
      <p>
        All prices are in Indian Rupees (INR). Payment is Cash on Delivery —
        you pay in cash when your order arrives. Your order is confirmed on
        the confirmation page after you place it; please keep your order
        number for any questions.
      </p>
      <p>
        Orders ship free and arrive in 2–3 working days. Returns and refunds
        are handled according to our return policy (7-day window).
      </p>
    </PolicyPage>
  )
}
