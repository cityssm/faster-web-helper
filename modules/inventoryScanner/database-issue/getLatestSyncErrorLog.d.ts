import { DatabaseSync as sqlite } from 'node:sqlite';
import type { InventoryScannerSyncErrorLogRecord, WorkOrderType } from '../types.js';
export default function getLatestSyncErrorLog(workOrderType: WorkOrderType, connectedDatabase?: sqlite): InventoryScannerSyncErrorLogRecord | undefined;
