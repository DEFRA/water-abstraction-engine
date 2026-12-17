// Test framework
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

// Test helpers
import UserHelper from '../support/helpers/user.helper.js'
import UserModel from '../../src/models/user.model.js'
import UserReauthenticationHelper from '../support/helpers/user-reauthentication.helper.js'

// Thing under test
import UserReauthenticationModel from '../../src/models/user-reauthentication.model.js'

describe('User Reauthentication model', () => {
  let testRecord
  let testUser

  beforeAll(async () => {
    testUser = UserHelper.select()

    testRecord = await UserReauthenticationHelper.add({ userId: testUser.userId })
  })

  afterAll(async () => {
    await testRecord.$query().delete()
  })

  describe('Basic query', () => {
    it('can successfully run a basic query', async () => {
      const result = await UserReauthenticationModel.query().findById(testRecord.id)

      expect(result).toBeInstanceOf(UserReauthenticationModel)
      expect(result.id).toEqual(testRecord.id)
    })
  })

  describe('Relationships', () => {
    describe('when linking to user', () => {
      it('can successfully run a related query', async () => {
        const query = await UserReauthenticationModel.query().innerJoinRelated('user')

        expect(query).toBeDefined()
      })

      it('can eager load the user', async () => {
        const result = await UserReauthenticationModel.query().findById(testRecord.id).withGraphFetched('user')

        expect(result).toBeInstanceOf(UserReauthenticationModel)
        expect(result.id).toEqual(testRecord.id)

        expect(result.user).toBeInstanceOf(UserModel)
        expect(result.user).toMatchObject({ ...testUser, password: expect.any(String) })
      })
    })
  })
})
