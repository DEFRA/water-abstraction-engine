/**
 * Shares the engine's copy of `postcode-validator` with the apps, so the engine and the apps all use the same instance
 *
 * @module PostcodeValidatorWrapper
 */

import { postcodeValidator } from 'postcode-validator'

export default postcodeValidator
