import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// El aviso sanitario del pie de página pasa a ser opcional y se retira del sitio.
// Puede volver a escribirse desde el panel (Configuración del sitio).
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_locales" ALTER COLUMN "sanitary_notice" DROP NOT NULL;
   UPDATE "site_settings_locales" SET "sanitary_notice" = NULL;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   UPDATE "site_settings_locales" SET "sanitary_notice" = '' WHERE "sanitary_notice" IS NULL;
   ALTER TABLE "site_settings_locales" ALTER COLUMN "sanitary_notice" SET NOT NULL;`)
}
