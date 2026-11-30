import type { DatabaseSync as sqlite } from 'node:sqlite';
import type { IntegrityFasterAsset } from '../types.js';
export declare function createOrUpdateFasterAsset(fasterAsset: IntegrityFasterAsset, connectedDatabase: sqlite): boolean;
