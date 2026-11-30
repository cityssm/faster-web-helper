import { DatabaseSync as sqlite } from 'node:sqlite'

import { databasePath } from '../helpers/database.helpers.js'

export default function getWorkOrderValidationJsonData(
  workOrderNumber: string,
  workOrderType: string,
  repairId?: number
): object | undefined {
  const database = new sqlite(databasePath, {
    readOnly: true
  })

  const sqlParameters: unknown[] = [workOrderNumber, workOrderType]

  if (repairId !== undefined) {
    sqlParameters.push(repairId)
  }

  const row = database
    .prepare(
      `select rawJsonData
        from WorkOrderValidationRecords
        where recordDelete_timeMillis is null
          and workOrderNumber = ?
          and workOrderType = ?
          ${repairId === undefined ? ' and repairId is null' : ' and repairId = ?'}`
    )
    .get(sqlParameters) as { rawJsonData: string } | undefined

  database.close()

  return row === undefined ? undefined : (JSON.parse(row.rawJsonData) as object)
}
