import { DatabaseSync } from 'node:sqlite'

import { getUserSettings } from './getUserSettings.js'
import { databasePath } from './helpers.userDatabase.js'

export function getUsers(): FasterWebHelperSessionUser[] {
  const database = new DatabaseSync(databasePath, {
    readOnly: true
  })

  const users = database
    .prepare(
      /* sql */ `select userName, fasterWebUserName, emailAddress, userKeyGuid
        from Users
        where recordDelete_timeMillis is null
        order by userName`
    )
    .all() as unknown as FasterWebHelperSessionUser[]

  for (const user of users) {
    user.settings = getUserSettings(user.userName, database)
  }

  database.close()

  return users
}
