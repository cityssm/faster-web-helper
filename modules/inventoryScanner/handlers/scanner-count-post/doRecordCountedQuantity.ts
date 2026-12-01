import type { Request, Response } from 'express'

import createOrUpdateInventoryBatchItem, { type InventoryBatchItemForm } from '../../databaseCount/createOrUpdateInventoryBatchItem.js'

export default function handler(
  request: Request<unknown, unknown, InventoryBatchItemForm>,
  response: Response
): void {
  const result = createOrUpdateInventoryBatchItem(request.body)

  response.json(result)
}
