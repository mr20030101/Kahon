# Changelog

What changed in each release of Kahon. The newest release is at the top.

Add each change under **Unreleased** as it's made. `npm run release -- patch|minor|major`
then files them under the new version number and today's date (see `scripts/release.mjs`).

- **patch** (1.0.0 → 1.0.1): fixes only.
- **minor** (1.0.0 → 1.1.0): new features, nothing that changes how existing ones work.
- **major** (1.0.0 → 2.0.0): changes people will notice in how existing features work, or a feature removed.

Version 0.1.0 was written up afterwards from the project's history: everything deployed
before versioning was set up shipped as 0.1.0.

## Unreleased

## 1.16.2 — 2026-12-17

### Fixed

- Dialogs keep keyboard focus: opening one moves you into it, Tab stays inside it, and closing it takes you back to where you were. This covers Settings, search, file previews, the image viewer and every other dialog.
- The task, project and custom-field menus close with Escape or a click outside them, not only when the mouse leaves.
- Tasks on Home and the cards in My tasks' board view open from the keyboard.
- Text is easier to read. Grey secondary text is darker in light mode. In dark mode, delete buttons and error messages use dark text on red, and the sidebar's unread badge and the floating timer's Stop button have more contrast.
- Screen readers name the task search box, the new email field in Settings and the task description.

### Changed

- Stacked avatars show a "+N" count when there are more people than fit, in list rows and My tasks as well as the board.

## 1.16.1 — 2026-11-30

### Changed

- Kahon has its own address: https://kahon.greyowlstracker.space. Links that Claude's Kahon connector gives you point there.

## 1.16.0 — 2026-11-30

### Added

- A light/dark switch in the top bar, next to your profile. One click flips the theme; **Settings → Display** still has the option to follow your system.

### Changed

- New logo: the Baybayin letter ᜃ (*ka*) in a box. It's in the app, the favicon, the home-screen icons and the files in `public/` (svg, icons, print).
- New colours across the app, in light and dark: near-black ink and Kahon blue instead of green.
- A new sign-in page: a blue panel with the logo pattern and a short headline, and a simpler, centred form.
- Home: the greeting banner is now Kahon blue with the logo pattern, and the week's days sit in one strip with today in white.
- New icons throughout the app, from Hugeicons' free set (MIT licence).
- Home: **Team pulse** is a small table with Late, Done and Next columns, so it no longer spills out of its card. Zeros are faded so the real numbers stand out.

### Fixed

- Long project names in the sidebar end in "…" (hover for the full name) instead of making the sidebar scroll sideways.

## 1.15.0 — 2026-11-19

### Added

- Connect Claude to Kahon. Add `https://<your-app>/api/mcp` as a connector in claude.ai, Claude Desktop or Claude Code, sign in and approve, and Claude can look up your projects and tasks, create and update tasks and comment, as you and only where your project role allows. It can't delete anything or change members. Needs Supabase's OAuth server turned on once (see README, "Connect Claude (MCP)").
- Merge a duplicate task into another. In the task's ⋯ menu choose **Merge into…** and pick a task in the same project: comments, attachments, subtasks, time, labels, extra assignees and custom fields move over, an empty assignee, due date or priority is filled in, and the description is added at the end. Then the duplicate is deleted. Run `supabase/migrations/20261119_merge_tasks.sql` once (fresh installs get it from `schema.sql`).

## 1.14.0 — 2026-11-19

### Changed

- Long task titles on board cards and in My tasks are cut off after three lines with an ellipsis. Hover a card to see the whole title, or open the task.
- Board columns are a little wider (320px, up from 290px).
- With a mouse, board cards no longer show the selection circle next to the completion checkbox. Select with Cmd/Ctrl-click or Shift-click; selected cards are still outlined. Phones and tablets keep the circle.

## 1.13.0 — 2026-11-09

### Added

- Select several tasks on the board: Cmd/Ctrl-click cards, Shift-click to take a range, or use the circle on a card (always shown on phones and tablets). While anything is selected, a click or tap selects instead of opening the task. Selected cards are outlined.

### Changed

- Selected tasks, on the board or in the list, get a floating bar at the bottom of the screen: **Move to section**, **Mark complete** (or incomplete), **Assign**, **Due date** (Today, Tomorrow, In a week, a picked date or none), **Delete**, and **⋯** for priority and **Select all shown**. Each action says how many tasks it changed. Esc clears the selection and Delete removes the tasks (after asking first).
- In the list, Shift-click a row's checkbox to select a range.
- Tasks moved to another section together keep their order and land at the end of it.

## 1.12.0 — 2026-11-06

### Changed

- Uploads show what's happening. Each file being added to a task, a comment or a project's reference files gets its own tile with a preview (or file type), its size, and a progress bar with the percent done and roughly how long is left. If one fails it stays there with **Retry**, so you don't have to pick the file again, and the other files carry on.
- Buttons like **Create project**, **Add** or **Save changes** no longer grey out until a form is filled in. Press them any time: an empty required field turns red, says what's missing and gets the cursor. While something is saving, the button shows a spinner instead of fading.
- On phones and tablets, buttons and icons are easier to tap (at least 44px), and the task checkbox no longer shows a faint tick after the first tap.
- The page behind an open dialog no longer scrolls. Checkbox and pop-in animations are quicker and no longer bounce.

### Fixed

- Removing a project reference file now asks first, like other file removals.

## 1.11.0 — 2026-11-04

### Added

- Custom fields: a project can have its own task fields, like Task type, Reporter or Site, from the project's **⋯** menu → **Custom fields**. Types: single select and multi-select (with coloured options), person, text, number and date. They're edited in the task panel, select options show as chips on cards and list rows, and duplicating a task copies them. Editors and project admins manage them; everyone in the project sees them.
- This needs `supabase/migrations/20261104_custom_fields.sql`.

### Changed

- The **Filter** menu is now a Filters panel. **Quick filters**: Incomplete tasks, Completed tasks (any time, today, last 7 or 30 days), Just my tasks, Due this week and Due next week. **Add filter** filters by Completion status, Assignee, Due date, Created by, Created on, Last modified on, Completed on, Priority, Labels or any custom field, with conditions like is, is not, is empty, this week or before a date. Every filter has to match.

## 1.10.1 — 2026-11-04

### Changed

- The floating timer has a new look: a stopwatch badge with a pulsing light, the task's project (with its colour) above the task name, a large clock and a round red Stop button. Drag it by any part, not just the dot. Shrink it to a small pill with the button on its top-left corner, kept away from Stop so shrinking can't stop the timer by mistake.

## 1.10.0 — 2026-11-04

### Added

- Time tracking: **Start timer** in a task's new **Time** field. The running timer floats over every page (click it to open the task, stop it there, shrink it to just the clock, or drag it out of the way; it remembers where), keeps running across reloads and devices, and starting one on another task stops the first. **Log time** shows everyone's time on the task, lets you add time worked offline (like `1h 30m`, with a day and a note) and remove your own entries. Editors and project admins track time; everyone in the project sees it. One entry is at most 24 hours.
- This needs `supabase/migrations/20261104_task_timer.sql`.

## 1.9.0 — 2026-11-04

### Added

- More embeds: OK.ru, Dailymotion, Google Drive files and Figma links on their own line show a player, and pasted `<iframe>` embed code from a supported site does too.

### Changed

- Replies show as "replied to a comment on …" in the Inbox, and reply emails say "replied to a comment".
- Ask AI questions are kept for 30 days, then cleared (the usage numbers stay).
- Email quotes, Inbox and Home previews show comments as plain text instead of raw formatting marks, and Ask AI reads them that way too (mentions as @Name).
- Removing a task attachment asks you to confirm first, like comment files.
- Menus in the comment box (the **+** menu, emoji) open downward, or scroll, when there isn't room above.

### Fixed

- Ask AI now reads the text of files added to comments when they're stored in Supabase Storage.
- The Mark complete button no longer has a button nested inside it (a browser warning, and confusing for screen readers).

These need `supabase/migrations/20261104_replies_and_ai_retention.sql`, redeploys of the `ask-ai` and `notify` Edge Functions, and a Vercel deploy (for the new embed sites).

## 1.8.0 — 2026-11-04

### Added

- Comments can include images and files. Paste a screenshot into the comment box, drop files on it, or pick them from the **+** menu. They're shown under the comment rather than in the task's Attachments, and a comment can be just an image. Commenters can add files to their own comments; deleting a comment deletes its files.
- This needs `supabase/migrations/20261104_comment_files.sql` (and a redeploy of the `delete-account` Edge Function).
- Comment formatting: a toolbar (bold, italic, underline, strikethrough, link, highlight, code, quote, lists) and a **+** menu (headings, mention, emoji, embed link, table, divider, quote, code block, image, attach files). Shortcuts: Ctrl/⌘ + B, I, U, K, E. Descriptions show the same formatting.
- A YouTube, Vimeo or Loom link on its own line shows the video.
- Hover a comment to react (👍 👀 🙌 or any emoji), reply, or open **⋯**: pin it to the top (editors and admins), copy a link to it, get notified about its replies, edit or delete. Replies are one level deep; the comment's author, its followers and everyone who replied are notified. Notifications in the Inbox now open the comment.
- This needs `supabase/migrations/20261104_comment_threads.sql`, a redeploy of the `notify` Edge Function, and a Vercel deploy (the video players need the updated `vercel.json`).

- Ask AI hides passwords, API keys, tokens, private keys, connection strings, database and server settings and IP addresses: they're removed from what the AI reads and masked in its answers, and the answer says how many were hidden. It's also told it can't run anything and to call out destructive commands.
- Ask AI answers with commands show a reminder to check them; commands that delete, overwrite, reset or force things (like `--prune`, `--force`, `migrate:fresh`, `DROP`, `rm -rf`) are listed in red with what they do.
- Super admins see each Ask AI question (with secrets hidden), who asked it and on which task, under **Ask AI usage → Recent questions**. This needs `supabase/migrations/20261104_ask_ai_security.sql` and a redeploy of the `ask-ai` Edge Function.

### Changed

- Ask AI answers are shown formatted (bold, code, lists and code blocks), like comments.
- Pasting or dropping a file into the comment box adds it to that comment instead of the task's Attachments. Pasting anywhere else in the task panel still attaches to the task.
- Deleting a comment, or removing a file from one, now asks you to confirm first.

## 1.7.0 — 2026-10-30

### Added

- Task attachments and project reference files can be kept in Google Drive instead of Supabase Storage. New uploads go to a Drive folder once it's set up (see "Files in Google Drive" in the README); files uploaded before stay in Supabase Storage and keep working. Until it's set up, nothing changes.
- This needs `supabase/migrations/20261030_google_drive_files.sql`, the Google and `SUPABASE_SERVICE_ROLE_KEY` / `CRON_SECRET` settings in Vercel, and, for Ask AI to read files in Drive, the same Google settings as Supabase secrets and a redeploy of the `ask-ai` Edge Function.

## 1.6.0 — 2026-10-28

### Added

- Auto delete now also covers single tasks: with it on, a task's or subtask's attachments are deleted 2 days after it's completed, even while its project is still open. A file added after completion gets its own 2 days, and reopening the task keeps its files. Tasks completed before this update count from the day it's installed. The File cleanup page lists tasks due now and coming up, and a completed task says when its attachments go.
- These need `supabase/migrations/20261020_task_file_cleanup.sql` and a redeploy of the `file-cleanup` Edge Function.
- Every task shows the date it was created: a **Created** column in the List view (hidden on narrow screens), a "Created" line on Board cards, and a Created row in the task panel. Hover any of them for the exact time. Tasks were always stamped with this date, so existing tasks show theirs too.

### Changed

- The project's **About** button has moved into the **⋯** menu, as **About this project** (it replaces the menu's "Project details" item, which opened the same window).

### Fixed

- A task's completion time can no longer be changed by editing it directly; only completing the task sets it.

## 1.5.1 — 2026-10-17

### Fixed

- Image attachments use far less of the Supabase download quota. The attachment grid shows a small thumbnail (480px) instead of the full image, which now loads only when you open it. Images attached before this update keep showing at full size in the grid.
- Reopening a task no longer downloads its images again: file links are reused for the session, so the browser serves them from its cache.
- Uploaded files are marked as never changing, so browsers keep them instead of checking again every hour.

## 1.5.0 — 2026-10-15

### Added

- A header bar above every page, with a search field that opens task search (**Ctrl K** / **⌘K** still works).
- The page behind task search is blurred while it's open, and the search box sits in the middle of the screen.

### Changed

- Profile settings and **Sign out** moved from the bottom of the sidebar to a menu under your name and avatar in the header.
- **Search** is no longer in the sidebar; use the header's search field or **Ctrl K** / **⌘K**.

## 1.4.0 — 2026-10-15

### Added

- Every task has a short ID like **866b1c2jx**. **Copy task ID** in a task's **⋯** menu copies it.
- **Search** (sidebar, or **Ctrl K** / **⌘K** anywhere): find any task in the current workspace by title or by its ID (the whole ID or its first 4+ characters), including completed tasks, subtasks and archived projects, and open it. Needs `supabase/migrations/20261016_task_search.sql`.

## 1.3.0 — 2026-10-15

### Changed

- Deleting a section (column) that has tasks now asks where to move them, and keeps them. Deleting the tasks as well takes a second, explicit confirmation. Needs `supabase/migrations/20261016_move_tasks_on_section_delete.sql`.

### Added

- Unread notifications show in the browser tab like Facebook: a red dot on the Kahon icon and the count in the title, e.g. **(3) Kahon**.
- A short chime when a new notification arrives while Kahon is open, played once even with several tabs open. Turn it off under **Settings → Notifications → Notification sound** (per browser).

## 1.2.0 — 2026-10-15

### Added

- Super admin **File cleanup**: a switch that deletes task attachments and project reference files from projects 2 days after they're marked **Complete**. Off by default. Projects, tasks and comments stay, and reopening a project before then keeps its files. The page shows what's due now, what's coming up and what was deleted; turning it on or off is recorded in **Recent admin actions**.
- **About this project** says when a completed project's files will be deleted while auto delete is on.
- These need `supabase/migrations/20261015_file_cleanup.sql` and the `file-cleanup` Edge Function (`npx supabase functions deploy file-cleanup --no-verify-jwt`).

## 1.1.0 — 2026-10-10

### Added

- Super admin **Security**: super admins and accounts without two-factor, unconfirmed sign-ups (with **Resend confirmation**), new accounts this week, workspaces with no admin, and a log of super admin actions.
- Super admin **Errors**: errors people hit in their browser, grouped by message, with the page, app version and stack.
- Super admin **Ask AI usage**: requests and tokens by day, person and workspace, and who hit the daily limit.
- Super admin **Emails sent**: emails by type and day, and who sends the most invitations.
- These need `supabase/migrations/20261010_admin_tools.sql`. They report on accounts and activity, never on what's inside a workspace's projects.
- **All workspaces** (super admins only): every workspace on Kahon with its admins, people, projects, open tasks, pending invitations and last activity. View only. Requires running `supabase/migrations/20261010_admin_workspaces.sql`.

### Changed

- **All users** moves to its own **Super admin** section in the sidebar, shown only to super admins.

## 1.0.0 — 2026-10-10

### Added

- **Workspaces**: one per company or team, so one account can work for several (say, Loop, NCP and Des Allen) without their projects, people or tasks ever mixing. Switch between them at the top of the sidebar. Anyone can start a workspace and becomes its admin; admins invite people (who join when they accept) and create projects. **Workspace settings** has the member list, roles and pending invitations.
- **Home**, **My tasks** and **Inbox** show every workspace together, tagged by company, with chips to show just one.
- Emails about a project start with its workspace's name, as "[Loop] Ana assigned you…", and reminder digests name it next to each task.

### Changed

- Existing projects are all in one workspace called "My workspace"; rename it in **Workspace settings**. Project admins became its admins; everyone else in a project became a member.
- Only workspace admins can create or duplicate projects.
- Adding someone to a project from outside its workspace invites them to the workspace too, and only a workspace admin can do it.
- Invitations are accepted in the app (Join or Decline at the top of the sidebar) instead of joining automatically at sign-up.
- Tasks can only be moved to projects in the same workspace.
- Deleting your account is refused while you're the only admin of a workspace with other people in it. A project only you were in passes to a workspace admin instead of being deleted.
- Requires running `supabase/migrations/20261010_workspaces.sql` and redeploying the `notify`, `delete-account` and `reminders` functions.

### Security

- Nobody can add you to a workspace without your say: invitations wait until you accept them signed in with the invited, confirmed email address. Otherwise anyone, since sign-up is open, could pull a person into their workspace and see their profile.
- Inviting someone replies the same way whether or not they have an account, so it can't be used to find out who uses Kahon.
- Removing someone from a workspace removes them from all its projects at once.

## 0.5.0 — 2026-10-10

### Added

- **Reference files for Ask AI**: project admins can add up to 6 specs, briefs or style guides (PDF, Word, Excel, PowerPoint, text, Markdown, CSV) in **About this project**. Ask AI now reads the project's description, status, dates, links and the text of these files on every task in the project. Requires running `supabase/migrations/20261009_project_files.sql` and redeploying the `ask-ai` function.
- **Home** page: your day in one line, a week strip of what's due (pick a day to see it), **Up next** (overdue, today and this week, closable right there), **Waiting on others** (open tasks you handed off), project cards with progress and status, your @mentions, private **Notes** and a **Team pulse**. My tasks moves to `/my-tasks`. Notes need `supabase/migrations/20261009_home_notepad.sql`; until it's run, they're kept in the browser only.
- **My tasks** has List, Board and Calendar views. The list is a table with due date, project, collaborators and priority columns, grouped by due date.
- Super admins can view all workspace accounts, email/MFA status, project counts and sign-in dates from **All users**.
- Project roles: each member is a **Project admin**, **Editor**, **Commenter** or **Viewer**, chosen when adding them and changeable from **Members**. Commenters can read and comment; viewers can only read.
- People assigned to a task are notified in their inbox and by email when someone changes it (renames, completes, reschedules, moves it, and so on), as they already were for comments.

- Attached images are cleaned and compressed before upload: location and camera data (EXIF) is removed, and large photos are resized to at most 3200 px and re-encoded, so a 60 MB photo uploads as a few MB. Images up to 100 MB can be attached.
- Attachments are checked to really be the file type their name says (a renamed `.exe` or HTML file is refused), and file names are cleaned of path and hidden characters.

### Changed

- Pages use the full width of the window instead of stopping at 1400 px, so wide screens no longer leave an empty strip on the right of **My tasks**, **All users** and project lists.
- Existing members are now **Editors** and owners are **Project admins**; what they can do is unchanged. Requires running `supabase/migrations/20261009_project_roles.sql` and redeploying the `notify` function.

### Security

- Signing up with an invited email address joins the project only after the address is confirmed, so someone else can't register it first and take the seat.
- A task can only be assigned to people in its project, so assignment, comment and reminder emails can't be sent to people outside it.
- Attachment and reference file paths are checked strictly, so Ask AI and account deletion can't reach another project's files.
- Inbox notifications can only be created by the app itself, not sent to anyone through the API.
- Invitation emails are limited to 50 per person per day (set `INVITE_DAILY_LIMIT` to change it).
- With two-factor on, a password alone no longer opens your notes or inbox, or changes your profile.
- Duplicating a task whose assignee has left the project leaves the copy unassigned.
- Requires running `supabase/migrations/20261010_security_hardening.sql` and redeploying the `ask-ai`, `delete-account` and `notify` functions.

## 0.4.1 — 2026-10-08

### Fixed

- Lists in comments (like an Ask AI answer posted as a comment) no longer squeeze their text into a narrow column.
- **Edit** and **Delete** on a comment sit together, as do **Cancel** and **Save** while editing one.
- Ask AI's **Stop** button no longer stretches across the answer box.

## 0.4.0 — 2026-10-08

### Added

- **Forgot password** on the sign-in page: get an email link and set a new password.
- **Invite by email**: add anyone to a project, even without a Kahon account. They get an invitation email and join the project automatically when they sign up. Owners can resend or cancel invitations from the members list.
- **Sign in with Google**, once it's switched on for the workspace.
- **Search and filters** on every project: search titles, descriptions and subtasks, and filter by assignee, priority, due date and labels.
- **Labels**: create colored labels for a project (⋯ → Labels), add them to tasks, and see them on cards and rows.
- **More than one assignee**: add people under **Also assigned**. They see the task in My tasks and get notified like the main assignee.
- **Repeating tasks**: set a task to repeat daily, on weekdays, weekly, monthly or yearly. Completing it creates the next one with the due date moved on.
- **Bulk actions** in the List view: select tasks to complete, move, assign, date or delete them together.
- **Subtask details**: give subtasks an assignee and due date right from the task, and open them by clicking their name.
- **Duplicate and move tasks**: from a task's ⋯ menu, duplicate it (with subtasks and labels) or move it to another project (with subtasks, comments and attachments). Copy a link to a task too.
- **Duplicate and archive projects**: copy a project's sections, labels and open tasks into a new one, or archive a project to tuck it away without deleting anything.
- **Calendar view**: see a project's tasks by due date and drag them to another day.
- **Inbox**: notifications in Kahon when you're assigned, mentioned, added to a project, get a comment on your task, or have something due. The sidebar shows how many are unread.
- **@mentions** in comments: type @ to pick a teammate. They get notified in the Inbox and by email.
- **Due-date reminders**: a morning email and Inbox notifications for tasks due today, due tomorrow or overdue.
- **Activity history** on every task: who changed what, and when.
- **Edit comments** you wrote.
- **Formatting** in descriptions and comments: **bold**, *italic*, `code`, lists and links.
- **Light or dark theme** in Settings → Display, or follow your device.
- **Ask AI reads attachments**: the text of Word (.docx), Excel (.xlsx), OpenDocument spreadsheets, PowerPoint (.pptx), PDF and text files attached to the task (not images or older .doc/.xls/.ppt files).

### Fixed

- Notification emails and Ask AI now also require the two-factor code when it's turned on, like the rest of the app.
- If Kahon hits an unexpected error, it shows a way to reload instead of a blank page, and the error is recorded so it can be fixed.

## 0.3.0 — 2026-10-08

### Added

- **Settings**: click your name in the sidebar (or the gear) to open Settings. **Profile** has your photo, full name, job title, department or team, location, time zone, an "About me" and your avatar color. **Notifications** has the email notifications switch (it was the bell in the sidebar). **Account** lets you change your password and sign out.
- **Profile photos**: upload a photo and it replaces your initials everywhere. Photos are cropped to a square and resized automatically.
- **Teammate profiles**: click someone in a project's members list to see their role, team, local time, location and "About me".
- **Project details**: an **About** button on every project shows its description, status (On track, At risk, Off track, On hold, Complete), start and due dates, and links such as the spec, design file or repository. Owners can edit them; the status, dates and first line of the description also show under the project name.

### Changed

- Projects now open in **Board** view. Switch to List from the header; links to a list view keep working.
- **Hide completed** moved from the project header into the project's **⋯** menu, which every member can now open (color and Delete project stay owner-only). Kahon remembers the setting for each project, and a "Completed hidden · Show" chip in the header shows when it's on.
- Everyone has been given a new avatar color, spread across a wider palette of 12 so teammates are easier to tell apart. Pick your own in Settings.

### Fixed

- People can no longer change the email on their profile. Members are added by email, so a changeable one could have let someone take a teammate's place.

## 0.2.0 — 2026-10-08

### Added

- **Ask AI** in every task: one click to **Summarize** the task, suggest **Next steps** or **Suggest subtasks**, or ask your own question. The AI reads the task's details, subtasks and comments (not attachment contents) and answers as it writes. Suggested subtasks can be added in one click, and any answer can be posted as a comment. Each person can ask up to 30 times a day.
- **File previews**: Word documents (.docx), spreadsheets (.xlsx, .xls, .ods, .csv), slides (.pptx), PDFs and text files attached to a task now open in a viewer inside Kahon instead of downloading. Spreadsheets with several sheets get a tab for each. Older formats (.doc, .ppt, .odt, .odp, .rtf) still download.
- **What's new**: click the version number in the footer to see what changed in each release.
- When a newer version of Kahon is deployed while you have it open, a banner offers to reload.

## 0.1.0 — 2026-10-08

### Added

- Projects with sections and tasks, in a **List** view and a **Board** view. Tasks have an assignee, due date, priority, subtasks and comments, and changes show up live for everyone in the project.
- **My tasks**: everything assigned to you across projects.
- Drag and drop to reorder tasks and move them between sections in both views, and to reorder sections.
- **Attachments** on tasks: images, PDFs, documents, spreadsheets and slides up to 25 MB, added by browsing, dragging onto the task or pasting.
- **Email notifications** when you're assigned a task, added to a project, or someone comments on a task you're assigned to or created. Turn them off in Settings → Notifications.
- **Multiple owners**: a project owner can make other members owners too. A project always keeps at least one owner.
- Completing a task completes its subtasks.
