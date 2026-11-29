import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Contact",
  description: `How to contact ${STORE_NAME}.`,
}

export default function ContactPage() {
  return (
    <PolicyPage title="Contact">
      <p>
        Questions about an order, shipping or returns? Contact {STORE_NAME}{" "}
        customer service and include your order number.
      </p>
      <p>
        Email:{" "}
        <a
          href="mailto:inventashif@gmail.com"
          className="text-ui-fg-interactive hover:text-ui-fg-interactive-hover"
        >
          inventashif@gmail.com
        </a>
      </p>
      <p>
        Instagram:{" "}
        <a
          href="https://www.instagram.com/inventashif"
          target="_blank"
          rel="noreferrer"
          className="text-ui-fg-interactive hover:text-ui-fg-interactive-hover"
        >
          @inventashif
        </a>
      </p>
      <p className="text-ui-fg-subtle">
        We usually reply within one working day.
      </p>
    </PolicyPage>
  )
}
