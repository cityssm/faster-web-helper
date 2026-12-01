/* eslint-disable @typescript-eslint/no-restricted-types */

import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js'
import type { WorkOrderType } from '../types.js'

export default function getUnsyncedWorkOrderNumbersAndRepairIds(
  workOrderType: WorkOrderType = 'faster'
): {
  repairIds: number[]
  workOrderNumbers: string[]
} {
  const database = getInventoryScannerDatabaseConnection()

  const records = database
    .prepare(
      `select workOrderNumber, repairId from InventoryScannerRecords
        where recordSync_timeMillis is null
        and recordDelete_timeMillis is null
        and workOrderType = ?`
    )
    .all(workOrderType) as Array<{
    repairId: number | null
    workOrderNumber: string
  }>

  database.close()

  const workOrderNumberSet = new Set<string>()
  const repairIdSet = new Set<number>()

  for (const record of records) {
    workOrderNumberSet.add(record.workOrderNumber)

    if (record.repairId !== null) {
      repairIdSet.add(record.repairId)
    }
  }

  return {
    repairIds: [...repairIdSet],
    workOrderNumbers: [...workOrderNumberSet]
  }
}
