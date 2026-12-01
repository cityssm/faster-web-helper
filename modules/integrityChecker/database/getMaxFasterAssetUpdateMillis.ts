import { getIntegrityCheckerDatabaseConnection } from './helpers.database.js'

export default function getMaxFasterAssetUpdateMillis(): number {
  const database = getIntegrityCheckerDatabaseConnection(true)

  const result = database
    .prepare(
      `select max(recordUpdate_timeMillis) as maxValue
        from FasterAssets`
    )
    .get() as { maxValue: number | null } | undefined

  database.close()

  return result?.maxValue ?? 0
}
