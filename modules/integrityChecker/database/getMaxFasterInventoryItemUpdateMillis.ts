import { DatabaseSync } from 'node:sqlite'

import { databasePath } from './helpers.database.js'

export default function getMaxFasterInventoryItemUpdateMillis(): number {
  const database = new DatabaseSync(databasePath)

  const result = database
    .prepare(
      `select max(recordUpdate_timeMillis) as maxValue
        from FasterInventoryItems`
    )
    .get() as { maxValue: number | null } | undefined

  database.close()

  return result?.maxValue ?? 0
}
