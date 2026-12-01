import { DatabaseSync } from 'node:sqlite'

import { type SettingName, getDatabaseConnection } from '../helpers/database.helpers.js'

export default function getSetting(
  settingName: SettingName
): string | null | undefined {
  const database = getDatabaseConnection()

  const setting = database
    .prepare(
      `select settingValue
        from InventoryScannerSettings
        where settingName = ?`
    )
    .get(settingName) as unknown as { settingValue: string | null } | undefined

  database.close()

  return setting?.settingValue
}

type SettingValues = {
  settingValue: string | null

  previousSettingValue: string | null
}

export function getSettingValues(
  settingName: SettingName
): SettingValues | undefined {
  const database = getDatabaseConnection()

  const settingValues = database
    .prepare(
      `select previousSettingValue, settingValue
        from InventoryScannerSettings
        where settingName = ?`
    )
    .get(settingName) as unknown as SettingValues | undefined

  database.close()

  return settingValues
}
