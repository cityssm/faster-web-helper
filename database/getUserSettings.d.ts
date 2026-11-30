import type { DatabaseSync } from 'node:sqlite';
import type { userSettingNames } from '../helpers/userSettings.helpers.js';
export declare function getUserSettings(userName: string, connectedDatabase: DatabaseSync): Partial<Record<(typeof userSettingNames)[number], string | null>>;
