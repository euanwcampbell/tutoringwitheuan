import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

export const roleEnum = pgEnum('role', ['tutor', 'student'])
export const accountStatusEnum = pgEnum('account_status', [
  'active',
  'inactive',
])
export const submissionStatusEnum = pgEnum('submission_status', [
  'submitted',
  'returned',
])

export const profiles = pgTable('profiles', {
  id: serial().primaryKey(),
  identityId: text('identity_id').notNull().unique(),
  role: roleEnum().notNull().default('student'),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  examBoard: text('exam_board'),
  status: accountStatusEnum().notNull().default('active'),
  legalAgreementAccepted: boolean('legal_agreement_accepted')
    .notNull()
    .default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export const registrationLinks = pgTable('registration_links', {
  id: serial().primaryKey(),
  token: text().notNull().unique(),
  examBoard: text('exam_board'),
  active: boolean().notNull().default(true),
  createdByProfileId: integer('created_by_profile_id').references(
    () => profiles.id,
  ),
  expiresAt: timestamp('expires_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const resourceFolders = pgTable('resource_folders', {
  id: serial().primaryKey(),
  name: text().notNull(),
  parentId: integer('parent_id'),
  visibility: text().notNull().default('all_students'),
  createdByProfileId: integer('created_by_profile_id').references(
    () => profiles.id,
  ),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const resources = pgTable('resources', {
  id: serial().primaryKey(),
  folderId: integer('folder_id').references(() => resourceFolders.id),
  title: text().notNull(),
  description: text().notNull().default(''),
  fileName: text('file_name').notNull(),
  fileType: text('file_type').notNull().default('application/pdf'),
  storageKey: text('storage_key').notNull(),
  visibility: text().notNull().default('all_students'),
  uploadedByProfileId: integer('uploaded_by_profile_id').references(
    () => profiles.id,
  ),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const submissions = pgTable('submissions', {
  id: serial().primaryKey(),
  studentProfileId: integer('student_profile_id')
    .notNull()
    .references(() => profiles.id),
  title: text().notNull(),
  fileName: text('file_name').notNull(),
  storageKey: text('storage_key').notNull(),
  status: submissionStatusEnum().notNull().default('submitted'),
  mark: text(),
  feedback: text(),
  returnedFileKey: text('returned_file_key'),
  returnedFileName: text('returned_file_name'),
  submittedAt: timestamp('submitted_at').defaultNow().notNull(),
  returnedAt: timestamp('returned_at'),
})

export const examQuestions = pgTable('exam_questions', {
  id: serial().primaryKey(),
  subject: text().notNull(),
  examBoard: text('exam_board').notNull(),
  topic: text().notNull(),
  question: text().notNull(),
  difficulty: text().notNull().default('Standard'),
  markSchemeKey: text('mark_scheme_key'),
  workedSolutionKey: text('worked_solution_key'),
  createdByProfileId: integer('created_by_profile_id').references(
    () => profiles.id,
  ),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const notifications = pgTable('notifications', {
  id: serial().primaryKey(),
  recipientProfileId: integer('recipient_profile_id').references(
    () => profiles.id,
  ),
  title: text().notNull(),
  body: text().notNull(),
  read: boolean().notNull().default(false),
  metadata: jsonb().notNull().default({}),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const activityEvents = pgTable('activity_events', {
  id: serial().primaryKey(),
  actorProfileId: integer('actor_profile_id').references(() => profiles.id),
  studentProfileId: integer('student_profile_id').references(() => profiles.id),
  type: text().notNull(),
  title: text().notNull(),
  body: text().notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})
