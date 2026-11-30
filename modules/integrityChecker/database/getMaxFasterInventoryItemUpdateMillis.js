import { DatabaseSync } from 'node:sqlite';
import { databasePath } from './helpers.database.js';
export default function getMaxFasterInventoryItemUpdateMillis() {
    const database = new DatabaseSync(databasePath);
    const result = database
        .prepare(`select max(recordUpdate_timeMillis) as maxValue
        from FasterInventoryItems`)
        .get();
    database.close();
    return result?.maxValue ?? 0;
}
