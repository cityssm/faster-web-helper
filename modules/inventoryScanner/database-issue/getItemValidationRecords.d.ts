import { DatabaseSync as sqlite } from 'node:sqlite';
import type { ItemValidationRecord } from '../types.js';
export default function getItemValidationRecords(itemNumberPrefix?: string): ItemValidationRecord[];
export declare function getItemValidationRecordsByItemNumber(itemNumber: string, itemNumberPrefix: string, connectedDatabase?: sqlite): ItemValidationRecord[];
