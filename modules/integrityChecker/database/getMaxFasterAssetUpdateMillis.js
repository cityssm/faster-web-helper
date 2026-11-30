import { DatabaseSync } from 'node:sqlite';
import { databasePath } from './helpers.database.js';
export default function getMaxFasterAssetUpdateMillis() {
    const database = new DatabaseSync(databasePath);
    const result = database
        .prepare(`select max(recordUpdate_timeMillis) as maxValue
        from FasterAssets`)
        .get();
    database.close();
    return result?.maxValue ?? 0;
}
