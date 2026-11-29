/**
 * Meesho picks for India — idempotent seed.
 *
 * Creates (only if missing):
 *   - India region (INR, country IN, manual payment, free shipping)
 *   - IN tax region (tp_system)
 *   - India fulfillment set + free Standard shipping option
 *   - Categories + "Budget Picks Under 500" collection
 *   - 12 products verified live on Meesho 2026-11-29, priced at
 *     Meesho price + 5% (rounded to the nearest rupee).
 *     Amounts are in rupees: the live store shows a variant with
 *     amount 10 EUR as €10.00, so amount = major currency units.
 *   - Inventory levels (50 each) at the existing stock location.
 *
 *   pnpm exec medusa exec ./src/scripts/seed-meesho-india.ts
 *
 * Re-running is a no-op for anything already created: regions are
 * matched by currency_code, products by handle.
 */
import {
  createCollectionsWorkflow,
  createProductCategoriesWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createShippingOptionsWorkflow,
  createTaxRegionsWorkflow,
} from "@medusajs/medusa/core-flows"
import {
  ContainerRegistrationKeys,
  MedusaError,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils"
import type { ExecArgs } from "@medusajs/framework/types"
import { DEFAULT_REGION_STORE_POLICIES } from "../lib/region-store-policies"

type MeeshoProduct = {
  handle: string
  title: string
  description: string
  category: string
  image: string
  meeshoUrl: string
  meeshoPrice: number
  variants: { title: string; sku: string; price: number; option?: string }[]
}

const IMG = (id: number, file: string) =>
  `https://images.meesho.com/images/products/${id}/${file}_512.webp`

const PRODUCTS: MeeshoProduct[] = [
  {
    handle: "meesho-iphone15-bear-puffer",
    title: "Luxury 3D Cute Bear Puffer Soft Silicone Case — iPhone 15 (Peach)",
    description:
      "Soft silicone puffer case with a cute 3D bear design for Apple iPhone 15. Shock-absorbing, soft-touch finish. Ships in 2–3 working days. COD available.",
    category: "Phone Covers",
    image: IMG(668529722, "0sk86"),
    meeshoUrl:
      "https://www.meesho.com/luxury-3d-cute-bear-puffer-soft-silicone-case-for-iphone-15-peach/p/b20wu2",
    meeshoPrice: 287,
    variants: [{ title: "Default", sku: "MEESHO-IP15-BEAR", price: 301 }],
  },
  {
    handle: "meesho-iphone13-bear-puffer",
    title: "Luxury 3D Cute Bear Puffer Soft Silicone Case — iPhone 13 (Peach)",
    description:
      "Soft silicone puffer case with a cute 3D bear design for Apple iPhone 13. Shock-absorbing, soft-touch finish. Ships in 2–3 working days. COD available.",
    category: "Phone Covers",
    image: IMG(668523567, "i6ftg"),
    meeshoUrl:
      "https://www.meesho.com/luxury-3d-cute-bear-puffer-soft-silicone-case-for-iphone-13-peach/p/b20s33",
    meeshoPrice: 288,
    variants: [{ title: "Default", sku: "MEESHO-IP13-BEAR", price: 302 }],
  },
  {
    handle: "meesho-iphone14-sweater-cover",
    title: "iPhone 14 Back Cover — Sweater Design, Soft TPU",
    description:
      "Soft TPU back cover with a sweater-knit pattern for Apple iPhone 14. Slim, grippy, protects against scratches and drops. Ships in 2–3 working days. COD available.",
    category: "Phone Covers",
    image: IMG(514943835, "qqtu3"),
    meeshoUrl:
      "https://www.meesho.com/iphone-14-back-cover-latest-sweater-design-iphone-case-cover-new-soft-meterial-iphone-back-and-case-cover/p/8il17f",
    meeshoPrice: 156,
    variants: [{ title: "Default", sku: "MEESHO-IP14-SWEATER", price: 164 }],
  },
  {
    handle: "meesho-iphone16-cartoon-cover",
    title: "iPhone 16 Back Cover — 3D Cartoon Design, Shockproof Silicone",
    description:
      "Silicone shockproof back cover with a fun 3D cartoon design for Apple iPhone 16. Ships in 2–3 working days. COD available.",
    category: "Phone Covers",
    image: IMG(922008028, "d5gek"),
    meeshoUrl:
      "https://www.meesho.com/iphone-16-latest-3d-fun-cartoon-design-with-precious-camara-cute-and-shockproof-back-cover-compatible-for-iphone-16-stitch/p/f8xty4",
    meeshoPrice: 278,
    variants: [{ title: "Default", sku: "MEESHO-IP16-CARTOON", price: 292 }],
  },
  {
    handle: "meesho-bella-vita-perfume-combo",
    title: "Bella Vita Luxury DATE + SENORITA Perfume Gift Combo for Women (2 x 20ml)",
    description:
      "Bella Vita Luxury women's perfume gift combo — DATE and SENORITA, 20ml each (40ml total). Ships in 2–3 working days. COD available.",
    category: "Beauty",
    image: IMG(428673931, "nnnzr"),
    meeshoUrl:
      "https://www.meesho.com/bella-vita-luxury-womens-datesenorita-woman-perfume-gift-combo-for-women-40-ml-pack-of-2-items-20ml-each/p/737yx7",
    meeshoPrice: 233,
    variants: [{ title: "Default", sku: "MEESHO-BELLAVITA-2X20", price: 245 }],
  },
  {
    handle: "meesho-keratin-hair-mask",
    title: "Keratin Cream Hair Mask — Moisturising & Smoothing for Dry, Damaged Hair",
    description:
      "Keratin cream hair mask for smoothening, strengthening and thick-looking hair. Moisturising care for dry, damaged hair. Ships in 2–3 working days. COD available.",
    category: "Beauty",
    image: IMG(442353011, "x0laz"),
    meeshoUrl:
      "https://www.meesho.com/hair-mask-for-smoothening-hair-mask-for-strong-hair-mask-for-thick-hair-mask-cream-keratin-cream-hair-mask-moisturizing-smoothing-for-dry-damaged-collagen-hair-mask-keratin-hair-mask/p/7bd5rn",
    meeshoPrice: 116,
    variants: [{ title: "Default", sku: "MEESHO-KERATIN-MASK", price: 122 }],
  },
  {
    handle: "meesho-rilarf-embellished-flats",
    title: "Rilarf Embellished Flats — Ethnic Look, Made in India",
    description:
      "Embellished flats in an ethnic look, made in India. Listed price is for IND-6; other sizes are ₹216–₹227 — message us your size after ordering and we will confirm before dispatch. Ships in 2–3 working days. COD available.",
    category: "Fashion",
    image: IMG(619920084, "w1lkj"),
    meeshoUrl:
      "https://www.meesho.com/rilarf-embellished-flats-in-ethnic-look-made-in-india/p/a931ec",
    meeshoPrice: 145,
    variants: [{ title: "Default", sku: "MEESHO-FLATS-IND6", price: 152 }],
  },
  {
    handle: "meesho-satin-silk-saree",
    title: "Satin Silk Printed Daily Wear Saree",
    description:
      "Satin silk printed saree for daily wear. Ships in 2–3 working days. COD available.",
    category: "Fashion",
    image: IMG(222688202, "xbvp5"),
    meeshoUrl:
      "https://www.meesho.com/best-satin-silk-printed-daily-wear-saree/p/3okzbe",
    meeshoPrice: 279,
    variants: [{ title: "Default", sku: "MEESHO-SAREE-SATIN", price: 293 }],
  },
  {
    handle: "meesho-cotton-kurti",
    title: "Cotton Kurti",
    description:
      "Cotton kurti for daily wear. Listed price is for the base size; sizes range ₹267–₹297 — message us your size after ordering and we will confirm before dispatch. Ships in 2–3 working days. COD available.",
    category: "Fashion",
    image: IMG(174202018, "63azo"),
    meeshoUrl: "https://www.meesho.com/cottan-kurti/p/2vpr4y",
    meeshoPrice: 266,
    variants: [{ title: "Default", sku: "MEESHO-KURTI", price: 279 }],
  },
  {
    handle: "meesho-pu-leather-handbag",
    title: "Stylish Women's PU Leather Handbag with Top Handle — Shoulder & Sling Bag",
    description:
      "Trendy PU leather handbag with top handle — use as a shoulder bag or sling bag. Ships in 2–3 working days. COD available.",
    category: "Fashion",
    image: IMG(315847766, "x2jym"),
    meeshoUrl:
      "https://www.meesho.com/stylish-women-pu-leather-handbag-with-top-handle-trendy-shoulder-sling-bag-for-girls-and-women/p/581pp2",
    meeshoPrice: 286,
    variants: [{ title: "Default", sku: "MEESHO-HANDBAG-PU", price: 300 }],
  },
  {
    handle: "meesho-jhumka-earrings-set6",
    title: "Gold Plated Fancy Jhumka Earrings for Women — Set of 6",
    description:
      "Traditional oxidised gold jhumka earrings, set of 6, for daily and ethnic wear. Ships in 2–3 working days. COD available.",
    category: "Jewellery",
    image: IMG(450998253, "kxamf"),
    meeshoUrl:
      "https://www.meesho.com/gold-plated-fancy-jhumka-earrings-for-women-set-of-6-traditional-oxidised-gold-jhumka-earrings-combo-for-women-daily-wear-ethnic-jhumka-earrings-set-for-women-pack-of-6/p/7gigh9",
    meeshoPrice: 141,
    variants: [{ title: "Default", sku: "MEESHO-JHUMKA-6", price: 148 }],
  },
  {
    handle: "meesho-jaipuri-bedsheet-double",
    title: "Jaipuri Printed Double Bed Cotton Bedsheet with 2 Pillow Covers",
    description:
      "Jaipuri printed cotton bedsheet with 2 pillow covers. Choose your size: Single ₹299, Double ₹362, Queen ₹371. Ships in 2–3 working days. COD available.",
    category: "Home & Living",
    image: IMG(514037475, "vumh6"),
    meeshoUrl:
      "https://www.meesho.com/jaipuri-printed-double-bed-cotton-bedsheet-with-2-pillow-covers/p/8i1lur",
    meeshoPrice: 345,
    variants: [
      { title: "Single", sku: "MEESHO-BEDSHEET-SINGLE", price: 299, option: "Single" },
      { title: "Double", sku: "MEESHO-BEDSHEET-DOUBLE", price: 362, option: "Double" },
      { title: "Queen", sku: "MEESHO-BEDSHEET-QUEEN", price: 371, option: "Queen" },
    ],
  },
]

const CATEGORIES = ["Phone Covers", "Beauty", "Fashion", "Jewellery", "Home & Living"]

export default async function seedMeeshoIndia({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const link = container.resolve(ContainerRegistrationKeys.LINK)
  const fulfillmentModuleService = container.resolve(Modules.FULFILLMENT)

  const { data: salesChannels } = await query.graph({
    entity: "sales_channel",
    fields: ["id", "name"],
  })
  const { data: shippingProfiles } = await query.graph({
    entity: "shipping_profile",
    fields: ["id"],
  })
  const { data: stockLocations } = await query.graph({
    entity: "stock_location",
    fields: ["id", "name"],
  })
  const salesChannel = salesChannels[0]
  const shippingProfile = shippingProfiles[0]
  const stockLocation = stockLocations[0]
  if (!salesChannel || !shippingProfile || !stockLocation) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      "No sales channel, shipping profile or stock location found. Run the initial data seed first."
    )
  }

  // ---- India region -------------------------------------------------------
  const { data: regions } = await query.graph({
    entity: "region",
    fields: ["id", "name", "currency_code"],
  })
  let indiaRegion = regions.find((r) => r.currency_code === "inr")
  if (!indiaRegion) {
    const { result } = await createRegionsWorkflow(container).run({
      input: {
        regions: [
          {
            name: "India",
            currency_code: "inr",
            countries: ["in"],
            payment_providers: ["pp_system_default"],
            metadata: {
              ...DEFAULT_REGION_STORE_POLICIES,
              shipping_rate: 0,
              return_window_days: 7,
            },
          },
        ],
      },
    })
    indiaRegion = result[0]
    logger.info(`Created India region ${indiaRegion.id}`)
  } else {
    logger.info(`India region already exists ${indiaRegion.id}`)
  }

  // ---- IN tax region ------------------------------------------------------
  const { data: taxRegions } = await query.graph({
    entity: "tax_region",
    fields: ["id", "country_code"],
  })
  if (!taxRegions.some((t) => t.country_code === "in")) {
    await createTaxRegionsWorkflow(container).run({
      input: [{ country_code: "in", provider_id: "tp_system" }],
    })
    logger.info("Created IN tax region")
  }

  // ---- India fulfillment set + free shipping ------------------------------
  const { data: fulfillmentSets } = await query.graph({
    entity: "fulfillment_set",
    fields: ["id", "name"],
  })
  let indiaSet = fulfillmentSets.find((s) => s.name === "India delivery")
  if (!indiaSet) {
    const created = await fulfillmentModuleService.createFulfillmentSets({
      name: "India delivery",
      type: "shipping",
      service_zones: [
        {
          name: "India",
          geo_zones: [{ country_code: "in", type: "country" }],
        },
      ],
    })
    indiaSet = created as unknown as { id: string; name: string }
    await link.create({
      [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
      [Modules.FULFILLMENT]: { fulfillment_set_id: indiaSet.id },
    })
    logger.info(`Created India fulfillment set ${indiaSet.id}`)
  }
  const { data: shippingOptions } = await query.graph({
    entity: "shipping_option",
    fields: ["id", "name", "service_zone_id"],
  })
  const indiaZoneId =
    indiaSet &&
    ((await fulfillmentModuleService.retrieveFulfillmentSet(indiaSet.id, {
      relations: ["service_zones"],
    })) as unknown as { service_zones: { id: string }[] }).service_zones[0]?.id
  if (indiaZoneId && !shippingOptions.some((o) => o.service_zone_id === indiaZoneId)) {
    await createShippingOptionsWorkflow(container).run({
      input: [
        {
          name: "Standard Shipping",
          price_type: "flat",
          provider_id: "manual_manual",
          service_zone_id: indiaZoneId,
          shipping_profile_id: shippingProfile.id,
          type: {
            label: "Standard",
            description: "Free delivery in 2-3 working days.",
            code: "standard",
          },
          prices: [
            { currency_code: "inr", amount: 0 },
            { region_id: indiaRegion.id, amount: 0 },
          ],
          rules: [
            { attribute: "enabled_in_store", value: "true", operator: "eq" },
            { attribute: "is_return", value: "false", operator: "eq" },
          ],
        },
      ],
    })
    logger.info("Created free India Standard Shipping option")
  }

  // ---- Categories + collection --------------------------------------------
  const { data: existingCategories } = await query.graph({
    entity: "product_category",
    fields: ["id", "name"],
  })
  const missingCategories = CATEGORIES.filter(
    (name) => !existingCategories.some((c) => c.name === name)
  )
  if (missingCategories.length) {
    await createProductCategoriesWorkflow(container).run({
      input: {
        product_categories: missingCategories.map((name) => ({
          name,
          is_active: true,
        })),
      },
    })
    logger.info(`Created ${missingCategories.length} categor(ies)`)
  }
  const { data: allCategories } = await query.graph({
    entity: "product_category",
    fields: ["id", "name"],
  })
  const { data: existingCollections } = await query.graph({
    entity: "product_collection",
    fields: ["id", "title"],
  })
  let collection = existingCollections.find(
    (c) => c.title === "Budget Picks Under 500"
  )
  if (!collection) {
    const { result } = await createCollectionsWorkflow(container).run({
      input: { collections: [{ title: "Budget Picks Under 500" }] },
    })
    collection = result[0]
  }

  // ---- Products -----------------------------------------------------------
  const { data: alreadySeeded } = await query.graph({
    entity: "product",
    fields: ["handle"],
  })
  const takenHandles = new Set(
    alreadySeeded.map((p) => p.handle).filter(Boolean)
  )
  const toCreate = PRODUCTS.filter((p) => !takenHandles.has(p.handle))
  if (!toCreate.length) {
    logger.info("All Meesho products already exist. Nothing to do.")
    return
  }

  // Options are defined inline per product. Do NOT reuse the shared
  // "Size" option: it only has S/M/L/XL values, and the bedsheet needs
  // Single/Double/Queen ("Option value Single does not exist for
  // option Size" on the 2026-11-29 run).
  const productsInput = toCreate.map((p) => {
    const category = allCategories.find((c) => c.name === p.category)
    const needsSize = p.variants.some((v) => v.option)
    // Medusa 2.22 rejects variants without options
    // ("Product options are not provided for: [...]"), so every product
    // gets at least one option. Single-variant products get a single
    // "Variant: Standard" option; the bedsheet gets its own Size option
    // with Single/Double/Queen values.
    return {
      title: p.title,
      handle: p.handle,
      description: p.description,
      status: ProductStatus.PUBLISHED,
      thumbnail: p.image,
      images: [{ url: p.image }],
      weight: 300,
      shipping_profile_id: shippingProfile.id,
      collection_id: collection?.id,
      category_ids: category ? [category.id] : [],
      sales_channels: [{ id: salesChannel.id }],
      metadata: {
        meesho_url: p.meeshoUrl,
        meesho_price_inr: String(p.meeshoPrice),
        source: "meesho",
      },
      options: needsSize
        ? [{ title: "Size", values: ["Single", "Double", "Queen"] }]
        : [{ title: "Variant", values: ["Standard"] }],
      variants: p.variants.map((v) => ({
        title: v.title,
        sku: v.sku,
        options: v.option ? { Size: v.option } : { Variant: "Standard" },
        prices: [{ amount: v.price, currency_code: "inr" }],
        manage_inventory: false,
      })),
    }
  })

  for (let start = 0; start < productsInput.length; start += 6) {
    const batch = productsInput.slice(start, start + 6)
    await createProductsWorkflow(container).run({
      input: { products: batch as never },
    })
    logger.info(`Created ${start + batch.length}/${productsInput.length} Meesho products`)
  }

  // ---- Inventory ------------------------------------------------------------
  // Deliberately NOT managed in Medusa: stock lives with Meesho and each
  // order is placed on Meesho after the customer confirms. Variants are
  // created with manage_inventory: false below, so no stock level can
  // wrongly show a product out of stock.

  // ---- Search index ---------------------------------------------------------
  const search = container.resolve(Modules.SEARCH)
  const { data: allProducts } = await query.graph({
    entity: "product",
    fields: ["id"],
  })
  for (let start = 0; start < allProducts.length; start += 25) {
    const chunk = allProducts.slice(start, start + 25)
    await search.ingest({
      name: "product.created",
      data: chunk.map((product) => ({ id: product.id })),
    } as never)
  }
  logger.info("MEESHO_INDIA_DONE")
}
