import getScannerRecords from '../../databaseIssue/getScannerRecords.js';
import { updateScannerRecord } from '../../databaseIssue/updateScannerRecord.js';
export default function handler(request, response) {
    const success = updateScannerRecord(request.body, request.session.user);
    if (success && process.send !== undefined) {
        process.send({
            destinationTaskName: 'inventoryScanner_updateRecordsFromValidation',
            timeMillis: Date.now()
        });
    }
    const pendingRecords = getScannerRecords({ isSynced: false }, { limit: -1 });
    response.json({ success, pendingRecords });
}
