// https://eaflood.atlassian.net/browse/WATER-6011
//
// These functions are designed to only set the respective timestamp when the UPDATE/INSERT query omits it. Else
// whatever the query sets the value to takes precedence.
//
// Because the legacy tables didn't use a consistent timestamp convention, we need separate triggers for each schema and
// column.

export function up(knex) {
  return knex.raw(`
    -- crm schema
    CREATE OR REPLACE FUNCTION crm.set_date_updated()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.date_updated IS NOT DISTINCT FROM OLD.date_updated THEN
        NEW.date_updated := NOW();
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    CREATE OR REPLACE FUNCTION crm.set_updated_at()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.updated_at IS NOT DISTINCT FROM OLD.updated_at THEN
        NEW.updated_at := NOW();
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    CREATE OR REPLACE FUNCTION crm.set_modified_at()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.modified_at IS NOT DISTINCT FROM OLD.modified_at THEN
        NEW.modified_at := NOW();
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    CREATE OR REPLACE FUNCTION crm_v2.set_date_updated()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.date_updated IS NOT DISTINCT FROM OLD.date_updated THEN
        NEW.date_updated := NOW();
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    -- idm schema
    CREATE OR REPLACE FUNCTION idm.set_date_updated()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.date_updated IS NOT DISTINCT FROM OLD.date_updated THEN
        NEW.date_updated := NOW();
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    -- water schema
    CREATE OR REPLACE FUNCTION water.set_date_updated()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.date_updated IS NOT DISTINCT FROM OLD.date_updated THEN
        NEW.date_updated := NOW();
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    CREATE OR REPLACE FUNCTION water.set_updated_at()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.updated_at IS NOT DISTINCT FROM OLD.updated_at THEN
        NEW.updated_at := NOW();
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    CREATE OR REPLACE FUNCTION water.set_modified()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.modified IS NOT DISTINCT FROM OLD.modified THEN
        NEW.modified := NOW();
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    -- permit schema
    CREATE OR REPLACE FUNCTION permit.set_updated_at()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.updated_at IS NOT DISTINCT FROM OLD.updated_at THEN
        NEW.updated_at := NOW();
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    -- returns schema
    CREATE OR REPLACE FUNCTION returns.set_date_updated()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.date_updated IS NOT DISTINCT FROM OLD.date_updated THEN
        NEW.date_updated := NOW();
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;

    CREATE OR REPLACE FUNCTION returns.set_updated_at()
    RETURNS TRIGGER AS $$
    BEGIN
      IF NEW.updated_at IS NOT DISTINCT FROM OLD.updated_at THEN
        NEW.updated_at := NOW();
      END IF;
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;
  `)
}

export function down(knex) {
  return knex.raw(`
    -- Old function we no longer use
    DROP FUNCTION IF EXISTS update_timestamp() CASCADE;

    -- crm schema
    DROP FUNCTION IF EXISTS crm.set_date_updated();
    DROP FUNCTION IF EXISTS crm.set_updated_at();
    DROP FUNCTION IF EXISTS crm.set_modified_at();

    -- crm_v2 schema
    DROP FUNCTION IF EXISTS crm_v2.set_date_updated();

    -- idm schema
    DROP FUNCTION IF EXISTS idm.set_date_updated();

    -- water schema
    DROP FUNCTION IF EXISTS water.set_date_updated();
    DROP FUNCTION IF EXISTS water.set_updated_at();
    DROP FUNCTION IF EXISTS water.set_modified();

    -- permit schema
    DROP FUNCTION IF EXISTS permit.set_updated_at();

    -- returns schema
    DROP FUNCTION IF EXISTS returns.set_date_updated();
    DROP FUNCTION IF EXISTS returns.set_updated_at();
  `)
}
