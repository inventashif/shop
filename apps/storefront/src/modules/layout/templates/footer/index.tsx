import { listCategories } from "@lib/data/categories"
import { listCollections } from "@lib/data/collections"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Wordmark from "@modules/layout/components/wordmark"

const serviceLinks = [
  { href: "/shipping", label: "Shipping information" },
  { href: "/returns", label: "Return policy" },
  { href: "/contact", label: "Contact" },
  { href: "/terms", label: "Terms of service" },
  { href: "/privacy", label: "Privacy policy" },
]

export default async function Footer() {
  const [{ collections }, categories] = await Promise.all([
    listCollections({ fields: "id,handle,title" }),
    listCategories({
      fields: "id,name,handle,parent_category_id,category_children.id,category_children.name,category_children.handle",
    }),
  ])
  const departments = categories.filter((category) => !category.parent_category_id)

  return (
    <footer className="bg-ink text-sm text-slate-200">
      <div className="content-container">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 py-9 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:py-14">
          <div className="col-span-2 md:col-span-1">
            <LocalizedClientLink href="/" className="inline-block">
              <Wordmark className="h-auto w-44 brightness-0 invert" />
            </LocalizedClientLink>
            <p className="mt-4 max-w-xs leading-relaxed">
              Everyday finds under ₹500, delivered across India.
            </p>
            <div className="mt-4 flex flex-col items-start gap-1">
              <a className="footer-link" href="mailto:inventashif@gmail.com">inventashif@gmail.com</a>
              <a className="footer-link" href="https://www.instagram.com/inventashif" target="_blank" rel="noreferrer">@inventashif on Instagram ↗</a>
            </div>
          </div>
          {departments.length > 0 && (
            <div>
              <h2 className="eyebrow mb-3 text-champagne">Categories</h2>
              <ul data-testid="footer-categories">
                {departments.slice(0, 6).map((category) => (
                  <li key={category.id}>
                    <LocalizedClientLink className="footer-link" href={`/categories/${category.handle}`} data-testid="category-link">
                      {category.name}
                    </LocalizedClientLink>
                    {category.category_children?.map((child) => (
                      <LocalizedClientLink key={child.id} className="footer-link ml-3 block" href={`/categories/${child.handle}`} data-testid="category-link">
                        {child.name}
                      </LocalizedClientLink>
                    ))}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h2 className="eyebrow mb-3 text-champagne">The shop</h2>
            <ul>
              <li><LocalizedClientLink className="footer-link" href="/store">Shop all</LocalizedClientLink></li>
              {collections.slice(0, 6).map((collection) => (
                <li key={collection.id}>
                  <LocalizedClientLink className="footer-link" href={`/collections/${collection.handle}`}>{collection.title}</LocalizedClientLink>
                </li>
              ))}
              <li><LocalizedClientLink className="footer-link" href="/search">Search</LocalizedClientLink></li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow mb-3 text-champagne">Customer care</h2>
            <ul>
              {serviceLinks.map(({ href, label }) => (
                <li key={href}><LocalizedClientLink className="footer-link" href={href}>{label}</LocalizedClientLink></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-x-5 gap-y-2 border-t border-white/20 py-5 text-xs text-slate-300">
          <p>© {new Date().getFullYear()} Inventashif Store. All rights reserved.</p>
          <p>Cash on Delivery · Free shipping · 7-day returns</p>
        </div>
      </div>
    </footer>
  )
}
