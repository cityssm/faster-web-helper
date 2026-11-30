import { DatabaseSync as sqlite } from 'node:sqlite';
import type { WorkOrderType, WorkOrderValidationRecord } from '../types.js';
export default function getWorkOrderValidation(validationRecord: {
    workOrderNumber: string;
    workOrderType: WorkOrderType;
    repairId?: number;
}, includeDeleted: boolean, connectedDatabase?: sqlite): WorkOrderValidationRecord | undefined;
