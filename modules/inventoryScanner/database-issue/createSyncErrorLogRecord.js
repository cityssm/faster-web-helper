import { dateToInteger, dateToTimeInteger } from '@cityssm/utils-datetime';
import { DatabaseSync as sqlite } from 'node:sqlite';
import { databasePath } from '../helpers/database.helpers.js';
export default function createSyncErrorLogRecord(syncLogError, connectedDatabase) {
    const database = connectedDatabase ?? new sqlite(databasePath);
    database
        .prepare(`insert into InventoryScannerSyncErrorLog (
          workOrderType, logId, logDate, logTime, logMessage,
          scannerSyncedRecordId, scannerRecordId,
          recordCreate_userName, recordCreate_timeMillis
        ) 
        values (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .run(syncLogError.workOrderType, syncLogError.logId, dateToInteger(syncLogError.logDate), dateToTimeInteger(syncLogError.logDate), syncLogError.logMessage, syncLogError.scannerSyncedRecordId, syncLogError.scannerRecordId, syncLogError.recordCreate_userName, Date.now());
    if (connectedDatabase === undefined) {
        database.close();
    }
}
