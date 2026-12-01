/* eslint-disable @typescript-eslint/no-restricted-types */

import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js'
import type { WorkOrderType } from '../types.js'

export default function getMaxWorkOrderValidationRecordUpdateMillis(
  workOrderType?: WorkOrderType
): number {
  const database = getInventoryScannerDatabaseConnection()

  let sql = /* sql */ `select max(recordUpdate_timeMillis) as maxValue
    from WorkOrderValidationRecords
    where recordDelete_timeMillis is null`

  const sqlParameters: string[] = []

  if (workOrderType !== undefined) {
    sql += ' and workOrderType = ?'
    sqlParameters.push(workOrderType)
  }

  const result = database.prepare(sql).get(...sqlParameters) as unknown as
    { maxValue: number | null } | undefined

  database.close()

  return result?.maxValue ?? 0
}
