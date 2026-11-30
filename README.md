# Kahon

A team task manager in the spirit of Asana. Projects hold sections, sections hold tasks, and every task is a box you can assign, date, prioritize, break into subtasks and discuss.

Built with **React (Vite)**, **Supabase** (Postgres, Auth, Realtime) and deployed on **Cloudflare Workers**.

## Features

- Email and password accounts
- Projects with a color and members, each with a role: **Project admin**, **Editor**, **Commenter** or **Viewer**
- Assignees hear about comments on and changes to their tasks, in the inbox and by email
- **List view** with inline editing of assignee, due date and priority
- **Board view** with drag and drop between and within sections (mouse, touch and keyboard)
- Task panel: description, subtasks, comments, section, completion
- **My tasks**: everything assigned to you across projects, grouped by Overdue, Today, Next 7 days, Later and No date
- Live updates: teammates' changes appear without refreshing
- Row level security: people only ever see projects they belong to
- Light and dark mode, responsive down to phones

## 1. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste the whole of `supabase/schema.sql` and run it.
3. Go to **Project Settings → API** and copy the **Project URL** and the **anon public** key.
4. (Optional, for quick local testing) **Authentication → Providers → Email**: turn off *Confirm email* so new accounts can sign in immediately. Turn it back on for production.

## 2. Run locally

```bash
cp .env.example .env.local     # then paste your URL and anon key
npm install
npm run dev
```

Open http://localhost:5173, create an account, then create your first project.

## 3. Push to GitHub

```bash
git add .
git commit -m "Initial Kahon app"
git branch -M main
git remote add origin https://github.com/mr20030101/Kahon.git
git push -u origin main
```

## 4. Deploy to Cloudflare

Kahon runs as one Cloudflare Worker (`wrangler.jsonc`): the built app in `dist/` is served as
static assets, and `worker/index.js` answers `/api/*` and `/.well-known/*`.

1. In Cloudflare, **Workers & Pages → Create → Import a repository** and pick `mr20030101/Kahon`.
2. Build command `npm run build`, deploy command `npx wrangler deploy` (the defaults).
3. Under **Settings → Build → Variables and secrets**, add `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` (Vite builds them into the page). Add the same two under
   **Settings → Variables and secrets** too: the MCP server reads them at runtime.
4. Deploy. The app is at `https://kahon.<your-subdomain>.workers.dev`; add a custom domain under
   **Settings → Domains & Routes** if you like.
5. Back in Supabase, **Authentication → URL Configuration**: set **Site URL** to the app's URL
   and add it under **Redirect URLs**, so confirmation emails link to the live app.

Or deploy from your machine: `npx wrangler login`, then `npm run deploy`.

Every unknown path is answered with `index.html`, so links like `/p/<project-id>` work on
refresh. Security headers for the static files are in `public/_headers`. `keep_vars` in
`wrangler.jsonc` keeps the variables set in the dashboard when you deploy.

## 5. Set up email (Resend)

Kahon sends two kinds of email, both through [Resend](https://resend.com) (free for 3,000 emails a month, 100 a day):

- **Account emails** (sign-up confirmation), sent by Supabase Auth over Resend's SMTP.
- **Notifications**: you were assigned a task, added to a project, or someone commented on a task you're assigned to or created. Sent by the `notify` Edge Function. Each person can turn these off in Settings → Notifications.

### Resend

1. Create a Resend account, then **Domains → Add Domain** and add the DNS records it shows at your domain registrar. Wait until the domain shows **Verified**. Until then Resend only delivers to your own Resend login address.
2. **API Keys → Create API Key** with **Sending access**. Copy it; it starts with `re_`.

### Account emails (Supabase SMTP)

1. Supabase → **Authentication → Emails → SMTP Settings**, turn on **Enable Custom SMTP** and fill in:

   | Field | Value |
   |---|---|
   | Sender email | `notifications@yourdomain.com` (on the verified domain) |
   | Sender name | `Kahon` |
   | Host | `smtp.resend.com` |
   | Port | `465` |
   | Username | `resend` |
   | Password | your Resend API key |

2. **Authentication → Rate Limits**: raise **emails per hour** (the default is very low with custom SMTP; 30–100 is sensible).
3. Optional: **Authentication → Emails → Templates → Confirm signup**, set the subject to `Confirm your Kahon account` and paste `supabase/templates/confirm-signup.html` as the body (replace `YOUR-APP-URL`).

### Notifications (Edge Function)

1. Run `supabase/migrations/20261008_email_notifications.sql` in the **SQL Editor** (fresh installs get it from `schema.sql`).
   For project roles and task update notifications, also run `supabase/migrations/20261009_project_roles.sql`.
   Existing databases should also run `supabase/migrations/20261010_security_hardening.sql`.
   Then `supabase/migrations/20261010_workspaces.sql`, which puts every existing project into one workspace called "My workspace" (rename it in **Workspace settings**).
   Then `supabase/migrations/20261010_admin_workspaces.sql` and `supabase/migrations/20261010_admin_tools.sql` for the super admin pages.
2. Deploy the function with the Supabase CLI (`npx` downloads it; nothing to install). Your project ref is the subdomain of your Supabase URL.

   ```bash
   npx supabase login
   npx supabase link --project-ref <your-project-ref>
   npx supabase secrets set RESEND_API_KEY=re_xxx \
     EMAIL_FROM="Kahon <notifications@yourdomain.com>" \
     APP_URL=https://kahon.<your-subdomain>.workers.dev
   npx supabase functions deploy notify
   ```

`APP_URL` is used for the links and logo in emails. To test locally before deploying, set it to `http://localhost:5173`. If the function isn't deployed, the app keeps working and only logs a warning in the browser console.

## 6. Optional setup

### Sign in with Google

1. In Google Cloud Console, create an OAuth client (type **Web application**) and add
   `https://<your-project-ref>.supabase.co/auth/v1/callback` as an authorized redirect URI.
2. Supabase → **Authentication → Sign In / Providers → Google**: turn it on and paste the client ID and secret.
3. Set `VITE_GOOGLE_SIGNIN=true` in `.env.local` and in the Worker's build variables (Cloudflare → **Settings → Build**), then redeploy.

### Due-date reminders

The feature-pack migration schedules a daily job (01:00 UTC) with `pg_cron` that calls the
`reminders` Edge Function. Deploy it without JWT checks, since the job authenticates with a
secret kept in Supabase Vault instead:

```bash
npx supabase functions deploy reminders --no-verify-jwt
```

### Auto delete files from completed projects and tasks

The file-cleanup migration schedules an hourly job with `pg_cron` that calls the
`file-cleanup` Edge Function while a super admin has turned it on (**Super admin → File
cleanup**). It deletes the files of projects that have been Complete for 2 days, and (with
`20261020_task_file_cleanup.sql`) the attachments of tasks that have been completed for 2 days.
Deploy it without JWT checks; it uses the same Vault secret as the reminders job:

```bash
npx supabase functions deploy file-cleanup --no-verify-jwt
```

### Files in Google Drive

New task attachments and project reference files can be kept in a Google Drive folder
instead of Supabase Storage. Files uploaded
before this stay in Supabase Storage and keep working. Until Drive is set up, uploads go to
Supabase Storage as before.

1. Run `supabase/migrations/20261030_google_drive_files.sql` in **Supabase → SQL Editor**.
2. Create a folder in Google Drive and copy its id (the last part of its URL).
3. Choose how the app signs in to Drive:
   - **A Google account** (works with plain Gmail): create an OAuth client in Google Cloud
     Console with the Drive API turned on, then get a refresh token for that account with the
     `https://www.googleapis.com/auth/drive` scope (for example with the OAuth 2.0 Playground,
     using your own client). Files then count toward that account's storage.
   - **A service account** (Google Workspace): the folder has to be in a Shared Drive the
     service account is a member of, since a service account has no storage of its own.
4. In the Worker's **Settings → Variables and secrets** (as secrets), set `GOOGLE_DRIVE_FOLDER_ID`, either
   `GOOGLE_OAUTH_CLIENT_ID` + `GOOGLE_OAUTH_CLIENT_SECRET` + `GOOGLE_OAUTH_REFRESH_TOKEN` or
   `GOOGLE_SERVICE_ACCOUNT_EMAIL` + `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`, plus
   `SUPABASE_SERVICE_ROLE_KEY` (Supabase → Project Settings → API) and `CRON_SECRET` (any long
   random string). Never give these a `VITE_` prefix: that would put them in the page. Redeploy.
5. So Ask AI can read files in Drive, set the same `GOOGLE_*` values as Supabase secrets and
   redeploy it:

   ```bash
   npx supabase secrets set GOOGLE_OAUTH_CLIENT_ID=... GOOGLE_OAUTH_CLIENT_SECRET=... GOOGLE_OAUTH_REFRESH_TOKEN=...
   npx supabase functions deploy ask-ai
   ```

How it works (`worker/index.js`, `src/lib/driveFiles.js`): the browser asks the Worker to start
an upload, which checks the person can add files there, and then sends the file straight to
Google, so the bytes never pass through the Worker. The Worker checks what arrived, then adds the
row with the person's own access, so the usual permissions apply. Files are opened through
signed links to `/api/files` that last an hour or two, like Supabase's. When a file's row is
deleted, however that happens, the file is queued and deleted from Drive straight away or by
the Worker's daily cron trigger (19:00 UTC). To test uploads to Drive locally, add the server
settings to `.env.local` (wrangler reads it too) and run `npm run preview:worker` (builds, then
serves the app and the Worker at http://localhost:8787) instead of `npm run dev`.

### Connect Claude (MCP)

Kahon runs an [MCP](https://modelcontextprotocol.io) server at `/api/mcp`, so Claude (claude.ai,
Claude Desktop, Claude Code) can look up and update tasks for you. Each person connects their
own account: Claude acts as them, sees only their projects, and can do only what their role in
each project allows. It can list workspaces and projects, read projects, tasks and comments,
search, create tasks and subtasks, update them (title, description, assignee, due date, priority,
section, complete) and comment. It can't delete anything or change members or roles.

Sign-in uses Supabase Auth's OAuth 2.1 server, so the server holds no secrets. Set it up once:

1. Supabase → **Authentication → OAuth Server**: turn it on, set **Authorization path** to
   `/oauth/consent`, and turn on **Dynamic client registration** (Claude registers itself).
   Supabase sends people to that path on your **Site URL** (Authentication → URL Configuration),
   so the Site URL must be the deployed app, e.g. `https://kahon.<your-subdomain>.workers.dev`.
2. Deploy. `/api/mcp` uses the Worker's runtime variables `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` (see "Deploy to Cloudflare"). Set `APP_URL` there only if the app is
   served from more than one domain (say, workers.dev and a custom domain), to pin the address
   used in links.

Then each person adds it in Claude:

- **claude.ai / Claude Desktop**: Settings → Connectors → **Add custom connector**, URL
  `https://<your-app>/api/mcp`, then **Connect**.
- **Claude Code**: `claude mcp add --transport http kahon https://<your-app>/api/mcp`, then
  `/mcp` → kahon → **Authenticate**.

Either way, a browser opens on Kahon's **Connect Claude to Kahon?** page; after **Allow** the
connection works until they revoke it or sign out everywhere. How it works: `src/lib/mcp.js`
(protocol, sign-in check), `src/lib/mcpTools.js` (the tools), `src/pages/OAuthConsent.jsx`.

People who have two-factor authentication turned on must pass it before the consent page. If
Claude then gets empty results for them, their OAuth tokens aren't carrying `aal2`, which
`mfa_ok()` requires.

### Error log

Errors people hit in their browser are recorded in the `client_errors` table. Read them in
the Supabase dashboard (**Table Editor → client_errors**); they aren't readable through the app.

## Tests

```bash
npm test
```

Unit tests cover the logic that's easy to break quietly: rich text and @mentions, search and
filters, drag-and-drop ordering, version comparison, changelog parsing and the calendar grid.

## Releasing

The version lives in `package.json` and shows in the footer; clicking it inside the app opens
**What's new**, built from `CHANGELOG.md`.

1. As you make changes, describe them under **Unreleased** in `CHANGELOG.md`, grouped under
   `### Added`, `### Changed` or `### Fixed`.
2. Cut the release, picking the part to bump:
   - `npm run release -- patch` for fixes only (1.0.0 → 1.0.1)
   - `npm run release -- minor` for new features (1.0.0 → 1.1.0)
   - `npm run release -- major` for changes to how existing features work (1.0.0 → 2.0.0)

   This bumps `package.json` and `package-lock.json` and moves the Unreleased notes under the
   new version and today's date. It refuses to run with nothing under Unreleased.
3. Commit, tag and push:
   ```bash
   git commit -am "Release vX.Y.Z: short summary" && git tag vX.Y.Z
   git push && git push --tags
   ```

Every build writes `/version.json`. Tabs already open when a newer version is deployed show a
banner offering to reload.

## Project structure

```
supabase/schema.sql        Tables, RLS policies, RPC functions, realtime
supabase/migrations/       Changes to run on an existing database
supabase/functions/notify  Edge Function that sends notification emails
supabase/templates/        Supabase Auth email templates
scripts/release.mjs        Bumps the version and files the changelog (npm run release)
CHANGELOG.md               What changed in each release
src/
  lib/                     Supabase client, dates, ordering helpers
  context/                 Auth, workspace (project list), toasts
  hooks/useProject.js      Loads a project and keeps it live
  components/              Sidebar, list and board views, task panel, modals
  pages/                   Login, My tasks, Project
  styles.css               Design tokens and all styles
```

## How a few things work

- **Ordering** uses fractional positions: moving a task writes one number between its new neighbours, so only that row updates.
- **Creating a project** calls the `create_project` function, which creates the project, makes you owner and adds three starter sections in one transaction.
- **Adding members** calls `add_member_by_email` with a role, which only a project admin can run. People without an account get an invitation and join with that role when they sign up.
- **Roles** are enforced by row level security, not just the UI: `can_edit()` (admins and editors) guards tasks, sections, labels, assignees and attachments; `can_comment()` (also commenters) guards comments. Viewers can only read. `owner` in the database is "Project admin" in the app.
- **Task update notifications**: a trigger puts one "updated" item in each assignee's inbox (later changes bump it rather than adding more), and the app asks the `notify` function to email them a list of what changed, at most once per task every 10 minutes.

## Ideas for next steps

- Email invites for people without an account (Supabase `inviteUserByEmail` via an Edge Function)
- Task search and filters (assignee, priority, due)
- @mentions in comments, with notifications
- Timeline / calendar view
