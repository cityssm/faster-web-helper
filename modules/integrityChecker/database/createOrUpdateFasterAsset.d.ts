import type { DatabaseSync } from 'node:sqlite';
import type { IntegrityFasterAsset } from '../types.js';
export declare function createOrUpdateFasterAsset(fasterAsset: IntegrityFasterAsset, connectedDatabase: DatabaseSync): boolean;
