import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js';
export default function getItemValidationJsonData(itemStoreroom, itemNumber) {
    const database = getInventoryScannerDatabaseConnection();
    const row = database
        .prepare(`select rawJsonData
        from ItemValidationRecords
        where itemStoreroom = ?
          and itemNumber = ?
          and recordDelete_timeMillis is null`)
        .get(itemStoreroom, itemNumber);
    database.close();
    return row === undefined ? undefined : JSON.parse(row.rawJsonData);
}
