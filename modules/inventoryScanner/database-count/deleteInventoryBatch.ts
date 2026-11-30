import { DatabaseSync as sqlite } from 'node:sqlite'

import { databasePath } from '../helpers/database.helpers.js'

export default function deleteInventoryBatch(
  batchId: number | string,
  user: FasterWebHelperSessionUser
): boolean {
  const database = new sqlite(databasePath)

  const result = database
    .prepare(
      `update InventoryBatches
        set recordDelete_userName = ?,
          recordDelete_timeMillis = ?
        where batchId = ?
          and recordSync_timeMillis is null
          and recordDelete_timeMillis is null`
    )
    .run(user.userName, Date.now(), batchId)

  database.close()

  return result.changes > 0
}
