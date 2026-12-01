import type { DatabaseSync } from 'node:sqlite'

import type { NhtsaVehicle } from '../types.js'

export default function createOrUpdateNhtsaVehicle(
  nhtsaVehicle: NhtsaVehicle,
  connectedDatabase: DatabaseSync
): boolean {
  const sql = /* sql */ `insert or replace into NhtsaVehicles (
      vin, suggestedVin,
      make, model, year,
      errorCode, errorText,
      recordUpdate_timeMillis
    ) 
    values (?, ?, ?, ?, ?, ?, ?, ?)`

  const statement = connectedDatabase.prepare(sql)

  const success = statement.run(
    nhtsaVehicle.vin,
    nhtsaVehicle.suggestedVin ?? '',
    nhtsaVehicle.make ?? '',
    nhtsaVehicle.model ?? '',
    nhtsaVehicle.year ?? null,
    nhtsaVehicle.errorCode,
    nhtsaVehicle.errorText,
    nhtsaVehicle.recordUpdate_timeMillis
  )

  return success.changes > 0
}
