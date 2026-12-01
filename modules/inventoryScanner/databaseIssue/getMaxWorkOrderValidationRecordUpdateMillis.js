import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js';
export default function getMaxWorkOrderValidationRecordUpdateMillis(workOrderType) {
    const database = getInventoryScannerDatabaseConnection();
    let sql = `select max(recordUpdate_timeMillis) as maxValue
    from WorkOrderValidationRecords
    where recordDelete_timeMillis is null`;
    const sqlParameters = [];
    if (workOrderType !== undefined) {
        sql += ' and workOrderType = ?';
        sqlParameters.push(workOrderType);
    }
    const result = database.prepare(sql).get(...sqlParameters);
    database.close();
    return result?.maxValue ?? 0;
}
