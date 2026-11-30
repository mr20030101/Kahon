// Kahon notification emails, sent through Resend.
//
// The app calls this after an action with only an event type and an id. Recipients
// and content are always looked up here, from the database, so a caller can't use
// this to email arbitrary people or text: they must be signed in (with two-factor if
// it's on), be a member of the project, and (for comments) be the comment's author.
// Emails about a project name its workspace in the subject, as "[Loop] ...", since one
// person can work in several companies' workspaces.
//
// Secrets: RESEND_API_KEY, EMAIL_FROM ("Kahon <notifications@yourdomain.com>"),
// APP_URL ("https://kahon.example.workers.dev"). SUPABASE_URL and
// SUPABASE_SERVICE_ROLE_KEY are provided by Supabase automatically.

import type { SupabaseClient } from 'npm:@supabase/supabase-js@2';
import { CORS, json, requireUser } from '../_shared/auth.ts';
import { APP_URL, type Email, plainText, sendEmail } from '../_shared/email.ts';

// At most one email per kind, item and person in this window.
const DEDUPE_MINUTES = 10;
// Re-sending an invitation is allowed this often.
const INVITE_RESEND_MINUTES = 5;
// Invitation emails go to addresses outside Kahon, so each person may send this many a day.
const INVITE_DAILY_LIMIT = Number(Deno.env.get('INVITE_DAILY_LIMIT') ?? 50);
// A task_updated email lists the changes its sender made in this window.
const CHANGES_MINUTES = 5;
const MENTION = /@\[[^\]]{1,120}\]\(([0-9a-f-]{36})\)/g;

type Admin = SupabaseClient;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  try {
    const auth = await requireUser(req);
    if ('response' in auth) return auth.response;
    const body = await req.json().catch(() => ({}));
    const handler = HANDLERS[body?.type as keyof typeof HANDLERS];
    if (!handler) return json({ error: 'Unknown notification type' }, 400);

    const sent = await handler(auth.admin, auth.user.id, body);
    return json({ sent });
  } catch (err) {
    console.error(err);
    return json({ error: 'Could not send notification' }, 500);
  }
});

const HANDLERS = {
  // {}: a sample email to the caller's own address, to check delivery end to end.
  async test(admin: Admin, actorId: string) {
    const { data: me } = await admin.from('profiles').select('id, email, full_name').eq('id', actorId).single();
    if (!me?.email) return 0;
    return deliver(admin, me, 'test', me.id, {
      subject: 'Kahon test email',
      heading: 'Email is working',
      intro: `Hi ${me.full_name || 'there'}, this is a test from Kahon. If you can read this, notification emails are set up correctly.`,
      cta: 'Open Kahon',
      url: APP_URL || 'https://resend.com',
    }, 1); // test sends may repeat after a minute
  },

  // { task_id, user_id? }: email the task's assignee, or `user_id` when they were added as
  // an extra assignee (only if they really are one).
  async task_assigned(admin: Admin, actorId: string, { task_id, user_id }: { task_id?: string; user_id?: string }) {
    const task = await getTask(admin, task_id);
    if (!task || !(await isMember(admin, task.project_id, actorId))) return 0;
    let recipient = task.assignee_id;
    if (user_id) {
      const { count } = await admin.from('task_assignees').select('user_id', { count: 'exact', head: true })
        .eq('task_id', task.id).eq('user_id', user_id);
      recipient = count ? user_id : null;
    }
    return send(admin, {
      kind: 'task_assigned', refId: task.id, recipientIds: [recipient], actorId, workspace: task.project.workspace?.name,
      build: (actor) => ({
        subject: `${actor} assigned you "${task.title}"`,
        heading: 'You have a new task',
        intro: `${actor} assigned you a task in ${task.project.name}.`,
        quote: task.title,
        cta: 'Open task',
        url: `${APP_URL}/p/${task.project_id}?task=${task.id}`,
      }),
    });
  },

  // { task_id }: email the task's assignees what the caller just changed on it. Keyed by task,
  // so a run of edits sends one email. Someone the caller just assigned gets task_assigned instead.
  async task_updated(admin: Admin, actorId: string, { task_id }: { task_id?: string }) {
    const task = await getTask(admin, task_id);
    if (!task || !(await canEdit(admin, task.project_id, actorId))) return 0;
    const since = new Date(Date.now() - CHANGES_MINUTES * 60_000).toISOString();
    const { data: rows } = await admin.from('task_activity').select('field, new_value')
      .eq('task_id', task.id).eq('actor_id', actorId).neq('field', 'created').gte('created_at', since)
      .order('created_at');
    if (!rows?.length) return 0;

    // The latest change per field, in the order they were first made.
    const latest = new Map<string, string | null>();
    for (const r of rows) latest.set(r.field, r.new_value);
    const assigned = latest.get('assignee') ?? null;
    const { data: names } = assigned
      ? await admin.from('profiles').select('full_name, email').eq('id', assigned).maybeSingle()
      : { data: null };
    const changes = [...latest].map(([field, value]) => describeChange(field, value, names?.full_name || names?.email));

    const { data: extra } = await admin.from('task_assignees').select('user_id').eq('task_id', task.id);
    const recipients = [task.assignee_id, ...(extra ?? []).map((a) => a.user_id)].filter((id) => id !== assigned);

    return send(admin, {
      kind: 'task_updated', refId: task.id, recipientIds: recipients, actorId, workspace: task.project.workspace?.name,
      build: (actor) => ({
        subject: `${actor} updated "${task.title}"`,
        heading: 'Task updated',
        intro: `${actor} made changes to "${task.title}" in ${task.project.name}, a task you're assigned to.`,
        quote: changes.join('\n'),
        cta: 'Open task',
        url: `${APP_URL}/p/${task.project_id}?task=${task.id}`,
      }),
    });
  },

  // { project_id, user_id }: email someone the project owner just added.
  async member_added(admin: Admin, actorId: string, { project_id, user_id }: { project_id?: string; user_id?: string }) {
    if (!project_id || !user_id) return 0;
    const { data: rows } = await admin.from('project_members').select('user_id, role')
      .eq('project_id', project_id).in('user_id', [actorId, user_id]);
    const actorIsOwner = rows?.some((r) => r.user_id === actorId && r.role === 'owner');
    const added = rows?.some((r) => r.user_id === user_id);
    if (!actorIsOwner || !added) return 0;
    const { data: project } = await admin.from('projects').select('id, name, workspace:workspaces(name)').eq('id', project_id).single();
    if (!project) return 0;
    return send(admin, {
      kind: 'member_added', refId: project.id, recipientIds: [user_id], actorId, workspace: one(project.workspace)?.name,
      build: (actor) => ({
        subject: `${actor} added you to ${project.name}`,
        heading: `You've joined ${project.name}`,
        intro: `${actor} added you to the ${project.name} project on Kahon. You can now see and work on its tasks.`,
        cta: 'Open project',
        url: `${APP_URL}/p/${project.id}`,
      }),
    });
  },

  // { comment_id }: email people @mentioned in it (if they're in the project), then the
  // task's assignees and creator, except the commenter. For a reply, also the comment it answers'
  // author, the people following that comment and the others who replied, if still in the project.
  async comment_added(admin: Admin, actorId: string, { comment_id }: { comment_id?: string }) {
    if (!comment_id) return 0;
    const { data: comment } = await admin.from('comments').select('id, body, author_id, task_id, parent_id').eq('id', comment_id).single();
    if (!comment || comment.author_id !== actorId) return 0;
    const task = await getTask(admin, comment.task_id);
    if (!task) return 0;

    const text = plainText(comment.body);
    const quote = text.length > 600 ? `${text.slice(0, 600)}…` : text;
    const url = `${APP_URL}/p/${task.project_id}?task=${task.id}&comment=${comment.id}`;

    const tagged = [...new Set([...comment.body.matchAll(MENTION)].map((m) => m[1]))];
    const { data: members } = tagged.length
      ? await admin.from('project_members').select('user_id').eq('project_id', task.project_id).in('user_id', tagged)
      : { data: [] };
    const mentioned = (members ?? []).map((m) => m.user_id);

    const { data: extra } = await admin.from('task_assignees').select('user_id').eq('task_id', task.id);
    const thread: string[] = [];
    if (comment.parent_id) {
      const [{ data: parent }, { data: following }, { data: replies }] = await Promise.all([
        admin.from('comments').select('author_id').eq('id', comment.parent_id).single(),
        admin.from('comment_followers').select('user_id').eq('comment_id', comment.parent_id),
        admin.from('comments').select('author_id').eq('parent_id', comment.parent_id),
      ]);
      const ids = [parent?.author_id, ...(following ?? []).map((f) => f.user_id), ...(replies ?? []).map((r) => r.author_id)]
        .filter(Boolean) as string[];
      const { data: inProject } = ids.length
        ? await admin.from('project_members').select('user_id').eq('project_id', task.project_id).in('user_id', ids)
        : { data: [] };
      thread.push(...(inProject ?? []).map((m) => m.user_id));
    }
    const followers = [...new Set([task.assignee_id, task.created_by, ...(extra ?? []).map((a) => a.user_id), ...thread])]
      .filter((id) => id && !mentioned.includes(id));

    let sent = await send(admin, {
      kind: 'mentioned', refId: comment.id, recipientIds: mentioned, actorId, workspace: task.project.workspace?.name,
      build: (actor) => ({
        subject: `${actor} mentioned you on "${task.title}"`,
        heading: 'You were mentioned',
        intro: `${actor} mentioned you in a comment on "${task.title}" in ${task.project.name}.`,
        quote, cta: 'Reply in Kahon', url,
      }),
    });
    sent += await send(admin, {
      // Keyed by task, so a burst of comments sends one email, not one per comment.
      kind: 'comment_added', refId: task.id, recipientIds: followers, actorId, workspace: task.project.workspace?.name,
      build: (actor) => ({
        subject: comment.parent_id ? `${actor} replied to a comment on "${task.title}"` : `${actor} commented on "${task.title}"`,
        heading: comment.parent_id ? 'New reply' : 'New comment',
        intro: comment.parent_id
          ? `${actor} replied to a comment on "${task.title}" in ${task.project.name}.`
          : `${actor} commented on "${task.title}" in ${task.project.name}.`,
        quote, cta: 'Reply in Kahon', url,
      }),
    });
    return sent;
  },

  // { invitation_id }: email someone outside the workspace who was invited to a project (and with it, the workspace).
  async invited(admin: Admin, actorId: string, { invitation_id }: { invitation_id?: string }) {
    if (!invitation_id) return 0;
    const { data: invite } = await admin.from('invitations')
      .select('id, email, project_id, last_sent_at, project:projects(name, workspace:workspaces(name))').eq('id', invitation_id).single();
    if (!invite) return 0;
    const { count } = await admin.from('project_members').select('user_id', { count: 'exact', head: true })
      .eq('project_id', invite.project_id).eq('user_id', actorId).eq('role', 'owner');
    if (!count) return 0;
    if (invite.last_sent_at && Date.now() - new Date(invite.last_sent_at).getTime() < INVITE_RESEND_MINUTES * 60_000) return 0;
    if (await overInviteLimit(admin, actorId)) return 0;

    const { data: actor } = await admin.from('profiles').select('full_name, email').eq('id', actorId).single();
    const who = actor?.full_name || actor?.email || 'A teammate';
    const proj = one(invite.project);
    const project = proj?.name ?? 'a project';
    const workspace = one(proj?.workspace)?.name;
    await sendEmail(invite.email, inviteEmail(await hasAccount(admin, invite.email), invite.email, who,
      `the ${project} project${workspace ? ` in the ${workspace} workspace` : ''}`, project));
    await admin.from('invitations').update({ last_sent_at: new Date().toISOString() }).eq('id', invite.id);
    // Logged against the sender, for the daily limit.
    await admin.from('email_log').insert({ kind: 'invited', ref_id: invite.id, recipient_id: actorId });
    return 1;
  },

  // { invitation_id }: email someone invited to a workspace.
  async workspace_invited(admin: Admin, actorId: string, { invitation_id }: { invitation_id?: string }) {
    if (!invitation_id) return 0;
    const { data: invite } = await admin.from('workspace_invitations')
      .select('id, email, workspace_id, last_sent_at, workspace:workspaces(name)').eq('id', invitation_id).single();
    if (!invite || !(await isWorkspaceAdmin(admin, invite.workspace_id, actorId))) return 0;
    if (invite.last_sent_at && Date.now() - new Date(invite.last_sent_at).getTime() < INVITE_RESEND_MINUTES * 60_000) return 0;
    if (await overInviteLimit(admin, actorId)) return 0;

    const { data: actor } = await admin.from('profiles').select('full_name, email').eq('id', actorId).single();
    const who = actor?.full_name || actor?.email || 'A teammate';
    const workspace = one(invite.workspace)?.name ?? 'a workspace';
    await sendEmail(invite.email, inviteEmail(await hasAccount(admin, invite.email), invite.email, who,
      `the ${workspace} workspace`, workspace));
    await admin.from('workspace_invitations').update({ last_sent_at: new Date().toISOString() }).eq('id', invite.id);
    await admin.from('email_log').insert({ kind: 'invited', ref_id: invite.id, recipient_id: actorId });
    return 1;
  },
};

const one = <T,>(v: T | T[] | null | undefined) => (Array.isArray(v) ? v[0] : v);

async function isWorkspaceAdmin(admin: Admin, workspaceId: string, userId: string) {
  const { count } = await admin.from('workspace_members').select('user_id', { count: 'exact', head: true })
    .eq('workspace_id', workspaceId).eq('user_id', userId).eq('role', 'admin');
  return (count ?? 0) > 0;
}

// Invitations are accepted in the app, so the email asks people to sign in (or sign up) and
// accept; it never says they've already joined. Sent the same way whether or not the address
// has an account, apart from the button.
function inviteEmail(existing: boolean, email: string, who: string, what: string, name: string): Email {
  return {
    subject: `${who} invited you to ${name} on Kahon`,
    heading: `Join ${name} on Kahon`,
    intro: existing
      ? `${who} invited you to ${what} on Kahon. Sign in as ${email} and accept the invitation at the top of the sidebar.`
      : `${who} invited you to ${what} on Kahon, where teams plan and track their work. Create your account with this email address (${email}), then accept the invitation at the top of the sidebar.`,
    cta: existing ? 'Open Kahon' : 'Create your account',
    url: existing ? (APP_URL || 'https://kahon.app') : `${APP_URL}/?signup=${encodeURIComponent(email)}`,
    footer: `You got this because ${who} invited ${email}. If you don't want to join, ignore this email or decline the invitation.`,
  };
}

async function hasAccount(admin: Admin, email: string) {
  const { count } = await admin.from('profiles').select('id', { count: 'exact', head: true }).eq('email', email);
  return (count ?? 0) > 0;
}

// Project and workspace invitations share one daily limit per sender.
async function overInviteLimit(admin: Admin, actorId: string) {
  const { count } = await admin.from('email_log').select('id', { count: 'exact', head: true })
    .eq('kind', 'invited').eq('recipient_id', actorId).gte('sent_at', new Date(Date.now() - 86_400_000).toISOString());
  return (count ?? 0) >= INVITE_DAILY_LIMIT;
}

async function getTask(admin: Admin, id?: string) {
  if (!id) return null;
  const { data } = await admin.from('tasks')
    .select('id, title, project_id, assignee_id, created_by, project:projects(name, workspace:workspaces(name))')
    .eq('id', id).single();
  return data as null | {
    id: string; title: string; project_id: string; assignee_id: string | null; created_by: string | null;
    project: { name: string; workspace: { name: string } | null };
  };
}

async function isMember(admin: Admin, projectId: string, userId: string) {
  const { count } = await admin.from('project_members').select('user_id', { count: 'exact', head: true })
    .eq('project_id', projectId).eq('user_id', userId);
  return (count ?? 0) > 0;
}

// Project admins and editors; commenters and viewers can't change tasks.
async function canEdit(admin: Admin, projectId: string, userId: string) {
  const { count } = await admin.from('project_members').select('user_id', { count: 'exact', head: true })
    .eq('project_id', projectId).eq('user_id', userId).in('role', ['owner', 'editor']);
  return (count ?? 0) > 0;
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// One line of a task_updated email, from a task_activity row.
function describeChange(field: string, value: string | null, assigneeName?: string | null) {
  switch (field) {
    case 'title': return `Renamed to "${value}"`;
    case 'description': return 'Edited the description';
    case 'assignee': return value ? `Assigned to ${assigneeName || 'someone else'}` : 'Unassigned';
    case 'due_date': return value ? `Due date set to ${formatDate(value)}` : 'Due date removed';
    case 'priority': return value ? `Priority set to ${value}` : 'Priority removed';
    case 'completed': return value === 'true' ? 'Marked complete' : 'Reopened';
    case 'section': return `Moved to ${value}`;
    case 'project': return `Moved to the ${value} project`;
    case 'recurrence': return `Set to repeat ${value}`;
    default: return `Changed ${field}`;
  }
}

// Emails each recipient once (never the actor, never someone who opted out, never
// twice inside the dedupe window) and logs it. Returns how many were sent.
async function send(admin: Admin, opts: {
  kind: string; refId: string; recipientIds: (string | null)[]; actorId: string; workspace?: string;
  build: (actor: string) => Email;
}) {
  const ids = [...new Set(opts.recipientIds.filter((id): id is string => !!id && id !== opts.actorId))];
  if (!ids.length) return 0;
  const { data: people } = await admin.from('profiles')
    .select('id, email, full_name, email_notifications').in('id', [...ids, opts.actorId]);
  const actor = people?.find((p) => p.id === opts.actorId);
  const email = opts.build(actor?.full_name || actor?.email || 'Someone');
  if (opts.workspace) email.subject = `[${opts.workspace}] ${email.subject}`;

  let sent = 0;
  for (const person of people ?? []) {
    if (!ids.includes(person.id) || !person.email || !person.email_notifications) continue;
    try {
      sent += await deliver(admin, person, opts.kind, opts.refId, email);
    } catch (err) {
      console.error(err); // one failed recipient shouldn't stop the rest
    }
  }
  return sent;
}

// Sends one email unless the same kind/item/person was sent inside the dedupe
// window, then logs it. Returns 1 when sent, 0 when skipped.
async function deliver(
  admin: Admin, person: { id: string; email: string }, kind: string, refId: string, email: Email,
  dedupeMinutes = DEDUPE_MINUTES,
) {
  const since = new Date(Date.now() - dedupeMinutes * 60_000).toISOString();
  const { count } = await admin.from('email_log').select('id', { count: 'exact', head: true })
    .eq('kind', kind).eq('ref_id', refId).eq('recipient_id', person.id).gte('sent_at', since);
  if (count) return 0;

  await sendEmail(person.email, email);
  await admin.from('email_log').insert({ kind, ref_id: refId, recipient_id: person.id });
  return 1;
}

