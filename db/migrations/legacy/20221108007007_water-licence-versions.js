const tableName = 'licence_versions'

export function up(knex) {
  return knex.schema
    .withSchema('water')
    .createTable(tableName, (table) => {
      // Primary Key
      table.uuid('licence_version_id').primary().defaultTo(knex.raw('gen_random_uuid()'))

      // Data
      table.uuid('licence_id').notNullable()
      table.string('application_number')
      table.integer('issue').notNullable()
      table.integer('increment').notNullable()
      table.string('status').notNullable()
      table.date('start_date').notNullable()
      table.date('end_date')
      table.date('issue_date')
      table.string('external_id').notNullable().unique()
      table.boolean('is_test').notNullable().defaultTo(false)
      table.uuid('company_id')
      table.uuid('address_id')
      table.text('criticality_code')
      table.text('criticality_description')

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
