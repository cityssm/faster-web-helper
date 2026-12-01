import { getIntegrityCheckerDatabaseConnection } from './helpers.database.js';
export default function getMaxDynamicsGpInventoryItemUpdateMillis() {
    const database = getIntegrityCheckerDatabaseConnection(true);
    const result = database
        .prepare(`select max(recordUpdate_timeMillis) as maxValue
        from DynamicsGpInventoryItems`)
        .get();
    database.close();
    return result?.maxValue ?? 0;
}
