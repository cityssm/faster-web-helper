import type { DatabaseSync } from 'node:sqlite';
type RecordTable = 'DynamicsGpInventoryItems' | 'FasterAssets' | 'FasterInventoryItems' | 'WorktechEquipment';
export declare function deleteExpiredRecords(recordTable: RecordTable, recordUpdateTimeMillis: number, connectedDatabase: DatabaseSync): number;
export {};
