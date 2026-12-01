/* eslint-disable @typescript-eslint/no-restricted-types */

import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js'

export default function getMaxItemValidationRecordUpdateMillis(
  itemNumberPrefix = ''
): number {
  const database = getInventoryScannerDatabaseConnection()

  const result = database
    .prepare(
      `select max(recordUpdate_timeMillis) as maxValue
        from ItemValidationRecords
        where recordDelete_timeMillis is null
          and itemNumberPrefix = ?`
    )
    .get(itemNumberPrefix) as { maxValue: number | null } | undefined

  database.close()

  return result?.maxValue ?? 0
}
