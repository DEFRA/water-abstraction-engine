const tableName = 'licence_supplementary_years'

export function up(knex) {
  return knex.schema
    .withSchema('water')
    .createTable(tableName, (table) => {
      // Primary Key
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'))

      // Data
      table.uuid('licence_id').notNullable()
      table.uuid('bill_run_id')
      table.integer('financial_year_end').notNullable()
      table.boolean('two_part_tariff')

      // Timestamps
      table.timestamp('created_at', { useTz: false }).notNullable().defaultTo(knex.fn.now())
      table.timestamp('updated_at', { useTz: false }).notNullable().defaultTo(knex.fn.now())
    })
    .then(() => {
      return knex.raw(`
        CREATE TRIGGER set_updated_at BEFORE UPDATE
        ON water.${tableName} FOR EACH ROW EXECUTE FUNCTION water.set_updated_at()
      `)
    })
}

export function down(knex) {
  return knex.schema.withSchema('water').dropTableIfExists(tableName)
}
