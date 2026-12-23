// Test framework
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

// Test helpers
import UserEmailChangeHelper from '../support/helpers/user-email-change.helper.js'
import UserHelper from '../support/helpers/user.helper.js'
import UserModel from '../../src/models/user.model.js'

// Thing under test
import UserEmailChangeModel from '../../src/models/user-email-change.model.js'

describe('User Email Change model', () => {
  let testRecord
  let testUser

  beforeAll(async () => {
    testUser = UserHelper.select()

    testRecord = await UserEmailChangeHelper.add({ userId: testUser.userId })
  })

  afterAll(async () => {
    await testRecord.$query().delete()
  })

  describe('Basic query', () => {
    it('can successfully run a basic query', async () => {
      const result = await UserEmailChangeModel.query().findById(testRecord.id)

      expect(result).toBeInstanceOf(UserEmailChangeModel)
      expect(result.id).toEqual(testRecord.id)
    })
  })

  describe('Relationships', () => {
    describe('when linking to user', () => {
      it('can successfully run a related query', async () => {
        const query = await UserEmailChangeModel.query().innerJoinRelated('user')

        expect(query).toBeDefined()
      })

      it('can eager load the user', async () => {
        const result = await UserEmailChangeModel.query().findById(testRecord.id).withGraphFetched('user')

        expect(result).toBeInstanceOf(UserEmailChangeModel)
        expect(result.id).toEqual(testRecord.id)

        expect(result.user).toBeInstanceOf(UserModel)
        expect(result.user).toMatchObject({ ...testUser, password: expect.any(String) })
      })
    })
  })
})
