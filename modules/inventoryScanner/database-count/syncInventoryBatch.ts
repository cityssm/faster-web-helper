import { DatabaseSync as sqlite } from 'node:sqlite'

import { databasePath } from '../helpers/database.helpers.js'

export default function syncInventoryBatch(
  batchId: number | string,
  user: FasterWebHelperSessionUser
): boolean {
  const database = new sqlite(databasePath)

  const result = database
    .prepare(
      `update InventoryBatches
        set recordSync_userName = ?,
          recordSync_timeMillis = ?
        where batchId = ?
          and closeDate is not null
          and recordSync_timeMillis is null
          and recordDelete_timeMillis is null`
    )
    .run(user.userName, Date.now(), batchId)

  if (result.changes > 0) {
    database
      .prepare(
        `delete from InventoryBatchItems
          where batchId = ?
            and recordDelete_timeMillis is not null`
      )
      .run(batchId)
  }

  database.close()

  return result.changes > 0
}
