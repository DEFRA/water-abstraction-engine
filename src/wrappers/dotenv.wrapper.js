/**
 * Shares the engine's copy of `dotenv` with the apps, so its version only has to be maintained in one place
 *
 * Importing this module does not load anything. Apps call `dotenv.config()` themselves, which loads their own `.env`
 * file (resolved from `process.cwd()`) into `process.env` without overwriting existing environment variables.
 *
 * @module DotenvWrapper
 */

import dotenv from 'dotenv'

export default dotenv
