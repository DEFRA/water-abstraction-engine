const tableName = 'verification'

export function up(knex) {
  return knex.schema.withSchema('crm').createTable(tableName, (table) => {
    // Primary Key
    table.string('verification_id').primary()

    // Data
    table.string('entity_id')
    table.string('company_entity_id')
    table.string('verification_code').notNullable()
    table.timestamp('date_verified')
    table.string('method').notNullable()
    table.uuid('user_id')

    // Legacy timestamps
    table.timestamp('date_created').notNullable()
    table.timestamp('updated_at').notNullable().defaultTo(knex.fn.now())
  })
}

export function down(knex) {
  return knex.schema.withSchema('crm').dropTableIfExists(tableName).drop
}
