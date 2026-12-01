import { getDatabaseConnection } from '../helpers/database.helpers.js';
export default function getSetting(settingName) {
    const database = getDatabaseConnection();
    const setting = database
        .prepare(`select settingValue
        from InventoryScannerSettings
        where settingName = ?`)
        .get(settingName);
    database.close();
    return setting?.settingValue;
}
export function getSettingValues(settingName) {
    const database = getDatabaseConnection();
    const settingValues = database
        .prepare(`select previousSettingValue, settingValue
        from InventoryScannerSettings
        where settingName = ?`)
        .get(settingName);
    database.close();
    return settingValues;
}
