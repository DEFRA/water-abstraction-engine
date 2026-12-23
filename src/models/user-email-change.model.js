/**
 * Model for user_email_changes (idm.email_change)
 * @module UserEmailChangeModel
 */

import { Model } from 'objection'

import BaseModel from './base.model.js'
import UserModel from './user.model.js'

/**
 * Represents an instance of a user email change record
 *
 * When an external user asks to change their email address, a security code is sent to the new address. The user has to
 * enter the code before their email address is changed.
 *
 * This record holds the `newEmailAddress`, the `securityCode` and when the change was verified (`verifiedAt`). It also
 * holds how many times the user has entered a code (`securityCodeAttempts`).
 *
 * The legacy table only allows one record per user, per `referenceDate`, which defaults to today. Records with a `null`
 * `referenceDate` are not restricted.
 */
export default class UserEmailChangeModel extends BaseModel {
  static get tableName() {
    return 'userEmailChanges'
  }

  static get relationMappings() {
    return {
      user: {
        join: {
          from: 'userEmailChanges.userId',
          to: 'users.userId'
        },
        modelClass: UserModel,
        relation: Model.BelongsToOneRelation
      }
    }
  }
}
