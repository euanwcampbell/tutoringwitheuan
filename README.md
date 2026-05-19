# Tutoring with Euan

Tutoring with Euan is a Netlify-ready tutoring portal for a private tutor and their students. It provides role-based dashboards, student management, a nested Document Bank, marking and feedback workflows, exam practice tools, notifications, and secure account flows.

## Key Technologies

- TanStack Start and TanStack Router for the application shell and server routes
- React 19 for the interactive UI
- Tailwind CSS 4 for responsive styling
- Netlify Identity through `@netlify/identity` for login, signup, logout, and recovery flows
- Netlify Database with Drizzle ORM for persistent portal records
- Netlify Functions for protected API access
- Netlify deployment configuration in `netlify.toml`

## Local Development

Install dependencies:

```bash
npm install
```

Run with Netlify feature emulation:

```bash
netlify dev
```

The local app is served through Netlify Dev, which enables Identity and platform-backed APIs during development.

## Data Model

The database schema lives in `db/schema.ts`. The initial migration in `netlify/database/migrations/` creates profiles, registration links, resource folders, resources, submissions, exam questions, notifications, and activity events. Protected data access is handled by `netlify/functions/portal.ts`.

## Security Notes

Student records are scoped by profile ownership in the API route. Tutor responses can include all managed student records, while student responses only include the signed-in student's own submissions, notifications, and activity. Student email addresses are handled by Netlify Identity and are intentionally not exposed in the tutor UI.
