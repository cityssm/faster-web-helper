import type { DatabaseSync } from 'node:sqlite';
import type { IntegrityDynamicsGpInventoryItem } from '../types.js';
export declare function createOrUpdateDynamicsGpInventoryItem(gpInventoryItem: IntegrityDynamicsGpInventoryItem, connectedDatabase: DatabaseSync): boolean;
