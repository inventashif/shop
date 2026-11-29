import { Modules } from "@medusajs/framework/utils"
import type { ExecArgs } from "@medusajs/framework/types"

/**
 * Rebuild the search indexes from scratch (migrate + seed). The
 * "product" index lost its active version when the stale Nov 16
 * schema version was removed, and the module does not auto-seed on
 * boot — this is the explicit trigger.
 *
 *   pnpm exec medusa exec ./src/scripts/reindex-search.ts
 */
export default async function reindexSearch({ container }: ExecArgs) {
  const search = container.resolve(Modules.SEARCH)
  console.log("REINDEX_START")
  const result = await search.reindex()
  console.log("REINDEX_RESULT:", JSON.stringify(result ?? null))
  const indexes = await search.listIndexes()
  console.log(
    "INDEXES_AFTER:",
    JSON.stringify(
      (indexes as { name: string; status: string }[]).map((i) => ({
        name: i.name,
        status: i.status,
      })),
    ),
  )
  console.log("REINDEX_DONE")
}
