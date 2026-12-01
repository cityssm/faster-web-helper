/* eslint-disable unicorn/no-null */

import { DatabaseSync } from 'node:sqlite'

import { dateToInteger, dateToTimeInteger } from '@cityssm/utils-datetime'

import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js'
import type { WorkOrderType } from '../types.js'

type CreateSyncErrorLogRecord = {
  workOrderType: WorkOrderType

  logId: string

  logDate: Date
  logMessage: string

  scannerSyncedRecordId?: string
  scannerRecordId?: number

  recordCreate_userName: string
}

export default function createSyncErrorLogRecord(
  syncLogError: CreateSyncErrorLogRecord,
  connectedDatabase?: DatabaseSync
): void {
  const database = connectedDatabase ?? getInventoryScannerDatabaseConnection()

  database
    .prepare(
      `insert into InventoryScannerSyncErrorLog (
          workOrderType, logId, logDate, logTime, logMessage,
          scannerSyncedRecordId, scannerRecordId,
          recordCreate_userName, recordCreate_timeMillis
        )
        values (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      syncLogError.workOrderType,
      syncLogError.logId,
      dateToInteger(syncLogError.logDate),
      dateToTimeInteger(syncLogError.logDate) ?? 0,
      syncLogError.logMessage,
      syncLogError.scannerSyncedRecordId ?? null,
      syncLogError.scannerRecordId ?? null,
      syncLogError.recordCreate_userName,
      Date.now()
    )

  if (connectedDatabase === undefined) {
    database.close()
  }
}
