'use client';

import { useState } from 'react';
import type { StudioInvoice } from '@/lib/studio-db';
import {
  createStudioInvoiceAction,
  deleteStudioInvoiceAction,
  setStudioInvoiceStatusAction,
} from '@/app/studio/actions';

function money(value: string | number | null) {
  const number = Number(value ?? 0);
  if (!Number.isFinite(number)) return '—';
  return number.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

function date(value: string | Date | null) {
  if (!value) return 'No date';
  if (value instanceof Date) {
    return value.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);
  if (!year || !month || !day) return value;
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const statusClass: Record<StudioInvoice['status'], string> = {
  paid: 'done',
  sent: 'active',
  draft: 'todo',
};

const statusLabel: Record<StudioInvoice['status'], string> = {
  paid: 'Paid',
  sent: 'Sent',
  draft: 'Draft',
};

export function StudioInvoices({ invoices }: { invoices: StudioInvoice[] }) {
  const [rows, setRows] = useState<number[]>([0]);

  function addRow() {
    setRows((prev) => [...prev, (prev[prev.length - 1] ?? -1) + 1]);
  }

  function removeRow(key: number) {
    setRows((prev) => (prev.length > 1 ? prev.filter((item) => item !== key) : prev));
  }

  return (
    <div className="studio-module">
      <div className="studio-module-head">
        <h3>Invoices</h3>
        <span>{invoices.length} total</span>
      </div>

      {invoices.length === 0 ? (
        <p className="studio-module-empty">
          No invoices yet. Create one below — then open it to print or save as
          a PDF.
        </p>
      ) : (
        <ul className="studio-module-list">
          {invoices.map((invoice) => (
            <li className="studio-module-item" key={invoice.id}>
              <div>
                <b>{invoice.number || `Invoice #${invoice.id}`}</b>
                <small>
                  {invoice.client_name} · {money(invoice.total)} · issued{' '}
                  {date(invoice.issue_date)}
                  {invoice.due_date ? ` · due ${date(invoice.due_date)}` : ''}
                </small>
                <small>
                  {invoice.items.length} line item
                  {invoice.items.length === 1 ? '' : 's'}
                  {invoice.notes ? ` · ${invoice.notes}` : ''}
                </small>
                <a
                  className="studio-module-link"
                  href={`/studio/invoices/${invoice.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open / print ↗
                </a>
              </div>
              <div className="studio-module-actions">
                <span className={`studio-pill ${statusClass[invoice.status]}`}>
                  {statusLabel[invoice.status]}
                </span>
                {invoice.status !== 'paid' ? (
                  <form action={setStudioInvoiceStatusAction}>
                    <input type="hidden" name="id" value={invoice.id} />
                    <input
                      type="hidden"
                      name="status"
                      value={invoice.status === 'draft' ? 'sent' : 'paid'}
                    />
                    <button className="studio-mini" type="submit">
                      {invoice.status === 'draft' ? 'Mark sent' : 'Mark paid'}
                    </button>
                  </form>
                ) : (
                  <form action={setStudioInvoiceStatusAction}>
                    <input type="hidden" name="id" value={invoice.id} />
                    <input type="hidden" name="status" value="sent" />
                    <button className="studio-mini" type="submit">
                      Mark unpaid
                    </button>
                  </form>
                )}
                <form action={deleteStudioInvoiceAction}>
                  <input type="hidden" name="id" value={invoice.id} />
                  <button className="studio-mini danger" type="submit">
                    Delete
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form className="studio-module-form" action={createStudioInvoiceAction}>
        <div className="studio-field">
          <label>Client name</label>
          <input name="client_name" required placeholder="Kim's Nail & Spa" />
        </div>
        <div className="studio-field">
          <label>Client email</label>
          <input name="client_email" type="email" placeholder="owner@example.com" />
        </div>
        <div className="studio-field">
          <label>Issue date</label>
          <input name="issue_date" type="date" />
        </div>
        <div className="studio-field">
          <label>Due date</label>
          <input name="due_date" type="date" />
        </div>
        <div className="studio-field wide">
          <label>Client address</label>
          <input name="client_address" placeholder="Street, city, state, ZIP" />
        </div>

        <div className="studio-invoice-items">
          {rows.map((key) => (
            <div className="studio-invoice-row" key={key}>
              <div className="studio-field">
                <label>Line item</label>
                <input
                  name="item_description"
                  placeholder="Website build — 1–7 pages"
                />
              </div>
              <div className="studio-field">
                <label>Billing</label>
                <select name="item_cadence" defaultValue="one-time">
                  <option value="one-time">One time</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
              <div className="studio-field">
                <label>Amount</label>
                <input name="item_amount" inputMode="decimal" placeholder="250.00" />
              </div>
              <button
                className="studio-mini danger"
                type="button"
                onClick={() => removeRow(key)}
                disabled={rows.length === 1}
              >
                Remove
              </button>
            </div>
          ))}
          <button className="studio-mini" type="button" onClick={addRow}>
            + Add line item
          </button>
        </div>

        <div className="studio-field wide">
          <label>Notes</label>
          <input name="notes" placeholder="Deposit due before build starts…" />
        </div>

        <div className="studio-form-actions">
          <button className="studio-submit" type="submit">
            Create invoice
          </button>
        </div>
      </form>
    </div>
  );
}
