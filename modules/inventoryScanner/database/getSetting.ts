import { DatabaseSync } from 'node:sqlite'

import { type SettingName, databasePath } from '../helpers/database.helpers.js'

export default function getSetting(
  settingName: SettingName
): string | null | undefined {
  const database = new DatabaseSync(databasePath, {
    readOnly: true
  })

  const setting = database
    .prepare(
      `select settingValue
        from InventoryScannerSettings
        where settingName = ?`
    )
    .get(settingName) as { settingValue: string | null } | undefined

  database.close()

  return setting?.settingValue
}

interface SettingValues {
  settingValue: string | null

  previousSettingValue: string | null
}

export function getSettingValues(
  settingName: SettingName
): SettingValues | undefined {
  const database = new DatabaseSync(databasePath, {
    readOnly: true
  })

  const settingValues = database
    .prepare(
      `select previousSettingValue, settingValue
        from InventoryScannerSettings
        where settingName = ?`
    )
    .get(settingName) as SettingValues | undefined

  database.close()

  return settingValues
}
