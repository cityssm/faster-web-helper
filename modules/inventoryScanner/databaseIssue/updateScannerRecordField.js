import { getDatabaseConnection } from '../helpers/database.helpers.js';
export function updateScannerRecordField(recordId, fieldToUpdate, fieldValue, updateUserName) {
    const database = getDatabaseConnection();
    const result = database
        .prepare(`update InventoryScannerRecords
        set ${fieldToUpdate} = ?,
          recordUpdate_userName = ?,
          recordUpdate_timeMillis = ?
        where recordId = ?
          and recordDelete_timeMillis is null
          and recordSync_timeMillis is null`)
        .run(fieldValue, updateUserName, Date.now(), recordId);
    database.close();
    return result.changes > 0;
}
