import { DatabaseSync as sqlite } from 'node:sqlite';
import { databasePath } from './helpers.database.js';
export default function getFasterAssets() {
    const database = new sqlite(databasePath, {
        readOnly: true
    });
    const result = database
        .prepare(`select assetNumber, organization,
        vinSerial, vinSerialIsValid,
        license, year, make, model,
        recordUpdate_timeMillis
        from FasterAssets`)
        .all();
    database.close();
    return result;
}
