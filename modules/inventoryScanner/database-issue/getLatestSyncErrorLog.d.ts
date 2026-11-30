import { DatabaseSync } from 'node:sqlite';
import type { InventoryScannerSyncErrorLogRecord, WorkOrderType } from '../types.js';
export default function getLatestSyncErrorLog(workOrderType: WorkOrderType, connectedDatabase?: DatabaseSync): InventoryScannerSyncErrorLogRecord | undefined;
