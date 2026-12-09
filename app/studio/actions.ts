'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  addStudioContact,
  addStudioContract,
  addStudioDocument,
  addStudioEntry,
  addStudioPayment,
  createStudioInvoice,
  createStudioUser,
  deleteStudioContact,
  deleteStudioContract,
  deleteStudioDocument,
  deleteStudioInvoice,
  deleteStudioPayment,
  getStudioUserByEmail,
  getStudioUserCount,
  saveStudioApplication,
  setStudioEntryStatus,
  setStudioInvoiceStatus,
  toggleStudioPayment,
  type StudioEntry,
  type StudioInvoice,
  type StudioInvoiceItem,
} from '@/lib/studio-db';
import {
  OWNER_EMAIL,
  endStudioSession,
  hashPassword,
  startStudioSession,
  verifyPassword,
} from '@/lib/studio-auth';

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

function fail(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

function backToStudio(hash = ''): never {
  revalidatePath('/studio');
  redirect(`/studio${hash}`);
}

export async function registerStudioAction(formData: FormData) {
  const email = text(formData, 'email').trim().toLowerCase();
  const password = text(formData, 'password');
  const confirm = text(formData, 'confirm');

  if (email !== OWNER_EMAIL) {
    fail('/studio/register', 'Only ethan@huynhdigitaldfw.com can register.');
  }
  if (password.length < 10) {
    fail('/studio/register', 'Use a password with at least 10 characters.');
  }
  if (password !== confirm) {
    fail('/studio/register', 'The passwords do not match.');
  }
  if ((await getStudioUserCount()) > 0) {
    fail('/studio/login', 'The studio account is already registered.');
  }

  const user = await createStudioUser(OWNER_EMAIL, await hashPassword(password));
  await startStudioSession(user.id);
  redirect('/studio');
}

export async function loginStudioAction(formData: FormData) {
  const email = text(formData, 'email').trim().toLowerCase();
  const password = text(formData, 'password');

  const user = await getStudioUserByEmail(email);
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    fail('/studio/login', 'That email or password is not correct.');
  }

  await startStudioSession(user.id);
  redirect('/studio');
}

export async function logoutStudioAction() {
  await endStudioSession();
  redirect('/studio/login');
}

export async function addStudioEntryAction(formData: FormData) {
  const kind = text(formData, 'kind') || 'work';
  const status = text(formData, 'status') || 'done';
  const title = text(formData, 'title').trim();
  const detail = text(formData, 'detail').trim();

  if (!title) fail('/studio', 'Add a title before saving.');

  const safeKind: StudioEntry['kind'] =
    kind === 'task' || kind === 'business' ? kind : 'work';
  const safeStatus: StudioEntry['status'] =
    status === 'active' || status === 'todo' ? status : 'done';

  await addStudioEntry(safeKind, title, detail, safeStatus);
  backToStudio();
}

export async function toggleStudioEntryAction(formData: FormData) {
  const id = Number(text(formData, 'id'));
  const status = text(formData, 'status') || 'todo';
  if (!Number.isFinite(id) || id <= 0) redirect('/studio');

  const next: StudioEntry['status'] = status === 'done' ? 'todo' : 'done';
  await setStudioEntryStatus(id, next);
  backToStudio();
}

export async function saveStudioApplicationAction(formData: FormData) {
  await saveStudioApplication({
    business_name: text(formData, 'business_name'),
    entity_type: text(formData, 'entity_type'),
    address: text(formData, 'address'),
    phone: text(formData, 'phone'),
    email: text(formData, 'email'),
    website: text(formData, 'website'),
    ein: text(formData, 'ein'),
    notes: text(formData, 'notes'),
    plan_name: text(formData, 'plan_name'),
    plan_price: text(formData, 'plan_price'),
    plan_cadence: text(formData, 'plan_cadence'),
    plan_status: text(formData, 'plan_status'),
  });
  backToStudio('#business');
}

export async function addStudioContactAction(formData: FormData) {
  const name = text(formData, 'name').trim();
  if (!name) fail('/studio', 'Add a contact name.');
  await addStudioContact({
    name,
    role: text(formData, 'role'),
    email: text(formData, 'email'),
    phone: text(formData, 'phone'),
    notes: text(formData, 'notes'),
  });
  backToStudio('#business');
}

export async function deleteStudioContactAction(formData: FormData) {
  const id = Number(text(formData, 'id'));
  if (Number.isFinite(id) && id > 0) await deleteStudioContact(id);
  backToStudio('#business');
}

export async function addStudioContractAction(formData: FormData) {
  const title = text(formData, 'title').trim();
  if (!title) fail('/studio', 'Add a contract title.');
  await addStudioContract({
    title,
    counterparty: text(formData, 'counterparty'),
    status: text(formData, 'status') || 'draft',
    value: text(formData, 'value'),
    notes: text(formData, 'notes'),
  });
  backToStudio('#business');
}

export async function deleteStudioContractAction(formData: FormData) {
  const id = Number(text(formData, 'id'));
  if (Number.isFinite(id) && id > 0) await deleteStudioContract(id);
  backToStudio('#business');
}

export async function addStudioDocumentAction(formData: FormData) {
  const title = text(formData, 'title').trim();
  if (!title) fail('/studio', 'Add a document title.');
  await addStudioDocument({
    title,
    category: text(formData, 'category'),
    url: text(formData, 'url'),
    notes: text(formData, 'notes'),
  });
  backToStudio('#business');
}

export async function deleteStudioDocumentAction(formData: FormData) {
  const id = Number(text(formData, 'id'));
  if (Number.isFinite(id) && id > 0) await deleteStudioDocument(id);
  backToStudio('#business');
}

export async function addStudioPaymentAction(formData: FormData) {
  const label = text(formData, 'label').trim();
  if (!label) fail('/studio', 'Add a payment label.');
  await addStudioPayment({
    label,
    amount: text(formData, 'amount'),
    status: text(formData, 'status') || 'planned',
    due_date: text(formData, 'due_date'),
    notes: text(formData, 'notes'),
  });
  backToStudio('#business');
}

export async function toggleStudioPaymentAction(formData: FormData) {
  const id = Number(text(formData, 'id'));
  if (Number.isFinite(id) && id > 0) {
    await toggleStudioPayment(id, text(formData, 'status'));
  }
  backToStudio('#business');
}

export async function deleteStudioPaymentAction(formData: FormData) {
  const id = Number(text(formData, 'id'));
  if (Number.isFinite(id) && id > 0) await deleteStudioPayment(id);
  backToStudio('#business');
}

export async function createStudioInvoiceAction(formData: FormData) {
  const client_name = text(formData, 'client_name').trim();
  if (!client_name) fail('/studio', 'Add a client name before creating an invoice.');

  const descriptions = formData
    .getAll('item_description')
    .map((value) => (typeof value === 'string' ? value.trim() : ''));
  const cadences = formData
    .getAll('item_cadence')
    .map((value) => (typeof value === 'string' ? value : ''));
  const amounts = formData.getAll('item_amount');

  const items: StudioInvoiceItem[] = [];
  for (let index = 0; index < descriptions.length; index += 1) {
    const rawAmount = amounts[index];
    const amount = Number(
      (typeof rawAmount === 'string' ? rawAmount : '').replace(/[^0-9.-]/g, ''),
    );
    if (!descriptions[index] || !Number.isFinite(amount) || amount <= 0) continue;
    items.push({
      description: descriptions[index],
      cadence: cadences[index] || 'one-time',
      amount: Math.round(amount * 100) / 100,
    });
  }

  if (items.length === 0) {
    fail('/studio', 'Add at least one line item with an amount.');
  }

  const total = items.reduce((sum, item) => sum + item.amount, 0);
  const today = new Date().toISOString().slice(0, 10);

  await createStudioInvoice({
    client_name,
    client_email: text(formData, 'client_email').trim(),
    client_address: text(formData, 'client_address').trim(),
    issue_date: text(formData, 'issue_date') || today,
    due_date: text(formData, 'due_date'),
    notes: text(formData, 'notes').trim(),
    items,
    total: Math.round(total * 100) / 100,
  });

  backToStudio('#invoices');
}

export async function setStudioInvoiceStatusAction(formData: FormData) {
  const id = Number(text(formData, 'id'));
  const status = text(formData, 'status');
  const allowed: StudioInvoice['status'][] = ['draft', 'sent', 'paid'];
  if (
    Number.isFinite(id) &&
    id > 0 &&
    (allowed as string[]).includes(status)
  ) {
    await setStudioInvoiceStatus(id, status as StudioInvoice['status']);
  }
  backToStudio('#invoices');
}

export async function deleteStudioInvoiceAction(formData: FormData) {
  const id = Number(text(formData, 'id'));
  if (Number.isFinite(id) && id > 0) await deleteStudioInvoice(id);
  backToStudio('#invoices');
}
