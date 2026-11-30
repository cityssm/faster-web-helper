import { DatabaseSync } from 'node:sqlite';
import { databasePath } from '../helpers/database.helpers.js';
export default function getMaxWorkOrderValidationRepairId(workOrderType = 'faster') {
    const database = new DatabaseSync(databasePath, {
        readOnly: true
    });
    const result = database
        .prepare(
    /* sql */ `select max(repairId) as maxValue
        from WorkOrderValidationRecords
        where workOrderType = ?
          and repairId is not null`)
        .get(workOrderType);
    database.close();
    return result?.maxValue ?? 0;
}
