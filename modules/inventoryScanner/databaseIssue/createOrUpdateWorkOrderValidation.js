import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js';
import getWorkOrderValidation from './getWorkOrderValidation.js';
export default function createOrUpdateWorkOrderValidation(validationRecord, timeMillis) {
    const database = getInventoryScannerDatabaseConnection();
    const databaseRecord = getWorkOrderValidation({
        workOrderNumber: validationRecord.workOrderNumber,
        workOrderType: validationRecord.workOrderType,
        repairId: validationRecord.repairId ?? undefined
    }, true, database);
    if (databaseRecord === undefined) {
        database
            .prepare(`insert into WorkOrderValidationRecords (
          workOrderNumber, workOrderType, workOrderDescription,
          technicianId, technicianDescription,
          repairId, repairDescription,
          rawJsonData,
          recordCreate_timeMillis, recordUpdate_timeMillis)
          values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
            .run(validationRecord.workOrderNumber, validationRecord.workOrderType, validationRecord.workOrderDescription, validationRecord.technicianId ?? null, validationRecord.technicianDescription, validationRecord.repairId, validationRecord.repairDescription, JSON.stringify(validationRecord.rawJsonData ?? {}), timeMillis, timeMillis);
    }
    else {
        const sqlParameters = [
            validationRecord.workOrderDescription,
            validationRecord.technicianId ?? null,
            validationRecord.technicianDescription,
            validationRecord.repairDescription,
            JSON.stringify(validationRecord.rawJsonData ?? {}),
            timeMillis,
            validationRecord.workOrderNumber,
            validationRecord.workOrderType
        ];
        if (validationRecord.repairId !== null) {
            sqlParameters.push(validationRecord.repairId);
        }
        database
            .prepare(`update WorkOrderValidationRecords
          set workOrderDescription = ?,
          technicianId = ?,
          technicianDescription = ?,
          repairDescription = ?,
          rawJsonData = ?,
          recordUpdate_timeMillis = ?,
          recordDelete_timeMillis = null
          where workOrderNumber = ?
          and workOrderType = ?
          ${validationRecord.repairId === null ? ' and repairId is null' : ' and repairId = ?'}`)
            .run(...sqlParameters);
    }
    database.close();
}
