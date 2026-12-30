const tableName = 'return_versions'

export function up(knex) {
  return knex.schema
    .withSchema('water')
    .createTable(tableName, (table) => {
      // Primary Key
      table.uuid('return_version_id').primary().defaultTo(knex.raw('gen_random_uuid()'))

      // Data
      table.uuid('licence_id').notNullable()
      table.integer('version_number').notNullable()
      table.date('start_date').notNullable()
      table.date('end_date')
      table.string('status').notNullable()
      table.string('external_id')
      table.text('reason')
      table.boolean('multiple_upload').notNullable().defaultTo(false)
      table.boolean('quarterly_returns').notNullable().defaultTo(false)
      table.text('notes')
      table.integer('created_by')

      // Legacy timestamps
      table.timestamp('date_created', { useTz: false }).notNullable().defaultTo(knex.fn.now())
      table.timestamp('date_updated', { useTz: false }).notNullable().defaultTo(knex.fn.now())

      // Constraints
      table.unique(['external_id'], { useConstraint: true })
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
