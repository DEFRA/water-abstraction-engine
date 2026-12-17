/**
 * Model for user_reauthentications (idm.reauthentication)
 * @module UserReauthenticationModel
 */

import { Model } from 'objection'

import BaseModel from './base.model.js'
import UserModel from './user.model.js'

/**
 * Represents an instance of a user reauthentication record
 *
 * Some journeys, for example, changing a password, ask a signed in user to confirm their password before they can
 * continue. This record holds the number of `attempts` a user has made on a given day (`referenceDate`). It is used to
 * stop the user trying again until the next day when they have made too many.
 *
 * There is only one record per user, per day.
 */
export default class UserReauthenticationModel extends BaseModel {
  static get tableName() {
    return 'userReauthentications'
  }

  static get relationMappings() {
    return {
      user: {
        join: {
          from: 'userReauthentications.userId',
          to: 'users.userId'
        },
        modelClass: UserModel,
        relation: Model.BelongsToOneRelation
      }
    }
  }
}
