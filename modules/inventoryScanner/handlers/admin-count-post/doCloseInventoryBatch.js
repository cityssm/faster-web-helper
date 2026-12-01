import closeInventoryBatch from '../../databaseCount/closeInventoryBatch.js';
import getInventoryBatch from '../../databaseCount/getInventoryBatch.js';
export default function handler(request, response) {
    const success = closeInventoryBatch(request.body.batchId, request.session.user);
    const batch = getInventoryBatch(request.body.batchId, request.body);
    response.json({ batch, success });
}
