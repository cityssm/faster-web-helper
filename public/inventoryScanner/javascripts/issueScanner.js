(() => {
    const scannerUrlPrefix = `${document.querySelector('main')?.dataset.urlPrefix ?? ''}/apps/inventoryScanner`;
    const formElement = document.querySelector('#form--scanner');
    const successMessageElement = document.querySelector('#scanner--successMessage');
    function hideSuccessMessage() {
        successMessageElement.classList.add('is-hidden');
    }
    let scannerKey = globalThis.localStorage.getItem('scannerKey');
    if (scannerKey === null) {
        scannerKey = Math.random().toString(36).slice(2, 10).toUpperCase();
        globalThis.localStorage.setItem('scannerKey', scannerKey);
    }
    ;
    formElement.querySelector('#scanner--scannerKey').value = scannerKey;
    document.querySelector('#about--scannerKey').textContent =
        scannerKey;
    const workOrderNumberInputElement = formElement.querySelector('#scanner--workOrderNumber');
    const workOrderNumberValidateIconElement = formElement.querySelector('#scanner--workOrderNumber-validateIcon');
    const itemNumberElement = formElement.querySelector('#scanner--itemNumber');
    const itemNumberSuffixElement = formElement.querySelector('#scanner--itemNumberSuffix');
    let lastSearchedWorkOrderNumber = '';
    const repairIdSelectElement = formElement.querySelector('#scanner--repairId');
    const repairIdCountElement = formElement.querySelector('#scanner--repairIdCount');
    function renderRepairIds(records) {
        for (const record of records) {
            if (record.repairId !== null) {
                const optionElement = document.createElement('option');
                optionElement.textContent = record.repairDescription;
                optionElement.value = record.repairId.toString();
                repairIdSelectElement.append(optionElement);
            }
        }
    }
    function jumpToItemNumberInput(inputEvent) {
        if (inputEvent.key === 'Enter') {
            inputEvent.preventDefault();
            inputEvent.stopPropagation();
            workOrderNumberInputElement.value = workOrderNumberInputElement.value.toUpperCase();
            if (workOrderNumberInputElement.validity.valid) {
                itemNumberElement.focus();
                if (document.activeElement !== itemNumberElement) {
                    itemNumberSuffixElement.focus();
                    itemNumberSuffixElement.select();
                }
            }
        }
    }
    function refreshRepairIdSelect() {
        if (lastSearchedWorkOrderNumber === workOrderNumberInputElement.value) {
            return;
        }
        hideSuccessMessage();
        lastSearchedWorkOrderNumber = workOrderNumberInputElement.value;
        repairIdSelectElement.replaceChildren();
        repairIdSelectElement.innerHTML = '<option value="">(Auto-Detect)</option>';
        repairIdSelectElement.value = '';
        repairIdCountElement.textContent = '0';
        if (!workOrderNumberInputElement.checkValidity()) {
            workOrderNumberValidateIconElement.replaceChildren();
            if (lastSearchedWorkOrderNumber === '') {
                workOrderNumberValidateIconElement.insertAdjacentHTML('beforeend', '<i class="fa-solid fa-question-circle has-text-info" aria-hidden="true"></i>');
                workOrderNumberValidateIconElement.title = 'Work Order Required';
            }
            else {
                workOrderNumberValidateIconElement.insertAdjacentHTML('beforeend', '<i class="fa-solid fa-exclamation-triangle has-text-warning" aria-hidden="true"></i>');
                workOrderNumberValidateIconElement.title = 'Invalid Work Order Format';
            }
            renderRepairIds([]);
            return;
        }
        repairIdCountElement.innerHTML = '<span class="icon is-small"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i></span>';
        cityssm.postJSON(`${scannerUrlPrefix}/doGetRepairRecords`, {
            workOrderNumber: lastSearchedWorkOrderNumber
        }, (rawResponseJSON) => {
            const responseJSON = rawResponseJSON;
            repairIdCountElement.textContent = responseJSON.records.length.toString();
            workOrderNumberValidateIconElement.replaceChildren();
            if (responseJSON.records.length === 0) {
                workOrderNumberValidateIconElement.insertAdjacentHTML('beforeend', '<i class="fa-solid fa-question-circle has-text-warning" aria-hidden="true"></i>');
                workOrderNumberValidateIconElement.title = 'Unknown Work Order';
            }
            else {
                workOrderNumberValidateIconElement.insertAdjacentHTML('beforeend', '<i class="fa-solid fa-check has-text-success" aria-hidden="true"></i>');
                workOrderNumberValidateIconElement.title = 'Valid Work Order';
            }
            renderRepairIds(responseJSON.records);
        });
    }
    refreshRepairIdSelect();
    workOrderNumberInputElement.addEventListener('keyup', refreshRepairIdSelect);
    workOrderNumberInputElement.addEventListener('keypress', jumpToItemNumberInput);
    const itemTypeTabElements = document.querySelectorAll('#scanner--itemTypeTabs a');
    const itemDescriptionElement = formElement.querySelector('#scanner--itemDescription');
    const unitPriceElement = formElement.querySelector('#scanner--unitPrice');
    function toggleItemTypeFieldsets() {
        for (const itemTypeTabElement of itemTypeTabElements) {
            const tabIsActive = itemTypeTabElement.closest('li')?.classList.contains('is-active') ??
                false;
            document.querySelector(`#itemTypeTab--${itemTypeTabElement.dataset.itemType ?? ''} fieldset`).disabled = !tabIsActive;
            if (tabIsActive) {
                ;
                document.querySelector('#scanner--itemType').value = itemTypeTabElement.dataset.itemType ?? '';
            }
        }
    }
    toggleItemTypeFieldsets();
    for (const itemTypeTabElement of itemTypeTabElements) {
        itemTypeTabElement.addEventListener('click', toggleItemTypeFieldsets);
    }
    const quantityElement = formElement.querySelector('#scanner--quantity');
    function jumpToQuantityInput(inputEvent) {
        if (inputEvent.key === 'Enter') {
            inputEvent.preventDefault();
            inputEvent.stopPropagation();
            if (itemNumberElement.validity.valid) {
                quantityElement.focus();
                quantityElement.select();
            }
        }
    }
    itemNumberElement.addEventListener('keypress', jumpToQuantityInput);
    let lastSearchedItemNumber = '';
    const itemDescriptionSpanElement = formElement.querySelector('#scanner--itemDescriptionSpan');
    const unitPriceSpanElement = formElement.querySelector('#scanner--unitPriceSpan');
    function refreshItemDescription() {
        const itemNumber = itemNumberElement.value;
        if (itemNumber === '') {
            itemDescriptionSpanElement.textContent = '(No Item Number Entered)';
            unitPriceSpanElement.textContent = '';
            return;
        }
        else if (!itemNumberElement.checkValidity()) {
            itemDescriptionSpanElement.textContent = '(Item Number Invalid)';
            unitPriceSpanElement.textContent = '';
            return;
        }
        else if (itemNumber === lastSearchedItemNumber) {
            return;
        }
        lastSearchedItemNumber = itemNumber;
        cityssm.postJSON(`${scannerUrlPrefix}/doGetItemDescription`, {
            itemNumber
        }, (rawResponseJSON) => {
            const responseJSON = rawResponseJSON;
            itemDescriptionSpanElement.textContent = responseJSON.itemDescription;
            unitPriceSpanElement.textContent =
                responseJSON.unitPrice === undefined
                    ? ''
                    : `$${responseJSON.unitPrice.toFixed(2)}`;
        });
    }
    refreshItemDescription();
    itemNumberElement.addEventListener('keyup', refreshItemDescription);
    const quantityLabelElement = formElement.querySelector('label[for="scanner--quantity"]');
    const quantityMultiplierElement = formElement.querySelector('#scanner--quantityMultiplier');
    const quantityMultiplierToggleElement = formElement.querySelector('#is-toggle-quantity-multiplier');
    const submitButtonElement = formElement.querySelector('button[type="submit"]');
    function renderQuantityMultiplier() {
        if (quantityMultiplierElement.value === '1') {
            quantityLabelElement.textContent = 'Issue Quantity';
            quantityMultiplierToggleElement.innerHTML =
                '<span class="icon"><i class="fa-solid fa-plus" aria-hidden="true"></i></span>';
            submitButtonElement.textContent = 'Issue Item(s)';
        }
        else {
            quantityLabelElement.textContent = 'Return Quantity';
            quantityMultiplierToggleElement.innerHTML =
                '<span class="icon"><i class="fa-solid fa-minus" aria-hidden="true"></i></span>';
            submitButtonElement.textContent = 'Return Item(s)';
        }
    }
    quantityMultiplierToggleElement.addEventListener('click', () => {
        quantityMultiplierElement.value =
            quantityMultiplierElement.value === '1' ? '-1' : '1';
        renderQuantityMultiplier();
    });
    quantityMultiplierElement.value = '1';
    renderQuantityMultiplier();
    function clearFieldAndFocus(event) {
        event.preventDefault();
        const inputElement = event.currentTarget
            .closest('.field')
            ?.querySelector('input, select');
        inputElement.value = '';
        if (inputElement.name === workOrderNumberInputElement.name) {
            refreshRepairIdSelect();
        }
        inputElement.focus();
    }
    const clearButtonElements = formElement.querySelectorAll('button.is-clear-button');
    for (const clearButtonElement of clearButtonElements) {
        clearButtonElement.addEventListener('click', clearFieldAndFocus);
    }
    formElement.addEventListener('submit', (formEvent) => {
        formEvent.preventDefault();
        if (!formElement.checkValidity()) {
            return;
        }
        if (quantityElement.value === '0') {
            quantityElement.focus();
            return;
        }
        cityssm.postJSON(`${scannerUrlPrefix}/doCreateScannerRecord`, formElement, (rawResponseJSON) => {
            const responseJSON = rawResponseJSON;
            if (responseJSON.success) {
                successMessageElement.classList.remove('is-hidden');
                globalThis.setTimeout(hideSuccessMessage, 1000);
                quantityMultiplierElement.value = '1';
                renderQuantityMultiplier();
                quantityElement.value = '1';
                itemNumberSuffixElement.value = '';
                itemDescriptionElement.value = '';
                unitPriceElement.value = '';
                itemTypeTabElements[0].click();
                itemNumberElement.value = '';
                refreshItemDescription();
                itemNumberElement.focus();
                exports.scannerHistory = responseJSON.records;
                globalThis.dispatchEvent(new Event(exports.renderScannerHistoryEventName));
            }
            else {
                bulmaJS.alert({
                    contextualColorName: 'danger',
                    title: 'Error Recording Scan',
                    message: 'Please try again.'
                });
            }
        });
    });
})();
