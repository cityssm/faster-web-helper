import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js'

type ScannerRecordUpdateField =
  'itemDescription' | 'itemStoreroom' | 'repairId' | 'unitPrice'

export function updateScannerRecordField(
  recordId: number,
  fieldToUpdate: ScannerRecordUpdateField,
  fieldValue: number | string,
  updateUserName: string
): boolean {
  const database = getInventoryScannerDatabaseConnection()

  const result = database
    .prepare(
      // eslint-disable-next-line unicorn/no-unsafe-sqlite-interpolation
      `update InventoryScannerRecords
        set ${fieldToUpdate} = ?,
          recordUpdate_userName = ?,
          recordUpdate_timeMillis = ?
        where recordId = ?
          and recordDelete_timeMillis is null
          and recordSync_timeMillis is null`
    )
    .run(fieldValue, updateUserName, Date.now(), recordId)

  database.close()

  return result.changes > 0
}
