import type { DatabaseSync as sqlite } from 'node:sqlite';
import type { IntegrityFasterInventoryItem } from '../types.js';
export declare function createOrUpdateFasterInventoryItem(fasterInventoryItem: IntegrityFasterInventoryItem, connectedDatabase: sqlite): boolean;
