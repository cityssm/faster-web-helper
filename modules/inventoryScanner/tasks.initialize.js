import { fork } from 'node:child_process';
import camelcase from 'camelcase';
import Debug from 'debug';
import { DEBUG_NAMESPACE } from '../../debug.config.js';
import { getConfigProperty } from '../../helpers/config.helpers.js';
import { hasFasterApi } from '../../helpers/fasterWeb.helpers.js';
import updateSetting from './database/updateSetting.js';
import { initializeInventoryScannerDatabase } from './helpers/database.helpers.js';
import { moduleName } from './helpers/module.helpers.js';
const debug = Debug(`${DEBUG_NAMESPACE}:${camelcase(moduleName)}:tasks`);
export default function initializeInventoryScannerTasks() {
    debug(`Initializing "${moduleName}"...`);
    initializeInventoryScannerDatabase();
    updateSetting('syncScannerRecords.isRunning', '0');
    const childProcesses = {};
    const itemValidationConfig = getConfigProperty('modules.inventoryScanner.items.validation');
    if (itemValidationConfig !== undefined) {
        let itemValidationTaskPath = '';
        let itemValidationTaskName = '';
        if (itemValidationConfig.source === 'dynamicsGP') {
            itemValidationTaskPath =
                './modules/inventoryScanner/tasks/itemValidation/dynamicsGp.js';
            itemValidationTaskName =
                'inventoryScanner_itemValidation_dynamicsGp';
        }
        else {
            debug(`Item validation not implemented: ${itemValidationConfig.source}`);
        }
        if (itemValidationTaskPath !== '') {
            childProcesses[itemValidationTaskName] = fork(itemValidationTaskPath);
        }
    }
    const workOrderValidationSources = getConfigProperty('modules.inventoryScanner.workOrders.validationSources');
    for (const workOrderValidationSource of workOrderValidationSources) {
        let workOrderValidationTaskPath = '';
        let workOrderValidationTaskName = '';
        switch (workOrderValidationSource) {
            case 'fasterApi': {
                if (hasFasterApi) {
                    workOrderValidationTaskPath =
                        './modules/inventoryScanner/tasks/workOrderValidation/fasterApi.js';
                    workOrderValidationTaskName =
                        'inventoryScanner_workOrderValidation_fasterApi';
                }
                else {
                    debug('Optional "@cityssm/faster-api" package is required for work order validation by FASTER API.');
                }
                break;
            }
            case 'worktech': {
                workOrderValidationTaskPath =
                    './modules/inventoryScanner/tasks/workOrderValidation/worktech.js';
                workOrderValidationTaskName =
                    'inventoryScanner_workOrderValidation_worktech';
                break;
            }
        }
        if (workOrderValidationTaskPath === '') {
            debug(`Work order validation not implemented: ${workOrderValidationSource}`);
        }
        else {
            childProcesses[workOrderValidationTaskName] = fork(workOrderValidationTaskPath);
        }
    }
    childProcesses.inventoryScanner_updateRecordsFromValidation = fork('./modules/inventoryScanner/tasks/updateRecordsFromValidation.task.js');
    if (hasFasterApi &&
        getConfigProperty('modules.inventoryScanner.fasterItemRequests.isEnabled')) {
        childProcesses.inventoryScanner_outstandingItemRequests = fork('./modules/inventoryScanner/tasks/outstandingItemRequests.task.js');
    }
    childProcesses.inventoryScanner_downloadFasterMessageLog = fork('./modules/inventoryScanner/tasks/downloadFasterMessageLog.task.js');
    debug(`"${moduleName}" initialized.`);
    return childProcesses;
}
