import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js'
import { scannerKeyToUserName } from '../helpers/scanner.helpers.js'

export default function deleteScannerRecord(
  recordId: number | string,
  deleteUser?: FasterWebHelperSessionUser,
  scannerKey?: string
): boolean {
  const database = getInventoryScannerDatabaseConnection()

  let userName = ''

  if (deleteUser !== undefined) {
    userName = deleteUser.userName
  } else if (scannerKey !== undefined) {
    userName = scannerKeyToUserName(scannerKey)
  }

  const sqlParameters = [userName, Date.now(), recordId]

  let scannerKeyWhereClause = ''

  if (scannerKey !== undefined) {
    scannerKeyWhereClause = ' and scannerKey = ?'
    sqlParameters.push(scannerKey)
  }

  const result = database
    .prepare(
      // eslint-disable-next-line unicorn/no-unsafe-sqlite-interpolation
      `update InventoryScannerRecords
        set recordDelete_userName = ?,
        recordDelete_timeMillis = ?
        where recordId = ?
        and recordDelete_timeMillis is null
        and (recordSync_timeMillis is null or recordSync_isSuccessful = 0)
        ${scannerKeyWhereClause}`
    )
    .run(...sqlParameters)

  database.close()

  return result.changes > 0
}
