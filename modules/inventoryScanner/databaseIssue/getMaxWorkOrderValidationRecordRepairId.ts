/* eslint-disable @typescript-eslint/no-restricted-types */

import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js'
import type { WorkOrderType } from '../types.js'

export default function getMaxWorkOrderValidationRepairId(
  workOrderType: WorkOrderType = 'faster'
): number {
  const database = getInventoryScannerDatabaseConnection()

  const result = database
    .prepare(
      /* sql */ `select max(repairId) as maxValue
        from WorkOrderValidationRecords
        where workOrderType = ?
          and repairId is not null`
    )
    .get(workOrderType) as { maxValue: number | null } | undefined

  database.close()

  return result?.maxValue ?? 0
}
