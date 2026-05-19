# AGENTS.md

This project is a full-stack tutoring portal called **Tutoring with Euan**. It is built with TanStack Start, React, Tailwind CSS, Netlify Identity, and Netlify Database.

## Architecture

- `src/routes/__root.tsx` defines the root document, global styles, and page metadata.
- `src/routes/index.tsx` contains the main responsive tutoring portal UI, including tutor and student dashboard states, Document Bank, marking queue, exam practice, notifications, settings, and authentication forms.
- `netlify/functions/portal.ts` is the protected API endpoint for portal data. It uses Netlify Identity to identify the user and scopes responses by role.
- `db/schema.ts` defines the Drizzle schema for Netlify Database.
- `db/index.ts` initializes the Drizzle client with the Netlify Database adapter.
- `netlify/database/migrations/` contains SQL migrations applied by Netlify.
- `src/styles.css` contains Tailwind imports and shared utility classes used by the portal.

## Persistence

Use Netlify Database for structured application data. The schema models profiles, registration links, nested resource folders, resources, submissions, exam questions, notifications, and activity events. Do not add local JSON files or in-memory stores for persistent records.

## Authentication

Use `@netlify/identity` for authentication. Student email addresses should remain in Identity and must not be displayed in the tutor UI. Tutor-only views may show student names, exam board, status, progress, and submission metadata.

## Coding Conventions

- Keep route files in `src/routes/`.
- Use TypeScript types for shared UI data and API responses.
- Keep role checks explicit when returning data from server routes.
- Use Tailwind utilities and the shared `.field` and `.icon-btn` classes for consistent controls.
- Prefer small, named React components inside route modules when the UI is page-specific.

## Non-Obvious Decisions

The requested stack mentioned Next.js with Supabase or Firebase, but this repository is a TanStack Start Netlify project with a provisioned Netlify Database. The implementation keeps the app on TanStack Start and uses Netlify platform primitives so the project remains deployable within the existing site configuration.
