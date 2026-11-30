import type { DatabaseSync } from 'node:sqlite';
import type { NhtsaVehicle } from '../types.js';
export default function createOrUpdateNhtsaVehicle(nhtsaVehicle: NhtsaVehicle, connectedDatabase: DatabaseSync): boolean;
