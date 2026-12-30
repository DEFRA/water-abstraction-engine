const tableName = 'roles'

export function up(knex) {
  return knex.schema
    .withSchema('crm_v2')
    .createTable(tableName, (table) => {
      // Primary Key
      table.uuid('role_id').primary().defaultTo(knex.raw('gen_random_uuid()'))

      // Data
      table.string('name').notNullable()
      table.string('label')

      // Legacy timestamps
      table.timestamp('date_created').notNullable().defaultTo(knex.fn.now())
      table.timestamp('date_updated').notNullable().defaultTo(knex.fn.now())
    })
    .then(() => {
      return knex.raw(`
        CREATE TRIGGER set_date_updated BEFORE UPDATE
        ON crm_v2.${tableName} FOR EACH ROW EXECUTE FUNCTION crm_v2.set_date_updated()
      `)
    })
}

export function down(knex) {
  return knex.schema.withSchema('crm_v2').dropTableIfExists(tableName)
}
