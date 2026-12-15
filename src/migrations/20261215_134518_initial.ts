import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_info_requests_status" AS ENUM('new', 'in-progress', 'closed');
  CREATE TYPE "public"."enum_info_requests_interest_type" AS ENUM('physician', 'institution', 'distributor', 'researcher', 'investor', 'public', 'media');
  CREATE TYPE "public"."enum_developments_form" AS ENUM('hydrogel', 'ovule', 'membrane', 'nebulizer', 'ointment', 'rinse');
  CREATE TYPE "public"."enum_developments_stage" AS ENUM('basic', 'preclinical', 'registration', 'available');
  CREATE TYPE "public"."enum_developments_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__developments_v_version_form" AS ENUM('hydrogel', 'ovule', 'membrane', 'nebulizer', 'ointment', 'rinse');
  CREATE TYPE "public"."enum__developments_v_version_stage" AS ENUM('basic', 'preclinical', 'registration', 'available');
  CREATE TYPE "public"."enum__developments_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__developments_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_findings_area" AS ENUM('oncology', 'antimicrobial', 'safety', 'general');
  CREATE TYPE "public"."enum_findings_model" AS ENUM('in-vitro', 'murine', 'other');
  CREATE TYPE "public"."enum_findings_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__findings_v_version_area" AS ENUM('oncology', 'antimicrobial', 'safety', 'general');
  CREATE TYPE "public"."enum__findings_v_version_model" AS ENUM('in-vitro', 'murine', 'other');
  CREATE TYPE "public"."enum__findings_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__findings_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_publications_area" AS ENUM('oncology', 'antimicrobial', 'safety', 'general');
  CREATE TYPE "public"."enum_publications_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__publications_v_version_area" AS ENUM('oncology', 'antimicrobial', 'safety', 'general');
  CREATE TYPE "public"."enum__publications_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__publications_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_posts_category" AS ENUM('awards', 'conferences', 'research', 'company');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_category" AS ENUM('awards', 'conferences', 'research', 'company');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('es', 'en');
  CREATE TYPE "public"."enum_partners_type" AS ENUM('academic', 'distributor', 'institution');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_home_nano_points_icon" AS ENUM('target', 'drop', 'atom', 'shield', 'layers');
  CREATE TABLE "info_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"folio" varchar,
  	"status" "enum_info_requests_status" DEFAULT 'new' NOT NULL,
  	"internal_notes" varchar,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"organization" varchar,
  	"interest_type" "enum_info_requests_interest_type" NOT NULL,
  	"development_id" integer,
  	"message" varchar NOT NULL,
  	"privacy_consent" boolean DEFAULT false NOT NULL,
  	"locale" varchar,
  	"source" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "developments_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "developments_specs_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "developments" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"order" numeric DEFAULT 0,
  	"form" "enum_developments_form",
  	"stage" "enum_developments_stage" DEFAULT 'registration',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_developments_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "developments_locales" (
  	"name" varchar,
  	"indication" varchar,
  	"tagline" varchar,
  	"summary" varchar,
  	"description" varchar,
  	"regulatory_status" varchar DEFAULT 'Registro sanitario en trámite',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "developments_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"publications_id" integer,
  	"findings_id" integer
  );
  
  CREATE TABLE "_developments_v_version_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_developments_v_version_specs_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_developments_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_order" numeric DEFAULT 0,
  	"version_form" "enum__developments_v_version_form",
  	"version_stage" "enum__developments_v_version_stage" DEFAULT 'registration',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__developments_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__developments_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_developments_v_locales" (
  	"version_name" varchar,
  	"version_indication" varchar,
  	"version_tagline" varchar,
  	"version_summary" varchar,
  	"version_description" varchar,
  	"version_regulatory_status" varchar DEFAULT 'Registro sanitario en trámite',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_developments_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"publications_id" integer,
  	"findings_id" integer
  );
  
  CREATE TABLE "findings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"area" "enum_findings_area",
  	"model" "enum_findings_model",
  	"year" numeric,
  	"publication_id" integer,
  	"featured" boolean DEFAULT true,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_findings_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "findings_locales" (
  	"title" varchar,
  	"cell_line" varchar,
  	"value" varchar,
  	"value_suffix" varchar,
  	"description" varchar,
  	"citation_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_findings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_area" "enum__findings_v_version_area",
  	"version_model" "enum__findings_v_version_model",
  	"version_year" numeric,
  	"version_publication_id" integer,
  	"version_featured" boolean DEFAULT true,
  	"version_order" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__findings_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__findings_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_findings_v_locales" (
  	"version_title" varchar,
  	"version_cell_line" varchar,
  	"version_value" varchar,
  	"version_value_suffix" varchar,
  	"version_description" varchar,
  	"version_citation_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "publications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"year" numeric,
  	"area" "enum_publications_area",
  	"cancer_type" varchar,
  	"authors" varchar,
  	"journal" varchar,
  	"doi" varchar,
  	"pubmed_id" varchar,
  	"url" varchar,
  	"license" varchar,
  	"can_host_pdf" boolean DEFAULT false,
  	"pdf_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_publications_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "publications_locales" (
  	"summary" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_publications_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_year" numeric,
  	"version_area" "enum__publications_v_version_area",
  	"version_cancer_type" varchar,
  	"version_authors" varchar,
  	"version_journal" varchar,
  	"version_doi" varchar,
  	"version_pubmed_id" varchar,
  	"version_url" varchar,
  	"version_license" varchar,
  	"version_can_host_pdf" boolean DEFAULT false,
  	"version_pdf_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__publications_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__publications_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_publications_v_locales" (
  	"version_summary" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "team" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"degree" varchar,
  	"photo_id" integer,
  	"orcid" varchar,
  	"scholar" varchar,
  	"order" numeric DEFAULT 0,
  	"pending" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "team_locales" (
  	"position" varchar NOT NULL,
  	"bio" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"published_at" timestamp(3) with time zone,
  	"category" "enum_posts_category",
  	"image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_category" "enum__posts_v_version_category",
  	"version_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__posts_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "faqs_locales" (
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"category" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "partners" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer,
  	"url" varchar,
  	"type" "enum_partners_type",
  	"logo_use_authorized" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"credits" varchar,
  	"image_consent" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" "enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"info_requests_id" integer,
  	"developments_id" integer,
  	"findings_id" integer,
  	"publications_id" integer,
  	"team_id" integer,
  	"posts_id" integer,
  	"faqs_id" integer,
  	"partners_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "home_stats_locales" (
  	"suffix" varchar,
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_nano_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_home_nano_points_icon" DEFAULT 'target'
  );
  
  CREATE TABLE "home_nano_points_locales" (
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "home_areas_locales" (
  	"badge" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar NOT NULL
  );
  
  CREATE TABLE "home_timeline_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"nano_image_id" integer,
  	"nano_bubble_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_locales" (
  	"hero_badge" varchar,
  	"hero_title" varchar NOT NULL,
  	"hero_highlight" varchar,
  	"hero_title_end" varchar,
  	"hero_lead" varchar,
  	"nano_eyebrow" varchar,
  	"nano_title" varchar,
  	"nano_lead" varchar,
  	"areas_title" varchar,
  	"timeline_title" varchar,
  	"team_title" varchar,
  	"team_lead" varchar,
  	"cta_title" varchar,
  	"cta_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "home_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "site_settings_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"network" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar,
  	"whatsapp" varchar,
  	"map_embed_url" varchar,
  	"notification_email" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_locales" (
  	"response_time" varchar,
  	"address" varchar,
  	"sanitary_notice" varchar NOT NULL,
  	"research_disclaimer" varchar NOT NULL,
  	"development_disclaimer" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "legal" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "legal_locales" (
  	"privacy_notice" varchar,
  	"terms" varchar,
  	"sanitary_page" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "info_requests" ADD CONSTRAINT "info_requests_development_id_developments_id_fk" FOREIGN KEY ("development_id") REFERENCES "public"."developments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "developments_specs" ADD CONSTRAINT "developments_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."developments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "developments_specs_locales" ADD CONSTRAINT "developments_specs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."developments_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "developments_locales" ADD CONSTRAINT "developments_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."developments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "developments_rels" ADD CONSTRAINT "developments_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."developments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "developments_rels" ADD CONSTRAINT "developments_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "developments_rels" ADD CONSTRAINT "developments_rels_publications_fk" FOREIGN KEY ("publications_id") REFERENCES "public"."publications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "developments_rels" ADD CONSTRAINT "developments_rels_findings_fk" FOREIGN KEY ("findings_id") REFERENCES "public"."findings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_developments_v_version_specs" ADD CONSTRAINT "_developments_v_version_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_developments_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_developments_v_version_specs_locales" ADD CONSTRAINT "_developments_v_version_specs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_developments_v_version_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_developments_v" ADD CONSTRAINT "_developments_v_parent_id_developments_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."developments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_developments_v_locales" ADD CONSTRAINT "_developments_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_developments_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_developments_v_rels" ADD CONSTRAINT "_developments_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_developments_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_developments_v_rels" ADD CONSTRAINT "_developments_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_developments_v_rels" ADD CONSTRAINT "_developments_v_rels_publications_fk" FOREIGN KEY ("publications_id") REFERENCES "public"."publications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_developments_v_rels" ADD CONSTRAINT "_developments_v_rels_findings_fk" FOREIGN KEY ("findings_id") REFERENCES "public"."findings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "findings" ADD CONSTRAINT "findings_publication_id_publications_id_fk" FOREIGN KEY ("publication_id") REFERENCES "public"."publications"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "findings_locales" ADD CONSTRAINT "findings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."findings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_findings_v" ADD CONSTRAINT "_findings_v_parent_id_findings_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."findings"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_findings_v" ADD CONSTRAINT "_findings_v_version_publication_id_publications_id_fk" FOREIGN KEY ("version_publication_id") REFERENCES "public"."publications"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_findings_v_locales" ADD CONSTRAINT "_findings_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_findings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "publications" ADD CONSTRAINT "publications_pdf_id_media_id_fk" FOREIGN KEY ("pdf_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "publications_locales" ADD CONSTRAINT "publications_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."publications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_publications_v" ADD CONSTRAINT "_publications_v_parent_id_publications_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."publications"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_publications_v" ADD CONSTRAINT "_publications_v_version_pdf_id_media_id_fk" FOREIGN KEY ("version_pdf_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_publications_v_locales" ADD CONSTRAINT "_publications_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_publications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team" ADD CONSTRAINT "team_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_locales" ADD CONSTRAINT "team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_locales" ADD CONSTRAINT "faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "partners" ADD CONSTRAINT "partners_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_info_requests_fk" FOREIGN KEY ("info_requests_id") REFERENCES "public"."info_requests"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_developments_fk" FOREIGN KEY ("developments_id") REFERENCES "public"."developments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_findings_fk" FOREIGN KEY ("findings_id") REFERENCES "public"."findings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_publications_fk" FOREIGN KEY ("publications_id") REFERENCES "public"."publications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_stats" ADD CONSTRAINT "home_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_stats_locales" ADD CONSTRAINT "home_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_nano_points" ADD CONSTRAINT "home_nano_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_nano_points_locales" ADD CONSTRAINT "home_nano_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_nano_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_areas" ADD CONSTRAINT "home_areas_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_areas" ADD CONSTRAINT "home_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_areas_locales" ADD CONSTRAINT "home_areas_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_timeline" ADD CONSTRAINT "home_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_timeline_locales" ADD CONSTRAINT "home_timeline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_nano_image_id_media_id_fk" FOREIGN KEY ("nano_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_nano_bubble_id_media_id_fk" FOREIGN KEY ("nano_bubble_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_locales" ADD CONSTRAINT "home_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_social" ADD CONSTRAINT "site_settings_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "legal_locales" ADD CONSTRAINT "legal_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."legal"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "info_requests_folio_idx" ON "info_requests" USING btree ("folio");
  CREATE INDEX "info_requests_development_idx" ON "info_requests" USING btree ("development_id");
  CREATE INDEX "info_requests_updated_at_idx" ON "info_requests" USING btree ("updated_at");
  CREATE INDEX "info_requests_created_at_idx" ON "info_requests" USING btree ("created_at");
  CREATE INDEX "developments_specs_order_idx" ON "developments_specs" USING btree ("_order");
  CREATE INDEX "developments_specs_parent_id_idx" ON "developments_specs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "developments_specs_locales_locale_parent_id_unique" ON "developments_specs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "developments_specs_locales_parent_id_idx" ON "developments_specs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "developments_slug_idx" ON "developments" USING btree ("slug");
  CREATE INDEX "developments_updated_at_idx" ON "developments" USING btree ("updated_at");
  CREATE INDEX "developments_created_at_idx" ON "developments" USING btree ("created_at");
  CREATE INDEX "developments__status_idx" ON "developments" USING btree ("_status");
  CREATE UNIQUE INDEX "developments_locales_locale_parent_id_unique" ON "developments_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "developments_locales_parent_id_idx" ON "developments_locales" USING btree ("_parent_id");
  CREATE INDEX "developments_rels_order_idx" ON "developments_rels" USING btree ("order");
  CREATE INDEX "developments_rels_parent_idx" ON "developments_rels" USING btree ("parent_id");
  CREATE INDEX "developments_rels_path_idx" ON "developments_rels" USING btree ("path");
  CREATE INDEX "developments_rels_media_id_idx" ON "developments_rels" USING btree ("media_id");
  CREATE INDEX "developments_rels_publications_id_idx" ON "developments_rels" USING btree ("publications_id");
  CREATE INDEX "developments_rels_findings_id_idx" ON "developments_rels" USING btree ("findings_id");
  CREATE INDEX "_developments_v_version_specs_order_idx" ON "_developments_v_version_specs" USING btree ("_order");
  CREATE INDEX "_developments_v_version_specs_parent_id_idx" ON "_developments_v_version_specs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_developments_v_version_specs_locales_locale_parent_id_uniqu" ON "_developments_v_version_specs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_developments_v_version_specs_locales_parent_id_idx" ON "_developments_v_version_specs_locales" USING btree ("_parent_id");
  CREATE INDEX "_developments_v_parent_idx" ON "_developments_v" USING btree ("parent_id");
  CREATE INDEX "_developments_v_version_version_slug_idx" ON "_developments_v" USING btree ("version_slug");
  CREATE INDEX "_developments_v_version_version_updated_at_idx" ON "_developments_v" USING btree ("version_updated_at");
  CREATE INDEX "_developments_v_version_version_created_at_idx" ON "_developments_v" USING btree ("version_created_at");
  CREATE INDEX "_developments_v_version_version__status_idx" ON "_developments_v" USING btree ("version__status");
  CREATE INDEX "_developments_v_created_at_idx" ON "_developments_v" USING btree ("created_at");
  CREATE INDEX "_developments_v_updated_at_idx" ON "_developments_v" USING btree ("updated_at");
  CREATE INDEX "_developments_v_snapshot_idx" ON "_developments_v" USING btree ("snapshot");
  CREATE INDEX "_developments_v_published_locale_idx" ON "_developments_v" USING btree ("published_locale");
  CREATE INDEX "_developments_v_latest_idx" ON "_developments_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_developments_v_locales_locale_parent_id_unique" ON "_developments_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_developments_v_locales_parent_id_idx" ON "_developments_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_developments_v_rels_order_idx" ON "_developments_v_rels" USING btree ("order");
  CREATE INDEX "_developments_v_rels_parent_idx" ON "_developments_v_rels" USING btree ("parent_id");
  CREATE INDEX "_developments_v_rels_path_idx" ON "_developments_v_rels" USING btree ("path");
  CREATE INDEX "_developments_v_rels_media_id_idx" ON "_developments_v_rels" USING btree ("media_id");
  CREATE INDEX "_developments_v_rels_publications_id_idx" ON "_developments_v_rels" USING btree ("publications_id");
  CREATE INDEX "_developments_v_rels_findings_id_idx" ON "_developments_v_rels" USING btree ("findings_id");
  CREATE INDEX "findings_publication_idx" ON "findings" USING btree ("publication_id");
  CREATE INDEX "findings_updated_at_idx" ON "findings" USING btree ("updated_at");
  CREATE INDEX "findings_created_at_idx" ON "findings" USING btree ("created_at");
  CREATE INDEX "findings__status_idx" ON "findings" USING btree ("_status");
  CREATE UNIQUE INDEX "findings_locales_locale_parent_id_unique" ON "findings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "findings_locales_parent_id_idx" ON "findings_locales" USING btree ("_parent_id");
  CREATE INDEX "_findings_v_parent_idx" ON "_findings_v" USING btree ("parent_id");
  CREATE INDEX "_findings_v_version_version_publication_idx" ON "_findings_v" USING btree ("version_publication_id");
  CREATE INDEX "_findings_v_version_version_updated_at_idx" ON "_findings_v" USING btree ("version_updated_at");
  CREATE INDEX "_findings_v_version_version_created_at_idx" ON "_findings_v" USING btree ("version_created_at");
  CREATE INDEX "_findings_v_version_version__status_idx" ON "_findings_v" USING btree ("version__status");
  CREATE INDEX "_findings_v_created_at_idx" ON "_findings_v" USING btree ("created_at");
  CREATE INDEX "_findings_v_updated_at_idx" ON "_findings_v" USING btree ("updated_at");
  CREATE INDEX "_findings_v_snapshot_idx" ON "_findings_v" USING btree ("snapshot");
  CREATE INDEX "_findings_v_published_locale_idx" ON "_findings_v" USING btree ("published_locale");
  CREATE INDEX "_findings_v_latest_idx" ON "_findings_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_findings_v_locales_locale_parent_id_unique" ON "_findings_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_findings_v_locales_parent_id_idx" ON "_findings_v_locales" USING btree ("_parent_id");
  CREATE INDEX "publications_pdf_idx" ON "publications" USING btree ("pdf_id");
  CREATE INDEX "publications_updated_at_idx" ON "publications" USING btree ("updated_at");
  CREATE INDEX "publications_created_at_idx" ON "publications" USING btree ("created_at");
  CREATE INDEX "publications__status_idx" ON "publications" USING btree ("_status");
  CREATE UNIQUE INDEX "publications_locales_locale_parent_id_unique" ON "publications_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "publications_locales_parent_id_idx" ON "publications_locales" USING btree ("_parent_id");
  CREATE INDEX "_publications_v_parent_idx" ON "_publications_v" USING btree ("parent_id");
  CREATE INDEX "_publications_v_version_version_pdf_idx" ON "_publications_v" USING btree ("version_pdf_id");
  CREATE INDEX "_publications_v_version_version_updated_at_idx" ON "_publications_v" USING btree ("version_updated_at");
  CREATE INDEX "_publications_v_version_version_created_at_idx" ON "_publications_v" USING btree ("version_created_at");
  CREATE INDEX "_publications_v_version_version__status_idx" ON "_publications_v" USING btree ("version__status");
  CREATE INDEX "_publications_v_created_at_idx" ON "_publications_v" USING btree ("created_at");
  CREATE INDEX "_publications_v_updated_at_idx" ON "_publications_v" USING btree ("updated_at");
  CREATE INDEX "_publications_v_snapshot_idx" ON "_publications_v" USING btree ("snapshot");
  CREATE INDEX "_publications_v_published_locale_idx" ON "_publications_v" USING btree ("published_locale");
  CREATE INDEX "_publications_v_latest_idx" ON "_publications_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_publications_v_locales_locale_parent_id_unique" ON "_publications_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_publications_v_locales_parent_id_idx" ON "_publications_v_locales" USING btree ("_parent_id");
  CREATE INDEX "team_photo_idx" ON "team" USING btree ("photo_id");
  CREATE INDEX "team_updated_at_idx" ON "team" USING btree ("updated_at");
  CREATE INDEX "team_created_at_idx" ON "team" USING btree ("created_at");
  CREATE UNIQUE INDEX "team_locales_locale_parent_id_unique" ON "team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "team_locales_parent_id_idx" ON "team_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_image_idx" ON "posts" USING btree ("image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_image_idx" ON "_posts_v" USING btree ("version_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE UNIQUE INDEX "faqs_locales_locale_parent_id_unique" ON "faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "faqs_locales_parent_id_idx" ON "faqs_locales" USING btree ("_parent_id");
  CREATE INDEX "partners_logo_idx" ON "partners" USING btree ("logo_id");
  CREATE INDEX "partners_updated_at_idx" ON "partners" USING btree ("updated_at");
  CREATE INDEX "partners_created_at_idx" ON "partners" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_info_requests_id_idx" ON "payload_locked_documents_rels" USING btree ("info_requests_id");
  CREATE INDEX "payload_locked_documents_rels_developments_id_idx" ON "payload_locked_documents_rels" USING btree ("developments_id");
  CREATE INDEX "payload_locked_documents_rels_findings_id_idx" ON "payload_locked_documents_rels" USING btree ("findings_id");
  CREATE INDEX "payload_locked_documents_rels_publications_id_idx" ON "payload_locked_documents_rels" USING btree ("publications_id");
  CREATE INDEX "payload_locked_documents_rels_team_id_idx" ON "payload_locked_documents_rels" USING btree ("team_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_partners_id_idx" ON "payload_locked_documents_rels" USING btree ("partners_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "home_stats_order_idx" ON "home_stats" USING btree ("_order");
  CREATE INDEX "home_stats_parent_id_idx" ON "home_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_stats_locales_locale_parent_id_unique" ON "home_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_stats_locales_parent_id_idx" ON "home_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "home_nano_points_order_idx" ON "home_nano_points" USING btree ("_order");
  CREATE INDEX "home_nano_points_parent_id_idx" ON "home_nano_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_nano_points_locales_locale_parent_id_unique" ON "home_nano_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_nano_points_locales_parent_id_idx" ON "home_nano_points_locales" USING btree ("_parent_id");
  CREATE INDEX "home_areas_order_idx" ON "home_areas" USING btree ("_order");
  CREATE INDEX "home_areas_parent_id_idx" ON "home_areas" USING btree ("_parent_id");
  CREATE INDEX "home_areas_image_idx" ON "home_areas" USING btree ("image_id");
  CREATE UNIQUE INDEX "home_areas_locales_locale_parent_id_unique" ON "home_areas_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_areas_locales_parent_id_idx" ON "home_areas_locales" USING btree ("_parent_id");
  CREATE INDEX "home_timeline_order_idx" ON "home_timeline" USING btree ("_order");
  CREATE INDEX "home_timeline_parent_id_idx" ON "home_timeline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_timeline_locales_locale_parent_id_unique" ON "home_timeline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_timeline_locales_parent_id_idx" ON "home_timeline_locales" USING btree ("_parent_id");
  CREATE INDEX "home_hero_image_idx" ON "home" USING btree ("hero_image_id");
  CREATE INDEX "home_nano_image_idx" ON "home" USING btree ("nano_image_id");
  CREATE INDEX "home_nano_bubble_idx" ON "home" USING btree ("nano_bubble_id");
  CREATE UNIQUE INDEX "home_locales_locale_parent_id_unique" ON "home_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_locales_parent_id_idx" ON "home_locales" USING btree ("_parent_id");
  CREATE INDEX "home_rels_order_idx" ON "home_rels" USING btree ("order");
  CREATE INDEX "home_rels_parent_idx" ON "home_rels" USING btree ("parent_id");
  CREATE INDEX "home_rels_path_idx" ON "home_rels" USING btree ("path");
  CREATE INDEX "home_rels_media_id_idx" ON "home_rels" USING btree ("media_id");
  CREATE INDEX "site_settings_social_order_idx" ON "site_settings_social" USING btree ("_order");
  CREATE INDEX "site_settings_social_parent_id_idx" ON "site_settings_social" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "legal_locales_locale_parent_id_unique" ON "legal_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "legal_locales_parent_id_idx" ON "legal_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "info_requests" CASCADE;
  DROP TABLE "developments_specs" CASCADE;
  DROP TABLE "developments_specs_locales" CASCADE;
  DROP TABLE "developments" CASCADE;
  DROP TABLE "developments_locales" CASCADE;
  DROP TABLE "developments_rels" CASCADE;
  DROP TABLE "_developments_v_version_specs" CASCADE;
  DROP TABLE "_developments_v_version_specs_locales" CASCADE;
  DROP TABLE "_developments_v" CASCADE;
  DROP TABLE "_developments_v_locales" CASCADE;
  DROP TABLE "_developments_v_rels" CASCADE;
  DROP TABLE "findings" CASCADE;
  DROP TABLE "findings_locales" CASCADE;
  DROP TABLE "_findings_v" CASCADE;
  DROP TABLE "_findings_v_locales" CASCADE;
  DROP TABLE "publications" CASCADE;
  DROP TABLE "publications_locales" CASCADE;
  DROP TABLE "_publications_v" CASCADE;
  DROP TABLE "_publications_v_locales" CASCADE;
  DROP TABLE "team" CASCADE;
  DROP TABLE "team_locales" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "faqs_locales" CASCADE;
  DROP TABLE "partners" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "home_stats" CASCADE;
  DROP TABLE "home_stats_locales" CASCADE;
  DROP TABLE "home_nano_points" CASCADE;
  DROP TABLE "home_nano_points_locales" CASCADE;
  DROP TABLE "home_areas" CASCADE;
  DROP TABLE "home_areas_locales" CASCADE;
  DROP TABLE "home_timeline" CASCADE;
  DROP TABLE "home_timeline_locales" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "home_locales" CASCADE;
  DROP TABLE "home_rels" CASCADE;
  DROP TABLE "site_settings_social" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TABLE "legal" CASCADE;
  DROP TABLE "legal_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_info_requests_status";
  DROP TYPE "public"."enum_info_requests_interest_type";
  DROP TYPE "public"."enum_developments_form";
  DROP TYPE "public"."enum_developments_stage";
  DROP TYPE "public"."enum_developments_status";
  DROP TYPE "public"."enum__developments_v_version_form";
  DROP TYPE "public"."enum__developments_v_version_stage";
  DROP TYPE "public"."enum__developments_v_version_status";
  DROP TYPE "public"."enum__developments_v_published_locale";
  DROP TYPE "public"."enum_findings_area";
  DROP TYPE "public"."enum_findings_model";
  DROP TYPE "public"."enum_findings_status";
  DROP TYPE "public"."enum__findings_v_version_area";
  DROP TYPE "public"."enum__findings_v_version_model";
  DROP TYPE "public"."enum__findings_v_version_status";
  DROP TYPE "public"."enum__findings_v_published_locale";
  DROP TYPE "public"."enum_publications_area";
  DROP TYPE "public"."enum_publications_status";
  DROP TYPE "public"."enum__publications_v_version_area";
  DROP TYPE "public"."enum__publications_v_version_status";
  DROP TYPE "public"."enum__publications_v_published_locale";
  DROP TYPE "public"."enum_posts_category";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_category";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum__posts_v_published_locale";
  DROP TYPE "public"."enum_partners_type";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_home_nano_points_icon";`)
}
