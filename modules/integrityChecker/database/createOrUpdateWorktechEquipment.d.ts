import type { DatabaseSync as sqlite } from 'node:sqlite';
import type { IntegrityWorktechEquipment } from '../types.js';
export declare function createOrUpdateWorktechEquipment(worktechEquipment: IntegrityWorktechEquipment, connectedDatabase: sqlite): boolean;
