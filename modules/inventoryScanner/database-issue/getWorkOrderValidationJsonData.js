import { DatabaseSync as sqlite } from 'node:sqlite';
import { databasePath } from '../helpers/database.helpers.js';
export default function getWorkOrderValidationJsonData(workOrderNumber, workOrderType, repairId) {
    const database = new sqlite(databasePath, {
        readOnly: true
    });
    const sqlParameters = [workOrderNumber, workOrderType];
    if (repairId !== undefined) {
        sqlParameters.push(repairId);
    }
    const row = database
        .prepare(`select rawJsonData
        from WorkOrderValidationRecords
        where recordDelete_timeMillis is null
          and workOrderNumber = ?
          and workOrderType = ?
          ${repairId === undefined ? ' and repairId is null' : ' and repairId = ?'}`)
        .get(sqlParameters);
    database.close();
    return row === undefined ? undefined : JSON.parse(row.rawJsonData);
}
