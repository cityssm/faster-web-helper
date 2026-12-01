import { getIntegrityCheckerDatabaseConnection } from './helpers.database.js';
export default function getFasterAssetVinsToCheck() {
    const database = getIntegrityCheckerDatabaseConnection(true);
    const result = database
        .prepare(`select vinSerial, year from FasterAssets
        where vinSerialIsValid = 1
        and vinSerial not in (select vin from NhtsaVehicles)`)
        .all();
    database.close();
    return result;
}
