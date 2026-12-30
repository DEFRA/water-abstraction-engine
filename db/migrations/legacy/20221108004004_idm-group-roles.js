const tableName = 'group_roles'

export function up(knex) {
  return knex.schema
    .withSchema('idm')
    .createTable(tableName, (table) => {
      // Primary Key
      table.string('group_role_id').primary().defaultTo(knex.raw('gen_random_uuid()'))

      // Data
      table.string('group_id').notNullable()
      table.string('role_id').notNullable()

      // Legacy timestamps
      table.timestamp('date_created', { useTz: false }).notNullable().defaultTo(knex.fn.now())
      table.timestamp('date_updated', { useTz: false }).notNullable().defaultTo(knex.fn.now())

      // Constraints
      table.unique(['group_id', 'role_id'], { useConstraint: true })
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
