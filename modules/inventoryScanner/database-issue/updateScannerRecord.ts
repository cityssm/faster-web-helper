import { DatabaseSync as sqlite } from 'node:sqlite'

import { databasePath } from '../helpers/database.helpers.js'
import { getWorkOrderTypeFromWorkOrderNumber } from '../helpers/workOrders.helpers.js'

export interface UpdateScannerRecordForm {
  recordId: string

  workOrderNumber: string
  workOrderType?: 'faster' | 'worktech'

  repairId: string

  itemDescription: string

  quantity: string
  unitPrice: string
}

export function updateScannerRecord(
  recordForm: UpdateScannerRecordForm,
  updateUser: FasterWebHelperSessionUser
): boolean {
  const database = new sqlite(databasePath)

  const workOrderType =
    recordForm.workOrderType ??
    getWorkOrderTypeFromWorkOrderNumber(recordForm.workOrderNumber)

  const result = database
    .prepare(
      `update InventoryScannerRecords
        set workOrderNumber = ?,
        workOrderType = ?,
        repairId = ?,
        itemDescription = ?,
        quantity = ?,
        unitPrice = ?,
        recordUpdate_userName = ?,
        recordUpdate_timeMillis = ?
        where recordId = ?
        and recordDelete_timeMillis is null
        and recordSync_timeMillis is null`
    )
    .run(
      recordForm.workOrderNumber,
      workOrderType,
      recordForm.repairId === '' ? undefined : recordForm.repairId,
      recordForm.itemDescription,
      recordForm.quantity,
      recordForm.unitPrice === '' ? undefined : recordForm.unitPrice,
      updateUser.userName,
      Date.now(),
      recordForm.recordId
    )

  database.close()

  return result.changes > 0
}
