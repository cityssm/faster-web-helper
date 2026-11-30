import { DatabaseSync as sqlite } from 'node:sqlite';
import { databasePath } from '../helpers/database.helpers.js';
export default function getUnsyncedWorkOrderNumbersAndRepairIds(workOrderType = 'faster') {
    const database = new sqlite(databasePath, {
        readOnly: true
    });
    const records = database
        .prepare(`select workOrderNumber, repairId from InventoryScannerRecords
        where recordSync_timeMillis is null
        and recordDelete_timeMillis is null
        and workOrderType = ?`)
        .all(workOrderType);
    database.close();
    const workOrderNumberSet = new Set();
    const repairIdSet = new Set();
    for (const record of records) {
        workOrderNumberSet.add(record.workOrderNumber);
        if (record.repairId !== null) {
            repairIdSet.add(record.repairId);
        }
    }
    return {
        workOrderNumbers: [...workOrderNumberSet.values()],
        repairIds: [...repairIdSet.values()]
    };
}
