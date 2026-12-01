import { getIntegrityCheckerDatabaseConnection } from './helpers.database.js';
export default function getMaxFasterAssetUpdateMillis() {
    const database = getIntegrityCheckerDatabaseConnection(true);
    const result = database
        .prepare(`select max(recordUpdate_timeMillis) as maxValue
        from FasterAssets`)
        .get();
    database.close();
    return result?.maxValue ?? 0;
}
