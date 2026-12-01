"use strict";
;
(() => {
    let scannerKey = globalThis.localStorage.getItem('scannerKey');
    if (scannerKey === null) {
        scannerKey = Math.random().toString(36).slice(2, 10).toUpperCase();
        globalThis.localStorage.setItem('scannerKey', scannerKey);
    }
    ;
    document.querySelector('#scanner--scannerKey').value =
        scannerKey;
    document.querySelector('#about--scannerKey').textContent =
        scannerKey;
})();
