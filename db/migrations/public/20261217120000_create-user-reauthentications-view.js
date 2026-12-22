const viewName = 'user_reauthentications'

export function up(knex) {
  return knex.schema.createView(viewName, (view) => {
    view.as(
      knex('reauthentication')
        .withSchema('idm')
        .select([
          'reauthentication_id AS id',
          'user_id',
          'reference_date',
          'attempts',
          'date_created AS created_at',
          'date_updated AS updated_at'
        ])
    )
  })
}

export function down(knex) {
  return knex.schema.dropViewIfExists(viewName)
}
