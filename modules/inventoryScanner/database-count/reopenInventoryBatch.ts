import { DatabaseSync as sqlite } from 'node:sqlite'

import { databasePath } from '../helpers/database.helpers.js'

import { getOpenedInventoryBatch } from './getInventoryBatch.js'

export default function reopenInventoryBatch(
  batchId: number | string,
  user: FasterWebHelperSessionUser
): { success: boolean; message?: string } {
  const openBatch = getOpenedInventoryBatch(false, false, user)

  if (openBatch !== undefined) {
    return {
      success: false,
      message: 'Another inventory batch is already open.'
    }
  }

  const database = new sqlite(databasePath)

  const result = database
    .prepare(
      `update InventoryBatches
        set closeDate = null,
          closeTime = null,
          recordUpdate_userName = ?,
          recordUpdate_timeMillis = ?
        where batchId = ?
          and closeDate is not null
          and recordSync_timeMillis is null
          and recordDelete_timeMillis is null`
    )
    .run(user.userName, Date.now(), batchId)

  database.close()

  return {
    success: result.changes > 0
  }
}
