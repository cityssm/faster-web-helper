import type { Request, Response } from 'express'

import deleteScannerRecord from '../../databaseIssue/deleteScannerRecord.js'
import getScannerRecords from '../../databaseIssue/getScannerRecords.js'

interface DoDeleteScannerRecordForm {
  recordId: string
  scannerKey: string
}

export default function handler(
  request: Request<unknown, unknown, DoDeleteScannerRecordForm>,
  response: Response
): void {
  const success = deleteScannerRecord(
    request.body.recordId,
    undefined,
    request.body.scannerKey
  )

  const records = getScannerRecords({
    scannerKey: request.body.scannerKey
  })

  response.json({ success, records })
}
