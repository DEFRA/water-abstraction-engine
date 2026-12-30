const tableName = 'licence_agreements'

export function up(knex) {
  return knex.schema
    .withSchema('water')
    .createTable(tableName, (table) => {
      // Primary Key
      table.uuid('licence_agreement_id').primary().defaultTo(knex.raw('gen_random_uuid()'))

      // Data
      table.uuid('financial_agreement_type_id').notNullable()
      table.string('licence_ref').notNullable()
      table.date('start_date').notNullable()
      table.date('end_date')
      table.date('date_signed')
      table.date('date_deleted')
      table.string('source').notNullable().default('wrls')
      table.boolean('is_test').notNullable().default(false)

      // Legacy timestamps
      table.timestamp('date_created', { useTz: false }).notNullable().defaultTo(knex.fn.now())
      table.timestamp('date_updated', { useTz: false }).notNullable().defaultTo(knex.fn.now())
    })
    .then(() => {
      return knex.raw(`
        CREATE TRIGGER set_date_updated BEFORE UPDATE
        ON water.${tableName} FOR EACH ROW EXECUTE FUNCTION water.set_date_updated()
      `)
    })
}

export function down(knex) {
  return knex.schema.withSchema('water').dropTableIfExists(tableName)
}
