import type { DatabaseSync } from 'node:sqlite';
import type { IntegrityFasterInventoryItem } from '../types.js';
export declare function createOrUpdateFasterInventoryItem(fasterInventoryItem: IntegrityFasterInventoryItem, connectedDatabase: DatabaseSync): boolean;
