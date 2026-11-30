import { DatabaseSync as sqlite } from 'node:sqlite'

import { databasePath } from './helpers.database.js'

export default function getFasterAssetNumbers(): string[] {
  const database = new sqlite(databasePath, {
    readOnly: true
  })

  const rows = database
    .prepare('select assetNumber from FasterAssets')
    .all() as Array<{ assetNumber: string }>

  database.close()

  return rows.map((row) => row.assetNumber)
}
