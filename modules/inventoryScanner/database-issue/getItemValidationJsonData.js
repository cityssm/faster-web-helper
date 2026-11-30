import { DatabaseSync as sqlite } from 'node:sqlite';
import { databasePath } from '../helpers/database.helpers.js';
export default function getItemValidationJsonData(itemStoreroom, itemNumber) {
    const database = new sqlite(databasePath, {
        readOnly: true
    });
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
