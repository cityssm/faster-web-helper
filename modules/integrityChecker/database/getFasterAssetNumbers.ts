import { getIntegrityCheckerDatabaseConnection } from './helpers.database.js'

export default function getFasterAssetNumbers(): string[] {
  const database = getIntegrityCheckerDatabaseConnection(true)

  const rows = database
    .prepare('select assetNumber from FasterAssets')
    .all() as Array<{ assetNumber: string }>

  database.close()

  return rows.map((row) => row.assetNumber)
}
