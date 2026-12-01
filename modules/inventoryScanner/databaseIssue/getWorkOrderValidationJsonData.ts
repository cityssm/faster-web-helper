import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js'

export default function getWorkOrderValidationJsonData(
  workOrderNumber: string,
  workOrderType: string,
  repairId?: number
): object | undefined {
  const database = getInventoryScannerDatabaseConnection()

  const sqlParameters: Array<number | string> = [workOrderNumber, workOrderType]

  if (repairId !== undefined) {
    sqlParameters.push(repairId)
  }

  const row = database
    .prepare(
      // eslint-disable-next-line unicorn/no-unsafe-sqlite-interpolation
      `select rawJsonData
        from WorkOrderValidationRecords
        where recordDelete_timeMillis is null
          and workOrderNumber = ?
          and workOrderType = ?
          ${repairId === undefined ? ' and repairId is null' : ' and repairId = ?'}`
    )
    .get(...sqlParameters) as { rawJsonData: string } | undefined

  database.close()

  return row === undefined ? undefined : (JSON.parse(row.rawJsonData) as object)
}
