import { DatabaseSync } from 'node:sqlite';
import { databasePath } from '../helpers/database.helpers.js';
export default function getWorkOrderValidationRepairIds(workOrderNumbers, workOrderType = 'faster') {
    const workOrderWhereClause = [];
    const sqlParameters = [workOrderType];
    for (const workOrderNumber of workOrderNumbers) {
        workOrderWhereClause.push('workOrderNumber = ?');
        sqlParameters.push(workOrderNumber);
    }
    const database = new DatabaseSync(databasePath, {
        readOnly: true
    });
    const result = database
        .prepare(`select repairId
        from WorkOrderValidationRecords
        where recordDelete_timeMillis is null
          and repairId is not null
          and workOrderType = ?
          and (${workOrderWhereClause.join(' or ')})`)
        .all(sqlParameters);
    database.close();
    return result;
}
