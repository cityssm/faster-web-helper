import { DatabaseSync as sqlite } from 'node:sqlite'

import { databasePath } from './helpers.database.js'

export default function getMaxWorktechEquipmentUpdateMillis(): number {
  const database = new sqlite(databasePath)

  const result = database
    .prepare(
      `select max(recordUpdate_timeMillis) as maxValue
        from WorktechEquipment`
    )
    .get() as { maxValue: number | null } | undefined

  database.close()

  return result?.maxValue ?? 0
}
