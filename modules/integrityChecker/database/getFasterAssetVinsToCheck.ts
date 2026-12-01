import { getIntegrityCheckerDatabaseConnection } from './helpers.database.js'

type VinToCheck = {
  vinSerial: string
  year: number
}

export default function getFasterAssetVinsToCheck(): VinToCheck[] {
  const database = getIntegrityCheckerDatabaseConnection(true)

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
