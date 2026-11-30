import { DatabaseSync } from 'node:sqlite'

import { databasePath } from '../helpers/database.helpers.js'
import type { ItemValidationRecord } from '../types.js'

export default function getItemValidation(
  itemStoreroom: string,
  itemNumber: string,
  includeDeleted: boolean,
  connectedDatabase?: DatabaseSync
): ItemValidationRecord | undefined {
  const database =
    connectedDatabase ??
    new DatabaseSync(databasePath, {
      readOnly: true
    })

  const result = database
    .prepare(
      `select itemStoreroom, itemNumberPrefix, itemNumber,
        itemDescription, availableQuantity, unitPrice
        from ItemValidationRecords
        where itemStoreroom = ?
          and itemNumber = ?
          ${includeDeleted ? '' : ' and recordDelete_timeMillis is not null'}`
    )
    .get(itemStoreroom, itemNumber) as ItemValidationRecord | undefined

  if (connectedDatabase === undefined) {
    database.close()
  }

  return result
}
