const tableName = 'verification_documents'

export function up(knex) {
  return knex.schema
    .withSchema('crm')
    .createTable(tableName, (table) => {
      // Data
      table.string('verification_id').notNullable()
      table.string('document_id').notNullable()

      // Primary Key
      table.primary(['verification_id', 'document_id'])

      // Legacy timestamps
      table.timestamp('updated_at').notNullable().defaultTo(knex.fn.now())
    })
    .then(() => {
      return knex.raw(`
        CREATE TRIGGER set_updated_at BEFORE UPDATE
        ON crm.${tableName} FOR EACH ROW EXECUTE FUNCTION crm.set_updated_at()
      `)
    })
}

export function down(knex) {
  return knex.schema.withSchema('crm').dropTableIfExists(tableName).drop
}
