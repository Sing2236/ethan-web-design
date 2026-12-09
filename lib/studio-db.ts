import { neon } from '@neondatabase/serverless';

export type StudioEntry = {
  id: number;
  kind: 'work' | 'task' | 'business';
  title: string;
  detail: string | null;
  status: 'done' | 'active' | 'todo';
  created_at: string;
};


export type StudioApplication = {
  id: number;
  business_name: string | null;
  entity_type: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  ein: string | null;
  notes: string | null;
  plan_name: string | null;
  plan_price: string | null;
  plan_cadence: string | null;
  plan_status: string | null;
};

export type StudioContact = {
  id: number;
  name: string;
  role: string | null;
  email: string | null;
  phone: string | null;
  notes: string | null;
  created_at: string;
};

export type StudioContract = {
  id: number;
  title: string;
  counterparty: string | null;
  status: string;
  value: string | null;
  notes: string | null;
  created_at: string;
};

export type StudioDocument = {
  id: number;
  title: string;
  category: string | null;
  url: string | null;
  notes: string | null;
  created_at: string;
};

export type StudioPayment = {
  id: number;
  label: string;
  amount: string | null;
  status: string;
  due_date: string | null;
  notes: string | null;
  created_at: string;
};

export type StudioInvoiceItem = {
  description: string;
  cadence: string;
  amount: number;
};

export type StudioInvoice = {
  id: number;
  number: string | null;
  client_name: string;
  client_email: string | null;
  client_address: string | null;
  issue_date: string;
  due_date: string | null;
  status: 'draft' | 'sent' | 'paid';
  notes: string | null;
  items: StudioInvoiceItem[];
  total: string;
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


  await sql`
    create table if not exists studio_application (
      id integer primary key default 1,
      business_name text,
      entity_type text,
      address text,
      phone text,
      email text,
      website text,
      ein text,
      notes text,
      plan_name text,
      plan_price numeric(10, 2),
      plan_cadence text,
      plan_status text,
      updated_at timestamptz not null default now()
    )
  `;
  await sql`
    create table if not exists studio_contacts (
      id serial primary key,
      name text not null,
      role text,
      email text,
      phone text,
      notes text,
      created_at timestamptz not null default now()
    )
  `;
  await sql`
    create table if not exists studio_contracts (
      id serial primary key,
      title text not null,
      counterparty text,
      status text not null default 'draft',
      value numeric(10, 2),
      notes text,
      created_at timestamptz not null default now()
    )
  `;
  await sql`
    create table if not exists studio_documents (
      id serial primary key,
      title text not null,
      category text,
      url text,
      notes text,
      created_at timestamptz not null default now()
    )
  `;
  await sql`
    create table if not exists studio_payments (
      id serial primary key,
      label text not null,
      amount numeric(10, 2),
      status text not null default 'planned',
      due_date date,
      notes text,
      created_at timestamptz not null default now()
    )
  `;
  await sql`
    create table if not exists studio_invoices (
      id serial primary key,
      number text unique,
      client_name text not null,
      client_email text,
      client_address text,
      issue_date date not null default current_date,
      due_date date,
      status text not null default 'draft',
      notes text,
      items jsonb not null default '[]'::jsonb,
      total numeric(10, 2) not null default 0,
      created_at timestamptz not null default now()
    )
  `;
  await sql`
    insert into studio_application (id) values (1)
    on conflict (id) do nothing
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

export async function getStudioApplication() {
  await ensureStudioSchema();
  const rows = await db()`select * from studio_application where id = 1 limit 1`;
  return (rows[0] as StudioApplication | undefined) ?? null;
}

export async function saveStudioApplication(fields: {
  business_name: string;
  entity_type: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  ein: string;
  notes: string;
  plan_name: string;
  plan_price: string;
  plan_cadence: string;
  plan_status: string;
}) {
  await ensureStudioSchema();
  await db()`
    insert into studio_application (
      id, business_name, entity_type, address, phone, email, website, ein, notes,
      plan_name, plan_price, plan_cadence, plan_status, updated_at
    ) values (
      1, ${fields.business_name}, ${fields.entity_type}, ${fields.address},
      ${fields.phone}, ${fields.email}, ${fields.website}, ${fields.ein},
      ${fields.notes}, ${fields.plan_name},
      ${fields.plan_price === '' ? null : fields.plan_price},
      ${fields.plan_cadence}, ${fields.plan_status}, now()
    )
    on conflict (id) do update set
      business_name = excluded.business_name,
      entity_type = excluded.entity_type,
      address = excluded.address,
      phone = excluded.phone,
      email = excluded.email,
      website = excluded.website,
      ein = excluded.ein,
      notes = excluded.notes,
      plan_name = excluded.plan_name,
      plan_price = excluded.plan_price,
      plan_cadence = excluded.plan_cadence,
      plan_status = excluded.plan_status,
      updated_at = now()
  `;
}

export async function listStudioContacts() {
  await ensureStudioSchema();
  const rows = await db()`select * from studio_contacts order by created_at desc, id desc`;
  return rows as StudioContact[];
}

export async function addStudioContact(fields: {
  name: string;
  role: string;
  email: string;
  phone: string;
  notes: string;
}) {
  await ensureStudioSchema();
  await db()`
    insert into studio_contacts (name, role, email, phone, notes)
    values (${fields.name}, ${fields.role}, ${fields.email}, ${fields.phone}, ${fields.notes})
  `;
}

export async function deleteStudioContact(id: number) {
  await ensureStudioSchema();
  await db()`delete from studio_contacts where id = ${id}`;
}

export async function listStudioContracts() {
  await ensureStudioSchema();
  const rows = await db()`select * from studio_contracts order by created_at desc, id desc`;
  return rows as StudioContract[];
}

export async function addStudioContract(fields: {
  title: string;
  counterparty: string;
  status: string;
  value: string;
  notes: string;
}) {
  await ensureStudioSchema();
  await db()`
    insert into studio_contracts (title, counterparty, status, value, notes)
    values (${fields.title}, ${fields.counterparty}, ${fields.status},
      ${fields.value === '' ? null : fields.value}, ${fields.notes})
  `;
}

export async function deleteStudioContract(id: number) {
  await ensureStudioSchema();
  await db()`delete from studio_contracts where id = ${id}`;
}

export async function listStudioDocuments() {
  await ensureStudioSchema();
  const rows = await db()`select * from studio_documents order by created_at desc, id desc`;
  return rows as StudioDocument[];
}

export async function addStudioDocument(fields: {
  title: string;
  category: string;
  url: string;
  notes: string;
}) {
  await ensureStudioSchema();
  await db()`
    insert into studio_documents (title, category, url, notes)
    values (${fields.title}, ${fields.category}, ${fields.url}, ${fields.notes})
  `;
}

export async function deleteStudioDocument(id: number) {
  await ensureStudioSchema();
  await db()`delete from studio_documents where id = ${id}`;
}

export async function listStudioPayments() {
  await ensureStudioSchema();
  const rows = await db()`select * from studio_payments order by status, due_date nulls last, id desc`;
  return rows as StudioPayment[];
}

export async function addStudioPayment(fields: {
  label: string;
  amount: string;
  status: string;
  due_date: string;
  notes: string;
}) {
  await ensureStudioSchema();
  await db()`
    insert into studio_payments (label, amount, status, due_date, notes)
    values (${fields.label}, ${fields.amount === '' ? null : fields.amount},
      ${fields.status}, ${fields.due_date === '' ? null : fields.due_date}, ${fields.notes})
  `;
}

export async function toggleStudioPayment(id: number, status: string) {
  await ensureStudioSchema();
  const next = status === 'paid' ? 'planned' : 'paid';
  await db()`update studio_payments set status = ${next} where id = ${id}`;
}

export async function deleteStudioPayment(id: number) {
  await ensureStudioSchema();
  await db()`delete from studio_payments where id = ${id}`;
}

function dateOnly(value: unknown): string | null {
  if (!value) return null;
  if (typeof value === 'string') return value.slice(0, 10);
  if (value instanceof Date) {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, '0');
    const day = String(value.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  return null;
}

function normalizeInvoice(row: StudioInvoice): StudioInvoice {
  const items = row.items as unknown;
  const issueDate = row.issue_date as unknown;
  const dueDate = row.due_date as unknown;
  return {
    ...row,
    issue_date: dateOnly(issueDate) ?? '',
    due_date: dateOnly(dueDate),
    items: Array.isArray(items)
      ? (items as StudioInvoiceItem[])
      : typeof items === 'string'
        ? (JSON.parse(items) as StudioInvoiceItem[])
        : [],
  };
}

export async function listStudioInvoices() {
  await ensureStudioSchema();
  const rows = await db()`
    select *
    from studio_invoices
    order by created_at desc, id desc
  `;
  return (rows as StudioInvoice[]).map(normalizeInvoice);
}

export async function getStudioInvoice(id: number) {
  await ensureStudioSchema();
  const rows = await db()`
    select * from studio_invoices where id = ${id} limit 1
  `;
  const row = rows[0] as StudioInvoice | undefined;
  return row ? normalizeInvoice(row) : null;
}

export async function createStudioInvoice(fields: {
  client_name: string;
  client_email: string;
  client_address: string;
  issue_date: string;
  due_date: string;
  notes: string;
  items: StudioInvoiceItem[];
  total: number;
}) {
  await ensureStudioSchema();
  const issueDate = fields.issue_date || new Date().toISOString().slice(0, 10);
  const rows = await db()`
    insert into studio_invoices (
      client_name, client_email, client_address, issue_date, due_date,
      status, notes, items, total
    ) values (
      ${fields.client_name}, ${fields.client_email}, ${fields.client_address},
      ${issueDate},
      ${fields.due_date === '' ? null : fields.due_date},
      'draft', ${fields.notes}, ${JSON.stringify(fields.items)}::jsonb,
      ${fields.total}
    )
    returning id
  `;
  const id = Number(rows[0]?.id ?? 0);
  if (!id) return;
  const year = new Date().getFullYear();
  const number = `HDD-${year}-${String(id).padStart(3, '0')}`;
  await db()`update studio_invoices set number = ${number} where id = ${id}`;
}

export async function setStudioInvoiceStatus(
  id: number,
  status: StudioInvoice['status'],
) {
  await ensureStudioSchema();
  await db()`update studio_invoices set status = ${status} where id = ${id}`;
}

export async function deleteStudioInvoice(id: number) {
  await ensureStudioSchema();
  await db()`delete from studio_invoices where id = ${id}`;
}
