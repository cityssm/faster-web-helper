import { DatabaseSync } from 'node:sqlite';
import type { ItemValidationRecord } from '../types.js';
export default function getItemValidation(itemStoreroom: string, itemNumber: string, includeDeleted: boolean, connectedDatabase?: DatabaseSync): ItemValidationRecord | undefined;
