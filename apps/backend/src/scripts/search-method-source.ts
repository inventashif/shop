import { Modules } from "@medusajs/framework/utils"
import type { ExecArgs } from "@medusajs/framework/types"

/**
 * Print the source of the search module's reindex / migration / seed
 * methods so the correct call shape can be used to rebuild the
 * "product" index (which currently has no active version).
 *
 *   pnpm exec medusa exec ./src/scripts/search-method-source.ts
 */
export default async function searchMethodSource({ container }: ExecArgs) {
  const search = container.resolve(Modules.SEARCH)
  const proto = Object.getPrototypeOf(search)
  for (const name of [
    "reindex",
    "createIndexMigrationPlan",
    "executeIndexMigrationPlan",
    "createSeedPlan_",
    "executeSeedPlan_",
    "ingest",
  ]) {
    const fn = proto[name]
    if (typeof fn === "function") {
      const src = Function.prototype.toString.call(fn)
      console.log(`=== ${name} (length ${fn.length}) ===`)
      console.log(src.slice(0, 1200))
    } else {
      console.log(`=== ${name}: NOT A FUNCTION ===`)
    }
  }
  console.log("SOURCE_DONE")
}
