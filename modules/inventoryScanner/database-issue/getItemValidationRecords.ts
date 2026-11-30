import { DatabaseSync as sqlite } from 'node:sqlite'

import { databasePath } from '../helpers/database.helpers.js'
import type { ItemValidationRecord } from '../types.js'

export default function getItemValidationRecords(
  itemNumberPrefix?: string
): ItemValidationRecord[] {
  const database = new sqlite(databasePath, {
    readOnly: true
  })

  let sql = `select itemStoreroom, itemNumberPrefix, itemNumber,
    itemDescription, availableQuantity, unitPrice
    from ItemValidationRecords
    where recordDelete_timeMillis is null`

  const sqlParameters: string[] = []

  if (itemNumberPrefix !== undefined) {
    sql += ' and itemNumberPrefix = ?'
    sqlParameters.push(itemNumberPrefix)
  }

  sql += ' order by itemStoreroom, itemNumber'

  const result = database
    .prepare(sql)
    .all(sqlParameters) as ItemValidationRecord[]

  database.close()

  return result
}

export function getItemValidationRecordsByItemNumber(
  itemNumber: string,
  itemNumberPrefix: string,
  connectedDatabase?: sqlite
): ItemValidationRecord[] {
  const database =
    connectedDatabase ??
    new sqlite(databasePath, {
      readOnly: true
    })

  const result = database
    .prepare(
      `select itemStoreroom, itemNumberPrefix, itemNumber,
        itemDescription, availableQuantity, unitPrice
        from ItemValidationRecords
        where recordDelete_timeMillis is null
        and itemNumber = ?
        and itemNumberPrefix = ?
        order by itemStoreroom`
    )
    .all(itemNumber, itemNumberPrefix) as ItemValidationRecord[]

  if (connectedDatabase === undefined) {
    database.close()
  }

  return result
}
