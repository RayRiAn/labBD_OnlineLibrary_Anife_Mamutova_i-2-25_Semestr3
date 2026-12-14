-- Apply to the existing PostgreSQL database with psql and ON_ERROR_STOP enabled.
BEGIN;

LOCK TABLE "список_цен" IN SHARE ROW EXCLUSIVE MODE;

DO $migration$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = '"список_цен"'::regclass
      AND confrelid = '"книги"'::regclass
      AND contype = 'f'
      AND convalidated
      AND confdeltype = 'r'
      AND conkey = ARRAY[(
        SELECT attnum FROM pg_attribute
        WHERE attrelid = '"список_цен"'::regclass AND attname = 'id_книги'
      )]
      AND confkey = ARRAY[(
        SELECT attnum FROM pg_attribute
        WHERE attrelid = '"книги"'::regclass AND attname = 'id_книги'
      )]
  ) THEN
    ALTER TABLE "список_цен"
      ADD CONSTRAINT price_list_book_fk
      FOREIGN KEY ("id_книги") REFERENCES "книги" ("id_книги")
      ON UPDATE CASCADE ON DELETE RESTRICT;
  END IF;
END;
$migration$;

COMMIT;
