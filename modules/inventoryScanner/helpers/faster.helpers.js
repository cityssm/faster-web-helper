import getMaxWorkOrderValidationRepairId from '../databaseIssue/getMaxWorkOrderValidationRecordRepairId.js';
import getUnsyncedWorkOrderNumbersAndRepairIds from '../databaseIssue/getUnsyncedWorkOrderNumbersAndRepairIds.js';
import getWorkOrderValidationRepairIds from '../databaseIssue/getWorkOrderValidationRepairIds.js';
const lookAheadRepairIdCount = 100;
export function getRepairIdsToRefresh() {
    const unsyncedNumbers = getUnsyncedWorkOrderNumbersAndRepairIds('faster');
    const repairIdSet = new Set(unsyncedNumbers.repairIds.values());
    if (unsyncedNumbers.workOrderNumbers.length > 0) {
        const correspondingRepairIds = getWorkOrderValidationRepairIds(unsyncedNumbers.workOrderNumbers, 'faster');
        for (const possibleRepairId of correspondingRepairIds) {
            repairIdSet.add(possibleRepairId.repairId);
        }
    }
    const maxRepairId = getMaxWorkOrderValidationRepairId('faster');
    for (let repairId = maxRepairId + 1; repairId <= maxRepairId + lookAheadRepairIdCount; repairId += 1) {
        repairIdSet.add(repairId);
    }
    return [...repairIdSet.values()];
}
export function summarizeItemRequests(itemRequestsResponse) {
    let itemRequestsCount = 0;
    let maxItemRequestId = 0;
    if (itemRequestsResponse.success) {
        for (const itemRequest of itemRequestsResponse.response.results) {
            itemRequestsCount += 1;
            if (itemRequest.itemRequestID > maxItemRequestId) {
                maxItemRequestId = itemRequest.itemRequestID;
            }
        }
    }
    return {
        itemRequestsCount,
        maxItemRequestId
    };
}
