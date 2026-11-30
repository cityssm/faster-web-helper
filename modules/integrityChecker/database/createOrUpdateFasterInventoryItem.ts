import type { DatabaseSync as sqlite } from 'node:sqlite'

import type { IntegrityFasterInventoryItem } from '../types.js'

export function createOrUpdateFasterInventoryItem(
  fasterInventoryItem: IntegrityFasterInventoryItem,
  connectedDatabase: sqlite
): boolean {
  const sql = `insert or replace into FasterInventoryItems (
      itemNumber, storeroom,
      itemName,
      binLocation,
      averageTrueCost,
      quantityInStock,
      recordUpdate_timeMillis
    ) 
    values (?, ?, ?, ?, ?, ?, ?)`

  const statement = connectedDatabase.prepare(sql)

  const success = statement.run(
    fasterInventoryItem.itemNumber,
    fasterInventoryItem.storeroom,
    fasterInventoryItem.itemName,
    fasterInventoryItem.binLocation,
    fasterInventoryItem.averageTrueCost,
    fasterInventoryItem.quantityInStock,
    fasterInventoryItem.recordUpdate_timeMillis
  )

  return success.changes > 0
}
