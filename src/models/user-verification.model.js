/**
 * Model for user_verifications (crm.verification)
 * @module UserVerificationModel
 */

import { Model } from 'objection'

import BaseModel from './base.model.js'
import LicenceDocumentHeaderModel from './licence-document-header.model.js'
import LicenceEntityModel from './licence-entity.model.js'
import UserModel from './user.model.js'

/**
 * Represents an instance of a user verification record
 *
 * For reference, the user verification record is related to functionality that was added when the service was first
 * built. It sits in the old `crm` schema and was not migrated to `crm_v2` as part of the previous team's efforts to
 * replace the old legacy CRM setup.
 *
 * It is used to capture the verification of a user for a group of licences. This is part of the process of claiming a
 * licence, which allows a user to be associated with a licence and so manage it.
 *
 * Once the verification process is complete the licence_document_header record will be linked to the "company" entity
 * (licence_entity) so this verification record is not needed to manage the licence, but is solely used to manage the
 * verification process.
 */
export default class UserVerificationModel extends BaseModel {
  static get tableName() {
    return 'userVerifications'
  }

  static get relationMappings() {
    return {
      // The "company" entity (just a notional group of licences) that the user is claiming the licences for
      companyEntity: {
        join: {
          from: 'userVerifications.companyEntityId',
          to: 'licenceEntities.id'
        },
        modelClass: LicenceEntityModel,
        relation: Model.BelongsToOneRelation
      },
      // The group of licences being claimed
      licenceDocumentHeaders: {
        join: {
          from: 'userVerifications.id',
          through: {
            from: 'userVerificationDocuments.userVerificationId',
            to: 'userVerificationDocuments.licenceDocumentHeaderId'
          },
          to: 'licenceDocumentHeaders.id'
        },
        modelClass: LicenceDocumentHeaderModel,
        relation: Model.ManyToManyRelation
      },
      // The "individual" entity (the registered user) that is claiming the licence
      licenceEntity: {
        join: {
          from: 'userVerifications.licenceEntityId',
          to: 'licenceEntities.id'
        },
        modelClass: LicenceEntityModel,
        relation: Model.BelongsToOneRelation
      },
      // The user that is claiming the licences
      user: {
        join: {
          from: 'userVerifications.userId',
          to: 'users.id'
        },
        modelClass: UserModel,
        relation: Model.BelongsToOneRelation
      }
    }
  }
}
