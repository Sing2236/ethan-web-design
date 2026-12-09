import { neon } from '@neondatabase/serverless';

export type StudioEntry = {
  id: number;
  kind: 'work' | 'task' | 'business';
  title: string;
  detail: string | null;
  status: 'done' | 'active' | 'todo';
  created_at: string;
};

export type StudioUser = {
  id: number;
  email: string;
  password_hash: string;
};

let client: any = null;
let schemaPromise: Promise<void> | null = null;

function db() {
  if (client) return client;
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL;
  if (!url) {
    throw new Error('No database URL is configured for the studio dashboard.');
  }
  client = neon(url);
  return client as any;
}

const seedEntries: Array<
  [StudioEntry['kind'], string, string, StudioEntry['status']]
> = [
  [
    'work',
    'Dark carousel homepage',
    'Rebuilt the marketing site around a draggable phone showcase with real client and concept previews.',
    'done',
  ],
  [
    'work',
    'Hidden-until-interaction nav',
    'The floating glass nav stays out of the way until the first pointer, touch, or key event.',
    'done',
  ],
  [
    'work',
    'New HDD logo and favicon',
    'Recreated the cream HDD wordmark from the reference and added a matching favicon.',
    'done',
  ],
  [
    'work',
    'Google Calendar booking',
    'Every booking CTA opens the appointment schedule; the email form is the fallback.',
    'done',
  ],
  [
    'work',
    'Production email',
    'Switched the public address to ethan@huynhdigitaldfw.com across the site.',
    'done',
  ],
  [
    'work',
    'Scale Infrastructure package',
    'Added a custom no-code cloud backend offering to the plans and pricing.',
    'done',
  ],
  [
    'work',
    'Sales script for the appointment setter',
    'Wrote the opener, qualification, pitch, objection handling, and booking confirmation.',
    'done',
  ],
  [
    'work',
    'Domain and SSL',
    'Attached huynhdigitaldfw.com and www to Vercel; certificates issued for both.',
    'done',
  ],
  [
    'work',
    'Live in production',
    'The redesign is deployed; the vercel.app alias tracks the latest production build.',
    'done',
  ],
  [
    'business',
    'Application',
    'Choose your plan and complete your business details.',
    'active',
  ],
  [
    'business',
    'Plan & payment',
    'Confirm your plan during checkout.',
    'todo',
  ],
  [
    'business',
    'State filing',
    'State filing is tracked separately and stays in the background.',
    'todo',
  ],
  [
    'business',
    'Documents',
    'Your business documents stay together here.',
    'todo',
  ],
  [
    'business',
    'Contracts',
    'Draft, track, and organize agreements in one place.',
    'todo',
  ],
  [
    'business',
    'People',
    'Keep stakeholders close with shared context for every project.',
    'todo',
  ],
  [
    'task',
    'Wait for the Squarespace DNS cache to expire',
    'The old 4-hour TTL still serves the Squarespace page. Vercel already sees the correct records.',
    'active',
  ],
  [
    'task',
    'Verify the Google Ads call extension',
    'The call asset was disapproved. A matching phone number on the site is likely required.',
    'todo',
  ],
  [
    'task',
    'Add the business phone number to the site',
    'Needed for Google Ads and for visitors who want to call instead of email.',
    'todo',
  ],
  [
    'task',
    'Set the primary domain and www redirect in Vercel',
    'Choose huynhdigitaldfw.com as primary and redirect www once DNS settles.',
    'todo',
  ],
];

async function createSchema() {
  const sql = db();
  await sql`
    create table if not exists studio_users (
      id serial primary key,
      email text unique not null,
      password_hash text not null,
      created_at timestamptz not null default now()
    )
  `;
  await sql`
    create table if not exists studio_sessions (
      token text primary key,
      user_id integer not null references studio_users(id) on delete cascade,
      expires_at timestamptz not null
    )
  `;
  await sql`
    create table if not exists studio_entries (
      id serial primary key,
      kind text not null default 'work',
      title text not null,
      detail text,
      status text not null default 'done',
      created_at timestamptz not null default now()
    )
  `;

  const rows = await sql`select count(*)::int as count from studio_entries`;
  if (Number(rows[0]?.count ?? 0) === 0) {
    for (const [kind, title, detail, status] of seedEntries) {
      await sql`
        insert into studio_entries (kind, title, detail, status)
        values (${kind}, ${title}, ${detail}, ${status})
      `;
    }
  }
}

export function ensureStudioSchema() {
  if (!schemaPromise) schemaPromise = createSchema();
  return schemaPromise;
}

export async function getStudioUserCount() {
  await ensureStudioSchema();
  const rows = await db()`select count(*)::int as count from studio_users`;
  return Number(rows[0]?.count ?? 0);
}

export async function getStudioUserByEmail(email: string) {
  await ensureStudioSchema();
  const rows = await db()`select * from studio_users where lower(email) = lower(${email}) limit 1`;
  return (rows[0] as StudioUser | undefined) ?? null;
}

export async function createStudioUser(email: string, passwordHash: string) {
  await ensureStudioSchema();
  const rows = await db()`
    insert into studio_users (email, password_hash)
    values (${email}, ${passwordHash})
    returning id, email, password_hash
  `;
  return rows[0] as StudioUser;
}

export async function createStudioSession(userId: number, token: string) {
  await ensureStudioSchema();
  await db()`
    insert into studio_sessions (token, user_id, expires_at)
    values (${token}, ${userId}, now() + interval '30 days')
  `;
}

export async function getStudioSessionUser(token: string) {
  await ensureStudioSchema();
  const rows = await db()`
    select u.id, u.email
    from studio_sessions s
    join studio_users u on u.id = s.user_id
    where s.token = ${token} and s.expires_at > now()
    limit 1
  `;
  return (rows[0] as { id: number; email: string } | undefined) ?? null;
}

export async function deleteStudioSession(token: string) {
  await ensureStudioSchema();
  await db()`delete from studio_sessions where token = ${token}`;
}

export async function listStudioEntries() {
  await ensureStudioSchema();
  const rows = await db()`
    select id, kind, title, detail, status, created_at
    from studio_entries
    order by created_at desc, id desc
  `;
  return rows as StudioEntry[];
}

export async function addStudioEntry(
  kind: StudioEntry['kind'],
  title: string,
  detail: string,
  status: StudioEntry['status'],
) {
  await ensureStudioSchema();
  await db()`
    insert into studio_entries (kind, title, detail, status)
    values (${kind}, ${title}, ${detail}, ${status})
  `;
}

export async function setStudioEntryStatus(
  id: number,
  status: StudioEntry['status'],
) {
  await ensureStudioSchema();
  await db()`update studio_entries set status = ${status} where id = ${id}`;
}
