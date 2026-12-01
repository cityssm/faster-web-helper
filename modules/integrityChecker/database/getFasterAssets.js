import { getIntegrityCheckerDatabaseConnection } from './helpers.database.js';
export default function getFasterAssets() {
    const database = getIntegrityCheckerDatabaseConnection(true);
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
