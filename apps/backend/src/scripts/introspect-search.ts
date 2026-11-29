import { Modules } from "@medusajs/framework/utils"
import type { ExecArgs } from "@medusajs/framework/types"

/**
 * Introspect the search module service: list its methods so the
 * migrate+seed entry point for the "product" index can be found.
 *
 *   pnpm exec medusa exec ./src/scripts/introspect-search.ts
 */
export default async function introspectSearch({ container }: ExecArgs) {
  const search = container.resolve(Modules.SEARCH)
  const proto = Object.getPrototypeOf(search)
  const methods = Object.getOwnPropertyNames(proto).filter(
    (m) => m !== "constructor",
  )
  console.log("SEARCH_METHODS:", methods.join(","))
  console.log("SEARCH_OWN_KEYS:", Object.keys(search).join(","))

  for (const name of ["listIndexes", "listSearchIndexes", "getIndexes"]) {
    if (typeof (search as Record<string, unknown>)[name] === "function") {
      try {
        const out = await (
          search as Record<string, (...a: unknown[]) => Promise<unknown>>
        )[name]()
        console.log(name.toUpperCase() + ":", JSON.stringify(out))
      } catch (e) {
        console.log(name.toUpperCase() + "_FAILED:", (e as Error).message)
      }
    }
  }
  console.log("INTROSPECT_DONE")
}
