import { DatabaseSync as sqlite } from 'node:sqlite'

import { databasePath } from '../helpers/database.helpers.js'
import { scannerKeyToUserName } from '../helpers/scanner.helpers.js'

export default function deleteScannerRecord(
  recordId: number | string,
  deleteUser?: FasterWebHelperSessionUser,
  scannerKey?: string
): boolean {
  const database = new sqlite(databasePath)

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
      `update InventoryScannerRecords
        set recordDelete_userName = ?,
        recordDelete_timeMillis = ?
        where recordId = ?
        and recordDelete_timeMillis is null
        and (recordSync_timeMillis is null or recordSync_isSuccessful = 0)
        ${scannerKeyWhereClause}`
    )
    .run(sqlParameters)

  database.close()

  return result.changes > 0
}
