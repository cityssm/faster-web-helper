import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js';
export default function getMaxWorkOrderValidationRepairId(workOrderType = 'faster') {
    const database = getInventoryScannerDatabaseConnection();
    const result = database
        .prepare(`select max(repairId) as maxValue
        from WorkOrderValidationRecords
        where workOrderType = ?
          and repairId is not null`)
        .get(workOrderType);
    database.close();
    return result?.maxValue ?? 0;
}
