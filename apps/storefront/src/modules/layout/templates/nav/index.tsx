import { Suspense } from "react"

import { listCategories } from "@lib/data/categories"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import CartLink from "@modules/layout/components/cart-link"
import Search from "@modules/layout/components/search"
import SideMenu from "@modules/layout/components/side-menu"
import Wordmark from "@modules/layout/components/wordmark"

export default async function Nav() {
  const [regions, locales, currentLocale, categories] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
    listCategories({ fields: "id,name,handle,parent_category_id" }).then(
      (cats) =>
        (cats || [])
          .filter((c) => !c.parent_category_id)
          .map((c) => ({ name: c.name, handle: c.handle }))
    ),
  ])

  return (
    <>
      <div className="bg-ink px-2 py-1.5 text-center text-[0.6875rem] font-medium tracking-wide text-white">
        <LocalizedClientLink href="/shipping" className="hover:underline">
          Free shipping across India
        </LocalizedClientLink>
        <span aria-hidden="true" className="mx-3 text-champagne">◆</span>
        Cash on Delivery
      </div>
      <header className="sticky inset-x-0 top-0 z-50 h-14 border-b border-rule bg-white small:h-[4.5rem]">
        <nav aria-label="Main navigation" className="content-container grid h-full grid-cols-[1fr_auto_1fr] items-center text-sm small:grid-cols-[auto_1fr_auto] small:gap-10">
          <LocalizedClientLink
            href="/"
            className="col-start-2 row-start-1 flex min-h-11 items-center small:col-start-1"
            data-testid="nav-store-link"
          >
            <Wordmark className="h-auto w-[6.75rem] xsmall:w-36 small:w-44" />
          </LocalizedClientLink>
          <div className="col-start-1 row-start-1 flex h-full items-center gap-x-6 small:col-start-2">
            <SideMenu
              regions={regions}
              locales={locales}
              currentLocale={currentLocale}
              categories={categories}
            />
            <div className="hidden items-center gap-x-6 small:flex">
              <LocalizedClientLink href="/store" className="nav-action">Shop all</LocalizedClientLink>
              {categories.slice(0, 2).map(({ handle, name }) => (
                <LocalizedClientLink key={handle} href={`/categories/${handle}`} className="nav-action">
                  {name}
                </LocalizedClientLink>
              ))}
            </div>
          </div>

          <div className="col-start-3 row-start-1 flex h-full items-center justify-end small:gap-x-5">
            <Search />
            <div className="hidden h-full items-center small:flex">
              <LocalizedClientLink
                className="nav-action"
                href="/account"
                data-testid="nav-account-link"
              >
                Account
              </LocalizedClientLink>
            </div>
            <Suspense fallback={<CartLink count={0} />}>
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </>
  )
}
