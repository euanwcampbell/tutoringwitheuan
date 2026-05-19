DO $$ BEGIN
  CREATE TYPE "public"."role" AS ENUM('tutor', 'student');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "public"."account_status" AS ENUM('active', 'inactive');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE "public"."submission_status" AS ENUM('submitted', 'returned');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS "profiles" (
  "id" serial PRIMARY KEY NOT NULL,
  "identity_id" text NOT NULL,
  "role" "role" DEFAULT 'student' NOT NULL,
  "first_name" text NOT NULL,
  "last_name" text NOT NULL,
  "exam_board" text,
  "status" "account_status" DEFAULT 'active' NOT NULL,
  "legal_agreement_accepted" boolean DEFAULT false NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "profiles_identity_id_unique" UNIQUE("identity_id")
);

CREATE TABLE IF NOT EXISTS "registration_links" (
  "id" serial PRIMARY KEY NOT NULL,
  "token" text NOT NULL,
  "exam_board" text,
  "active" boolean DEFAULT true NOT NULL,
  "created_by_profile_id" integer,
  "expires_at" timestamp,
  "created_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "registration_links_token_unique" UNIQUE("token")
);

CREATE TABLE IF NOT EXISTS "resource_folders" (
  "id" serial PRIMARY KEY NOT NULL,
  "name" text NOT NULL,
  "parent_id" integer,
  "visibility" text DEFAULT 'all_students' NOT NULL,
  "created_by_profile_id" integer,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "resources" (
  "id" serial PRIMARY KEY NOT NULL,
  "folder_id" integer,
  "title" text NOT NULL,
  "description" text DEFAULT '' NOT NULL,
  "file_name" text NOT NULL,
  "file_type" text DEFAULT 'application/pdf' NOT NULL,
  "storage_key" text NOT NULL,
  "visibility" text DEFAULT 'all_students' NOT NULL,
  "uploaded_by_profile_id" integer,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "submissions" (
  "id" serial PRIMARY KEY NOT NULL,
  "student_profile_id" integer NOT NULL,
  "title" text NOT NULL,
  "file_name" text NOT NULL,
  "storage_key" text NOT NULL,
  "status" "submission_status" DEFAULT 'submitted' NOT NULL,
  "mark" text,
  "feedback" text,
  "returned_file_key" text,
  "returned_file_name" text,
  "submitted_at" timestamp DEFAULT now() NOT NULL,
  "returned_at" timestamp
);

CREATE TABLE IF NOT EXISTS "exam_questions" (
  "id" serial PRIMARY KEY NOT NULL,
  "subject" text NOT NULL,
  "exam_board" text NOT NULL,
  "topic" text NOT NULL,
  "question" text NOT NULL,
  "difficulty" text DEFAULT 'Standard' NOT NULL,
  "mark_scheme_key" text,
  "worked_solution_key" text,
  "created_by_profile_id" integer,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "notifications" (
  "id" serial PRIMARY KEY NOT NULL,
  "recipient_profile_id" integer,
  "title" text NOT NULL,
  "body" text NOT NULL,
  "read" boolean DEFAULT false NOT NULL,
  "metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "activity_events" (
  "id" serial PRIMARY KEY NOT NULL,
  "actor_profile_id" integer,
  "student_profile_id" integer,
  "type" text NOT NULL,
  "title" text NOT NULL,
  "body" text DEFAULT '' NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);

DO $$ BEGIN
  ALTER TABLE "registration_links" ADD CONSTRAINT "registration_links_created_by_profile_id_profiles_id_fk" FOREIGN KEY ("created_by_profile_id") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  ALTER TABLE "resource_folders" ADD CONSTRAINT "resource_folders_created_by_profile_id_profiles_id_fk" FOREIGN KEY ("created_by_profile_id") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  ALTER TABLE "resources" ADD CONSTRAINT "resources_folder_id_resource_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."resource_folders"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  ALTER TABLE "resources" ADD CONSTRAINT "resources_uploaded_by_profile_id_profiles_id_fk" FOREIGN KEY ("uploaded_by_profile_id") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  ALTER TABLE "submissions" ADD CONSTRAINT "submissions_student_profile_id_profiles_id_fk" FOREIGN KEY ("student_profile_id") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  ALTER TABLE "exam_questions" ADD CONSTRAINT "exam_questions_created_by_profile_id_profiles_id_fk" FOREIGN KEY ("created_by_profile_id") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  ALTER TABLE "notifications" ADD CONSTRAINT "notifications_recipient_profile_id_profiles_id_fk" FOREIGN KEY ("recipient_profile_id") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  ALTER TABLE "activity_events" ADD CONSTRAINT "activity_events_actor_profile_id_profiles_id_fk" FOREIGN KEY ("actor_profile_id") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  ALTER TABLE "activity_events" ADD CONSTRAINT "activity_events_student_profile_id_profiles_id_fk" FOREIGN KEY ("student_profile_id") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
