import { DatabaseSync } from 'node:sqlite'

import { databasePath } from './helpers.database.js'

export default function getMaxDynamicsGpInventoryItemUpdateMillis(): number {
  const database = new DatabaseSync(databasePath)

  const result = database
    .prepare(
      `select max(recordUpdate_timeMillis) as maxValue
        from DynamicsGpInventoryItems`
    )
    .get() as { maxValue: number | null } | undefined

  database.close()

  return result?.maxValue ?? 0
}
