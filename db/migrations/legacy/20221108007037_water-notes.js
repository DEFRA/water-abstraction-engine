const tableName = 'notes'

export function up(knex) {
  return knex.schema
    .withSchema('water')
    .createTable(tableName, (table) => {
      // Primary Key
      table.uuid('note_id').primary().defaultTo(knex.raw('gen_random_uuid()'))

      // Data
      table.string('text').notNullable()
      table.integer('user_id').notNullable()
      table.string('type').notNullable().defaultTo('charge_version')
      table.uuid('type_id')
      table.uuid('licence_id')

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
