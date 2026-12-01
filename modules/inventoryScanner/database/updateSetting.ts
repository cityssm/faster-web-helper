import { DatabaseSync } from 'node:sqlite'

import Debug from 'debug'

import { DEBUG_NAMESPACE } from '../../../debug.config.js'
import {
  getInventoryScannerDatabaseConnection,
  type SettingName
} from '../helpers/database.helpers.js'
import { moduleName } from '../helpers/module.helpers.js'

const debug = Debug(`${DEBUG_NAMESPACE}:${moduleName}:updateSetting`)

const maxRetries = 3

export default function updateSetting(
  settingName: SettingName,
  settingValue: string,
  retriesRemaining: number = maxRetries
): boolean {
  if (retriesRemaining <= 0) {
    debug(
      `Failed to update setting "${settingName}" with value "${settingValue}" after multiple attempts.`
    )

    return false
  }

  let database: DatabaseSync | undefined

  try {
    database = getInventoryScannerDatabaseConnection()

    const result = database
      .prepare(
        /* sql */ `update InventoryScannerSettings
          set previousSettingValue = settingValue,
          settingValue = ?,
          recordUpdate_timeMillis = ?
          where settingName = ?`
      )
      .run(settingValue, Date.now(), settingName)

    if (result.changes <= 0) {
      database
        .prepare(
          /* sql */ `insert into InventoryScannerSettings
            (settingName, previousSettingValue, settingValue, recordUpdate_timeMillis)
            values (?, null, ?, ?)`
        )
        .run(settingName, settingValue, Date.now())
    }

    return true
  } catch (error) {
    debug(
      `Error updating setting "${settingName}" with value "${settingValue}": ${error}`
    )

    return updateSetting(settingName, settingValue, retriesRemaining - 1)
  } finally {
    database?.close()
  }
}
