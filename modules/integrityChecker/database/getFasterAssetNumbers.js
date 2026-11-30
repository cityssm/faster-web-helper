import { DatabaseSync as sqlite } from 'node:sqlite';
import { databasePath } from './helpers.database.js';
export default function getFasterAssetNumbers() {
    const database = new sqlite(databasePath, {
        readOnly: true
    });
    const rows = database
        .prepare('select assetNumber from FasterAssets')
        .all();
    database.close();
    return rows.map((row) => row.assetNumber);
}
