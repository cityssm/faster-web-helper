import { DatabaseSync as sqlite } from 'node:sqlite'

import { databasePath } from '../helpers/database.helpers.js'
import type { WorkOrderType } from '../types.js'

export default function getMaxWorkOrderValidationRepairId(
  workOrderType: WorkOrderType = 'faster'
): number {
  const database = new sqlite(databasePath, {
    readOnly: true
  })

  const result = database
    .prepare(
      `select max(repairId) as maxValue
        from WorkOrderValidationRecords
        where workOrderType = ?
          and repairId is not null`
    )
    .get(workOrderType) as { maxValue: number | null } | undefined

  database.close()

  return result?.maxValue ?? 0
}
