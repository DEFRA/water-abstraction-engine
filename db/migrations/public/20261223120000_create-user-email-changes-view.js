const viewName = 'user_email_changes'

export function up(knex) {
  return knex.schema.createView(viewName, (view) => {
    // NOTE: We have commented out unused columns from the source table
    view.as(
      knex('email_change').withSchema('idm').select([
        'email_change_id AS id',
        'user_id',
        'reference_date',
        'new_email_address',
        'security_code',
        // 'attempts',
        'security_code_attempts',
        'date_verified AS verified_at',
        'date_created AS created_at',
        'date_updated AS updated_at'
      ])
    )
  })
}

export function down(knex) {
  return knex.schema.dropViewIfExists(viewName)
}
