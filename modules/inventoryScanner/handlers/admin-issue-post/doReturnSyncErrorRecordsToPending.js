import getScannerRecords from '../../databaseIssue/getScannerRecords.js';
import { markSyncErrorScannerRecordForPending } from '../../databaseIssue/markSyncErrorScannerRecordForPending.js';
export default function handler(request, response) {
    let returnCount = 0;
    for (const recordId of request.body.recordIds) {
        if (markSyncErrorScannerRecordForPending(recordId, request.session.user)) {
            returnCount += 1;
        }
    }
    const pendingRecords = getScannerRecords({ isSynced: false }, { limit: -1 });
    const syncErrorRecords = getScannerRecords({
        isSynced: true,
        isSyncedSuccessfully: false
    });
    response.json({
        success: returnCount === request.body.recordIds.length,
        pendingRecords,
        syncErrorRecords
    });
}
