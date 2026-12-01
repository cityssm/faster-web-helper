import { getIntegrityCheckerDatabaseConnection } from './helpers.database.js'

export default function getMaxDynamicsGpInventoryItemUpdateMillis(): number {
  const database = getIntegrityCheckerDatabaseConnection(true)

  const result = database
    .prepare(
      `select max(recordUpdate_timeMillis) as maxValue
        from DynamicsGpInventoryItems`
    )
    .get() as { maxValue: number | null } | undefined

  database.close()

  return result?.maxValue ?? 0
}
