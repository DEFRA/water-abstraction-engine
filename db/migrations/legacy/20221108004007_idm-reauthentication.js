const tableName = 'reauthentication'

export function up(knex) {
  return knex.schema
    .withSchema('idm')
    .createTable(tableName, (table) => {
      // Primary Key
      table.string('reauthentication_id').primary().notNullable()

      // Data
      table.integer('user_id').notNullable()
      table.date('reference_date').defaultTo(knex.fn.now())
      table.integer('attempts').notNullable().defaultTo(0)

      // Legacy timestamps
      table.timestamp('date_created', { useTz: false }).defaultTo(knex.fn.now())
      table.timestamp('date_updated', { useTz: false }).defaultTo(knex.fn.now())

      // Constraints
      table.unique(['user_id', 'reference_date'], { useConstraint: true })
    })
    .then(() => {
      return knex.raw(`
        CREATE TRIGGER set_date_updated BEFORE UPDATE
        ON idm.${tableName} FOR EACH ROW EXECUTE FUNCTION idm.set_date_updated()
      `)
    })
}

export function down(knex) {
  return knex.schema.withSchema('idm').dropTableIfExists(tableName)
}
