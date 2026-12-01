import { dateToInteger, dateToTimeInteger } from '@cityssm/utils-datetime';
import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js';
export default function createSyncErrorLogRecord(syncLogError, connectedDatabase) {
    const database = connectedDatabase ?? getInventoryScannerDatabaseConnection();
    database
        .prepare(`insert into InventoryScannerSyncErrorLog (
          workOrderType, logId, logDate, logTime, logMessage,
          scannerSyncedRecordId, scannerRecordId,
          recordCreate_userName, recordCreate_timeMillis
        )
        values (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .run(syncLogError.workOrderType, syncLogError.logId, dateToInteger(syncLogError.logDate), dateToTimeInteger(syncLogError.logDate) ?? 0, syncLogError.logMessage, syncLogError.scannerSyncedRecordId ?? null, syncLogError.scannerRecordId ?? null, syncLogError.recordCreate_userName, Date.now());
    if (connectedDatabase === undefined) {
        database.close();
    }
}
