import type { DatabaseSync } from 'node:sqlite'

import type { IntegrityWorktechEquipment } from '../types.js'

export function createOrUpdateWorktechEquipment(
  worktechEquipment: IntegrityWorktechEquipment,
  connectedDatabase: DatabaseSync
): boolean {
  const sql = /* sql */ `insert or replace into WorktechEquipment (
      equipmentSystemId, equipmentId,
      vinSerial,
      license,
      year, make, model,
      recordUpdate_timeMillis
    ) 
    values (?, ?, ?, ?, ?, ?, ?, ?)`

  const statement = connectedDatabase.prepare(sql)

  const success = statement.run(
    worktechEquipment.equipmentSystemId,
    worktechEquipment.equipmentId,
    worktechEquipment.vinSerial ?? '',
    worktechEquipment.license ?? '',
    worktechEquipment.year ?? null,
    worktechEquipment.make ?? '',
    worktechEquipment.model ?? '',
    worktechEquipment.recordUpdate_timeMillis
  )

  return success.changes > 0
}
