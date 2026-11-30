import type { DatabaseSync as sqlite } from 'node:sqlite';
import type { userSettingNames } from '../helpers/userSettings.helpers.js';
export declare function getUserSettings(userName: string, connectedDatabase: sqlite): Partial<Record<(typeof userSettingNames)[number], string | null>>;
