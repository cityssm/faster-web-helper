import type { DatabaseSync as sqlite } from 'node:sqlite';
import type { IntegrityDynamicsGpInventoryItem } from '../types.js';
export declare function createOrUpdateDynamicsGpInventoryItem(gpInventoryItem: IntegrityDynamicsGpInventoryItem, connectedDatabase: sqlite): boolean;
