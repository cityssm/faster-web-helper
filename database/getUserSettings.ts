import type { DatabaseSync } from 'node:sqlite'

import type { userSettingNames } from '../helpers/userSettings.helpers.js'

export function getUserSettings(
  userName: string,
  connectedDatabase: DatabaseSync
): Partial<Record<(typeof userSettingNames)[number], string | null>> {
  const userSettingsList = connectedDatabase
    .prepare(
      `select propertyName, propertyValue
        from UserSettings
        where userName = ?`
    )
    .all(userName) as Array<{
    propertyName: (typeof userSettingNames)[number]
    propertyValue: string | null
  }>

  const userSettings: Partial<
    Record<(typeof userSettingNames)[number], string | null>
  > = {}

  for (const setting of userSettingsList) {
    userSettings[setting.propertyName] = setting.propertyValue
  }

  return userSettings
}
