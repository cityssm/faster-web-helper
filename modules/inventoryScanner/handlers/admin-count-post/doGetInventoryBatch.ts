import type { Request, Response } from 'express'

import getInventoryBatch from '../../databaseCount/getInventoryBatch.js'
import type { GetInventoryBatchItemsFilters } from '../../databaseCount/getInventoryBatchItems.js'

export default function handler(
  request: Request<
    unknown,
    unknown,
    GetInventoryBatchItemsFilters & { batchId: number }
  >,
  response: Response
): void {
  const batch = getInventoryBatch(request.body.batchId, request.body)
  response.json({ batch })
}
