import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js';
export default function getMaxItemValidationRecordUpdateMillis(itemNumberPrefix = '') {
    const database = getInventoryScannerDatabaseConnection();
    const result = database
        .prepare(`select max(recordUpdate_timeMillis) as maxValue
        from ItemValidationRecords
        where recordDelete_timeMillis is null
          and itemNumberPrefix = ?`)
        .get(itemNumberPrefix);
    database.close();
    return result?.maxValue ?? 0;
}
