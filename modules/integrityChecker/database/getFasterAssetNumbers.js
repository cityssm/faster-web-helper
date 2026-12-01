import { getIntegrityCheckerDatabaseConnection } from './helpers.database.js';
export default function getFasterAssetNumbers() {
    const database = getIntegrityCheckerDatabaseConnection(true);
    const rows = database
        .prepare('select assetNumber from FasterAssets')
        .all();
    database.close();
    return rows.map((row) => row.assetNumber);
}
