import { DatabaseSync as sqlite } from 'node:sqlite';
import { databasePath } from '../helpers/database.helpers.js';
export default function getItemValidation(itemStoreroom, itemNumber, includeDeleted, connectedDatabase) {
    const database = connectedDatabase ??
        new sqlite(databasePath, {
            readOnly: true
        });
    const result = database
        .prepare(`select itemStoreroom, itemNumberPrefix, itemNumber,
        itemDescription, availableQuantity, unitPrice
        from ItemValidationRecords
        where itemStoreroom = ?
          and itemNumber = ?
          ${includeDeleted ? '' : ' and recordDelete_timeMillis is not null'}`)
        .get(itemStoreroom, itemNumber);
    if (connectedDatabase === undefined) {
        database.close();
    }
    return result;
}
