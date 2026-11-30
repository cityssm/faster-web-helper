import type { DatabaseSync as sqlite } from 'node:sqlite'

type RecordTable =
  | 'DynamicsGpInventoryItems'
  | 'FasterAssets'
  | 'FasterInventoryItems'
  | 'WorktechEquipment'

export function deleteExpiredRecords(
  recordTable: RecordTable,
  recordUpdateTimeMillis: number,
  connectedDatabase: sqlite
): number {
  const changeCount = connectedDatabase
    .prepare(
      `delete from ${recordTable}
        where recordUpdate_timeMillis < ?`
    )
    .run(recordUpdateTimeMillis)

  return changeCount.changes
}
