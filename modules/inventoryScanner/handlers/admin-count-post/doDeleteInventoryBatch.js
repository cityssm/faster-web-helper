import deleteInventoryBatch from '../../databaseCount/deleteInventoryBatch.js';
export default function handler(request, response) {
    const success = deleteInventoryBatch(request.body.batchId, request.session.user);
    response.json({ success });
}
