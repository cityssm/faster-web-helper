import type { DatabaseSync as sqlite } from 'node:sqlite';
type RecordTable = 'DynamicsGpInventoryItems' | 'FasterAssets' | 'FasterInventoryItems' | 'WorktechEquipment';
export declare function deleteExpiredRecords(recordTable: RecordTable, recordUpdateTimeMillis: number, connectedDatabase: sqlite): number;
export {};
