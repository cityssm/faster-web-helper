import { DatabaseSync as sqlite } from 'node:sqlite';
import { databasePath } from './helpers.database.js';
export default function getMaxFasterInventoryItemUpdateMillis() {
    const database = new sqlite(databasePath);
    const result = database
        .prepare(`select max(recordUpdate_timeMillis) as maxValue
        from FasterInventoryItems`)
        .get();
    database.close();
    return result?.maxValue ?? 0;
}
