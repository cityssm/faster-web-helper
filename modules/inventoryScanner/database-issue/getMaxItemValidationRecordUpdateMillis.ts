import { DatabaseSync as sqlite } from 'node:sqlite'

import { databasePath } from '../helpers/database.helpers.js'

export default function getMaxItemValidationRecordUpdateMillis(
  itemNumberPrefix = ''
): number {
  const database = new sqlite(databasePath, {
    readOnly: true
  })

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
