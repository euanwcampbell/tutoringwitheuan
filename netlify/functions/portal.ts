import type { Config } from '@netlify/functions'
import { getUser } from '@netlify/identity'
import { eq } from 'drizzle-orm'

import { db } from '../../db/index.js'
import {
  activityEvents,
  examQuestions,
  notifications,
  profiles,
  resourceFolders,
  resources,
  submissions,
} from '../../db/schema.js'

export default async () => {
  const user = await getUser()
  if (!user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const profile = await findProfile(user.id)
  if (!profile || profile.status !== 'active') {
    return Response.json(
      { error: 'Inactive or missing profile' },
      { status: 403 },
    )
  }

  const [folderRows, resourceRows, questionRows, eventRows] = await Promise.all(
    [
      db.select().from(resourceFolders),
      db.select().from(resources),
      db.select().from(examQuestions),
      db.select().from(activityEvents),
    ],
  )

  if (profile.role === 'student') {
    const [studentSubmissions, studentNotifications] = await Promise.all([
      db
        .select()
        .from(submissions)
        .where(eq(submissions.studentProfileId, profile.id)),
      db
        .select()
        .from(notifications)
        .where(eq(notifications.recipientProfileId, profile.id)),
    ])

    return Response.json({
      profile: publicProfile(profile),
      folders: folderRows,
      resources: resourceRows,
      questions: questionRows,
      submissions: studentSubmissions,
      notifications: studentNotifications,
      activity: eventRows.filter(
        (event) => event.studentProfileId === profile.id,
      ),
    })
  }

  const [studentRows, submissionRows, notificationRows] = await Promise.all([
    db.select().from(profiles).where(eq(profiles.role, 'student')),
    db.select().from(submissions),
    db.select().from(notifications),
  ])

  return Response.json({
    profile: publicProfile(profile),
    students: studentRows.map(publicProfile),
    folders: folderRows,
    resources: resourceRows,
    questions: questionRows,
    submissions: submissionRows,
    notifications: notificationRows,
    activity: eventRows,
  })
}

export const config: Config = {
  path: '/api/portal',
}

async function findProfile(identityId: string) {
  const rows = await db
    .select()
    .from(profiles)
    .where(eq(profiles.identityId, identityId))
    .limit(1)

  return rows[0]
}

function publicProfile(profile: typeof profiles.$inferSelect) {
  return {
    id: profile.id,
    role: profile.role,
    firstName: profile.firstName,
    lastName: profile.lastName,
    examBoard: profile.examBoard,
    status: profile.status,
    createdAt: profile.createdAt,
  }
}
