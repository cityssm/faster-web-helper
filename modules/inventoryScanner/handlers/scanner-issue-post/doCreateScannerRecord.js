import createOrUpdateScannerRecord from '../../databaseIssue/createOrUpdateScannerRecord.js';
import getScannerRecords from '../../databaseIssue/getScannerRecords.js';
export default function handler(request, response) {
    const success = createOrUpdateScannerRecord(request.body);
    if (request.body.repairId === '' &&
        request.body.quantityMultiplier === '1' &&
        process.send !== undefined) {
        process.send({
            destinationTaskName: 'inventoryScanner_updateRecordsFromValidation',
            timeMillis: Date.now()
        });
    }
    const records = getScannerRecords({
        scannerKey: request.body.scannerKey
    });
    response.json({ success, records });
}
