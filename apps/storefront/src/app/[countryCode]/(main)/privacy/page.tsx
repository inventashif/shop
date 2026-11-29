import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${STORE_NAME} collects and uses personal data.`,
}

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy policy">
      <p>
        {STORE_NAME} collects the information you provide at checkout, such as
        your name, email address, phone number and shipping address, to
        process and deliver your order. Your delivery address is shared with
        our shipping partner only so your order can reach you.
      </p>
      <p>
        We do not collect or store any payment details — orders are paid in
        cash on delivery. We never sell your personal information. Cookies are
        used to keep your cart and sign-in session.
      </p>
    </PolicyPage>
  )
}
