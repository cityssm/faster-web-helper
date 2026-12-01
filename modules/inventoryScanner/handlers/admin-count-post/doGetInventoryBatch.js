import getInventoryBatch from '../../databaseCount/getInventoryBatch.js';
export default function handler(request, response) {
    const batch = getInventoryBatch(request.body.batchId, request.body);
    response.json({ batch });
}
