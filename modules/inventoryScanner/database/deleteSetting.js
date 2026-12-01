import { getInventoryScannerDatabaseConnection } from '../helpers/database.helpers.js';
export default function deleteSetting(settingName) {
    const database = getInventoryScannerDatabaseConnection();
    const result = database
        .prepare(`delete from InventoryScannerSettings
        where settingName = ?`)
        .run(settingName);
    database.close();
    return result.changes > 0;
}
