import { DatabaseSync } from 'node:sqlite'

import { databasePath } from './helpers.database.js'

type VinToCheck = {
  vinSerial: string
  year: number
}

export default function getFasterAssetVinsToCheck(): VinToCheck[] {
  const database = new DatabaseSync(databasePath, {
    readOnly: true
  })

  const result = database
    .prepare(
      `select vinSerial, year from FasterAssets
        where vinSerialIsValid = 1
        and vinSerial not in (select vin from NhtsaVehicles)`
    )
    .all() as unknown as VinToCheck[]

  database.close()

  return result
}
