import { DatabaseSync } from 'node:sqlite'

import {
  dateIntegerToString,
  timeIntegerToString
} from '@cityssm/utils-datetime'

import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js'
import type {
  InventoryScannerSyncErrorLogRecord,
  WorkOrderType
} from '../types.js'

export default function getLatestSyncErrorLog(
  workOrderType: WorkOrderType,
  connectedDatabase?: DatabaseSync
): InventoryScannerSyncErrorLogRecord | undefined {
  const database = connectedDatabase ?? getInventoryScannerDatabaseConnection()

  database.function('userFunction_dateIntegerToString', dateIntegerToString)
  database.function('userFunction_timeIntegerToString', timeIntegerToString)

  const row = database
    .prepare(
      `select recordId, workOrderType,
        logId,
        logDate, userFunction_dateIntegerToString(logDate) as logDateString,
        logTime, userFunction_timeIntegerToString(logTime) as logTimeString,
        logMessage,
        scannerSyncedRecordId, scannerRecordId
        from InventoryScannerSyncErrorLog
        where workOrderType = ?
        and recordDelete_timeMillis is null
        order by logDate desc, logTime desc
        limit 1`
    )
    .get(workOrderType) as InventoryScannerSyncErrorLogRecord | undefined

  if (connectedDatabase === undefined) {
    database.close()
  }

  return row
}
