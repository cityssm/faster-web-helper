import getInventoryBatch from '../../databaseCount/getInventoryBatch.js';
import reopenInventoryBatch from '../../databaseCount/reopenInventoryBatch.js';
export default function handler(request, response) {
    const result = reopenInventoryBatch(request.body.batchId, request.session.user);
    const batch = getInventoryBatch(request.body.batchId, request.body);
    response.json({ batch, message: result.message, success: result.success });
}
