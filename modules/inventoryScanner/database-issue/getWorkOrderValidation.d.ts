import { DatabaseSync } from 'node:sqlite';
import type { WorkOrderType, WorkOrderValidationRecord } from '../types.js';
export default function getWorkOrderValidation(validationRecord: {
    workOrderNumber: string;
    workOrderType: WorkOrderType;
    repairId?: number;
}, includeDeleted: boolean, connectedDatabase?: DatabaseSync): WorkOrderValidationRecord | undefined;
