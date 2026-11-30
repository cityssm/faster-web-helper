import { DatabaseSync } from 'node:sqlite';
import { databasePath } from '../helpers/database.helpers.js';
export default function getSetting(settingName) {
    const database = new DatabaseSync(databasePath, {
        readOnly: true
    });
    const setting = database
        .prepare(`select settingValue
        from InventoryScannerSettings
        where settingName = ?`)
        .get(settingName);
    database.close();
    return setting?.settingValue;
}
export function getSettingValues(settingName) {
    const database = new DatabaseSync(databasePath, {
        readOnly: true
    });
    const settingValues = database
        .prepare(`select previousSettingValue, settingValue
        from InventoryScannerSettings
        where settingName = ?`)
        .get(settingName);
    database.close();
    return settingValues;
}
