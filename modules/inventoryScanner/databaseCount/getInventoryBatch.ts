import { DatabaseSync } from 'node:sqlite'

import {
  dateIntegerToString,
  dateToInteger,
  dateToTimeInteger,
  timeIntegerToString
} from '@cityssm/utils-datetime'

import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js'
import type { InventoryBatch } from '../types.js'

import {
  type GetInventoryBatchItemsFilters,
  getInventoryBatchItems
} from './getInventoryBatchItems.js'

function _getInventoryBatch(
  filters: GetInventoryBatchItemsFilters & {
    batchId?: number | string
    isOpened?: boolean
  },
  includeBatchItems = false,
  connectedDatabase?: DatabaseSync
): InventoryBatch | undefined {
  const sqlParameters: Array<number | string> = []

  let sql = `select batchId,

    openDate,
    userFunction_dateIntegerToString(openDate) as openDateString,
    openTime,
    userFunction_timeIntegerToString(openTime) as openTimeString,

    closeDate,
    userFunction_dateIntegerToString(closeDate) as closeDateString,
    closeTime,
    userFunction_timeIntegerToString(closeTime) as closeTimeString,

    recordSync_userName,
    recordSync_timeMillis,

    recordCreate_userName,
    recordCreate_timeMillis,
    recordUpdate_userName,
    recordUpdate_timeMillis

    from InventoryBatches
    where recordDelete_timeMillis is null`

  if (Object.hasOwn(filters, 'isOpened') && filters.isOpened === true) {
    sql += ' and closeDate is null'
  }

  if (filters.batchId !== undefined) {
    sql += ' and batchId = ?'
    sqlParameters.push(filters.batchId)
  }

  const database = connectedDatabase ?? getInventoryScannerDatabaseConnection()

  database.function('userFunction_dateIntegerToString', dateIntegerToString)
  database.function('userFunction_timeIntegerToString', timeIntegerToString)

  const result = database.prepare(sql).get(...sqlParameters) as
    InventoryBatch | undefined

  if (result !== undefined && includeBatchItems) {
    result.batchItems = getInventoryBatchItems(
      result.batchId,
      {
        itemNumberFilter: filters.itemNumberFilter,
        itemNumberFilterType: filters.itemNumberFilterType,
        itemsToInclude: filters.itemsToInclude
      },
      database
    )
  }

  if (connectedDatabase === undefined) {
    database.close()
  }

  return result
}

export default function getInventoryBatch(
  batchId: number | string,
  batchItemFilters: GetInventoryBatchItemsFilters = {}
): InventoryBatch | undefined {
  return _getInventoryBatch(
    {
      ...batchItemFilters,
      batchId
    },
    true
  )
}

export function getOpenedInventoryBatch(
  includeBatchItems = false,
  createIfNotExists = false,
  user?: FasterWebHelperSessionUser
): InventoryBatch | undefined {
  const database = getInventoryScannerDatabaseConnection()

  let openBatch = _getInventoryBatch(
    { isOpened: true },
    includeBatchItems,
    database
  )

  if (openBatch === undefined && createIfNotExists) {
    const rightNow = new Date()

    const result = database
      .prepare(
        `insert into InventoryBatches (
          openDate, openTime,
          recordCreate_userName, recordCreate_timeMillis,
          recordUpdate_userName, recordUpdate_timeMillis
        ) values (
          ?, ?,
          ?, ?,
          ?, ?
        )`
      )
      .run(
        dateToInteger(rightNow),
        dateToTimeInteger(rightNow) ?? 0,
        user?.userName ?? 'scanner',
        Date.now(),
        user?.userName ?? 'scanner',
        Date.now()
      )

    const newBatchId = result.lastInsertRowid as number

    openBatch = _getInventoryBatch({ batchId: newBatchId }, false)

    if (openBatch === undefined) {
      return undefined
    }

    openBatch.batchItems = []
  }

  database.close()

  return openBatch
}
