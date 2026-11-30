import type { DatabaseSync as sqlite } from 'node:sqlite';
import type { NhtsaVehicle } from '../types.js';
export default function createOrUpdateNhtsaVehicle(nhtsaVehicle: NhtsaVehicle, connectedDatabase: sqlite): boolean;
