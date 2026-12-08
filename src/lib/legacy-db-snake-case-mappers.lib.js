/**
 * General helper methods
 * @module LegacyDbSnakeCaseMappersLib
 */

import { knexSnakeCaseMappers } from 'objection'

const LEGACY_SCHEMA_NAME = 'crm_v2'

/**
 * Return an object containing Knex postProcessResponse() and wrapIdentifier() hooks used in Db query and result parsing
 *
 * The standard problem with a JavaScript app talking to a DB is the convention for SQL is to use snake_case for field
 * names and in Javascript it's camelCase. When dealing with results or sending data to the DB, in code you want to use
 * camelCase. But the db needs to see snake_case.
 *
 * Both Objection.js and Knex have solutions for this; generally referred to as 'snake case mappers'.
 * `knexfile.application.js` has more details on this.
 *
 * But we have had to customise the out-of-the-box solution because of naming choices made by the previous delivery team
 * in the legacy DB. Specifically, using 'crm_v2' for a schema name. The out-of-the-box solution has an option,
 * `underscoreBeforeDigits`, for dealing with property names like `addressLine1`. Without it the DB would be sent
 * `address_line1`.
 *
 * So, we have to have this set. But that breaks the schema name parsing. `crmV2` becomes `crm_v_2`. We cannot think of
 * a way to express it in the code which will make the out-of-the-box solution work. SO, instead we have had to create
 * our own legacyDbSnakeCaseMappers().
 *
 * It simply looks for the value 'crm_v2' and when seen, returns it as is without any formatting. For everything else,
 * it passes control to the out-of-the-box solution.
 *
 * > Objection v4 no longer allows deep imports of its internal helpers (`camelCase()`, `snakeCase()`, etc), so we wrap
 * > the hooks returned by its public `knexSnakeCaseMappers()` instead.
 *
 * @param {object} opt - Object containing options used by
 * {@link https://vincit.github.io/objection.js/api/objection/#knexsnakecasemappers|knexsnakecasemappers()}
 *
 * @returns object containing Knex postProcessResponse() and wrapIdentifier() hooks
 */
export function legacyDbSnakeCaseMappers(opt = {}) {
  const mappers = knexSnakeCaseMappers(opt)

  return {
    postProcessResponse: (result) => {
      if (Array.isArray(result)) {
        return result.map((row) => {
          return _legacyParseRow(row, mappers)
        })
      }

      return _legacyParseRow(result, mappers)
    },
    wrapIdentifier: (identifier, origWrap) => {
      if (identifier === LEGACY_SCHEMA_NAME) {
        return origWrap(identifier)
      }

      return mappers.wrapIdentifier(identifier, origWrap)
    }
  }
}

function _legacyParseRow(row, mappers) {
  if (!row || typeof row !== 'object' || !Object.hasOwn(row, LEGACY_SCHEMA_NAME)) {
    return mappers.postProcessResponse(row)
  }

  const { [LEGACY_SCHEMA_NAME]: legacyValue, ...rest } = row

  return { ...mappers.postProcessResponse(rest), [LEGACY_SCHEMA_NAME]: legacyValue }
}
