import { DatabaseSync } from 'node:sqlite'

import {
  type SettingName,
  getDatabaseConnection
} from '../helpers/database.helpers.js'

export default function deleteSetting(settingName: SettingName): boolean {
  const database = getDatabaseConnection()

  const result = database
    .prepare(
      /* sql */ `delete from InventoryScannerSettings
        where settingName = ?`
    )
    .run(settingName)

  database.close()

  return result.changes > 0
}
