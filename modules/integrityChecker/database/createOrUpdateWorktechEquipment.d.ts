import type { DatabaseSync } from 'node:sqlite';
import type { IntegrityWorktechEquipment } from '../types.js';
export declare function createOrUpdateWorktechEquipment(worktechEquipment: IntegrityWorktechEquipment, connectedDatabase: DatabaseSync): boolean;
