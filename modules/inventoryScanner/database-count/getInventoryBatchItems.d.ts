import { DatabaseSync as sqlite } from 'node:sqlite';
import type { InventoryBatchItem } from '../types.js';
export interface GetInventoryBatchItemsFilters {
    itemNumberFilter?: string;
    itemNumberFilterType?: 'contains' | 'endsWith' | 'startsWith';
    itemsToInclude?: 'all' | 'counted' | 'uncounted';
}
export declare function getInventoryBatchItems(batchId: number | string, filters?: GetInventoryBatchItemsFilters, connectedDatabase?: sqlite): InventoryBatchItem[];
