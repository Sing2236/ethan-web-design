'use client';

import { useState } from 'react';
import type {
  StudioApplication,
  StudioContact,
  StudioContract,
  StudioDocument,
  StudioPayment,
} from '@/lib/studio-db';
import {
  addStudioContactAction,
  addStudioContractAction,
  addStudioDocumentAction,
  addStudioPaymentAction,
  deleteStudioContactAction,
  deleteStudioContractAction,
  deleteStudioDocumentAction,
  deleteStudioPaymentAction,
  toggleStudioPaymentAction,
} from '@/app/studio/actions';

const TABS = ['Plan & payment', 'Documents', 'Contracts', 'People'] as const;

function money(value: string | null) {
  if (!value) return '—';
  const number = Number(value);
  if (!Number.isFinite(number)) return value;
  return number.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

function date(value: string | null) {
  if (!value) return 'No date';
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="studio-module-empty">{children}</p>;
}

export function StudioBusinessTabs({
  application,
  contacts,
  contracts,
  documents,
  payments,
}: {
  application: StudioApplication | null;
  contacts: StudioContact[];
  contracts: StudioContract[];
  documents: StudioDocument[];
  payments: StudioPayment[];
}) {
  const [active, setActive] = useState<(typeof TABS)[number]>(TABS[0]);

  return (
    <div className="studio-tabs">
      <div className="studio-tablist" role="tablist" aria-label="Business setup">
        {TABS.map((tab) => (
          <button
            aria-selected={active === tab}
            className={`studio-tab${active === tab ? ' is-active' : ''}`}
            key={tab}
            onClick={() => setActive(tab)}
            role="tab"
            type="button"
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="studio-tab-panel" role="tabpanel">
        {active === 'Plan & payment' ? (
          <div className="studio-module">
            <div className="studio-plan-summary">
              <div>
                <span className="studio-module-label">Current plan</span>
                <h3>{application?.plan_name || 'No plan saved yet'}</h3>
                <p>
                  {application?.plan_price
                    ? `${money(application.plan_price)} ${application.plan_cadence || ''}`
                    : 'Add the plan and price in the application form above.'}
                </p>
              </div>
              <span className="studio-pill active">
                {application?.plan_status || 'Not set'}
              </span>
            </div>

            <div className="studio-module-head">
              <h3>Payments</h3>
              <span>{payments.length} tracked</span>
            </div>

            {payments.length === 0 ? (
              <Empty>No payments logged yet.</Empty>
            ) : (
              <ul className="studio-module-list">
                {payments.map((payment) => (
                  <li className="studio-module-item" key={payment.id}>
                    <div>
                      <b>{payment.label}</b>
                      <small>
                        {money(payment.amount)} · {date(payment.due_date)}
                        {payment.notes ? ` · ${payment.notes}` : ''}
                      </small>
                    </div>
                    <div className="studio-module-actions">
                      <span className={`studio-pill ${payment.status === 'paid' ? 'done' : 'todo'}`}>
                        {payment.status === 'paid' ? 'Paid' : 'Planned'}
                      </span>
                      <form action={toggleStudioPaymentAction}>
                        <input type="hidden" name="id" value={payment.id} />
                        <input type="hidden" name="status" value={payment.status} />
                        <button className="studio-mini" type="submit">
                          {payment.status === 'paid' ? 'Reopen' : 'Mark paid'}
                        </button>
                      </form>
                      <form action={deleteStudioPaymentAction}>
                        <input type="hidden" name="id" value={payment.id} />
                        <button className="studio-mini danger" type="submit">
                          Delete
                        </button>
                      </form>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <form className="studio-module-form" action={addStudioPaymentAction}>
              <div className="studio-field">
                <label>Payment label</label>
                <input name="label" required placeholder="Deposit" />
              </div>
              <div className="studio-field">
                <label>Amount</label>
                <input name="amount" inputMode="decimal" placeholder="100.00" />
              </div>
              <div className="studio-field">
                <label>Status</label>
                <select name="status" defaultValue="planned">
                  <option value="planned">Planned</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
              <div className="studio-field">
                <label>Due date</label>
                <input name="due_date" type="date" />
              </div>
              <div className="studio-field wide">
                <label>Notes</label>
                <input name="notes" placeholder="Optional note" />
              </div>
              <div className="studio-form-actions">
                <button className="studio-submit" type="submit">
                  Add payment
                </button>
              </div>
            </form>
          </div>
        ) : null}

        {active === 'Documents' ? (
          <div className="studio-module">
            <div className="studio-module-head">
              <h3>Documents</h3>
              <span>{documents.length} saved</span>
            </div>
            {documents.length === 0 ? (
              <Empty>No documents saved yet. Add links to formation papers, EIN letters, and contracts.</Empty>
            ) : (
              <ul className="studio-module-list">
                {documents.map((document) => (
                  <li className="studio-module-item" key={document.id}>
                    <div>
                      <b>{document.title}</b>
                      <small>
                        {[document.category, document.notes].filter(Boolean).join(' · ') ||
                          'No category'}
                      </small>
                      {document.url ? (
                        <a className="studio-module-link" href={document.url} target="_blank" rel="noopener noreferrer">
                          Open document ↗
                        </a>
                      ) : null}
                    </div>
                    <form action={deleteStudioDocumentAction}>
                      <input type="hidden" name="id" value={document.id} />
                      <button className="studio-mini danger" type="submit">
                        Delete
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            )}

            <form className="studio-module-form" action={addStudioDocumentAction}>
              <div className="studio-field">
                <label>Title</label>
                <input name="title" required placeholder="Articles of organization" />
              </div>
              <div className="studio-field">
                <label>Category</label>
                <input name="category" placeholder="Formation, tax, legal" />
              </div>
              <div className="studio-field wide">
                <label>Link</label>
                <input name="url" type="url" placeholder="https://…" />
              </div>
              <div className="studio-field wide">
                <label>Notes</label>
                <input name="notes" placeholder="Optional note" />
              </div>
              <div className="studio-form-actions">
                <button className="studio-submit" type="submit">
                  Add document
                </button>
              </div>
            </form>
          </div>
        ) : null}

        {active === 'Contracts' ? (
          <div className="studio-module">
            <div className="studio-module-head">
              <h3>Contracts</h3>
              <span>{contracts.length} tracked</span>
            </div>
            {contracts.length === 0 ? (
              <Empty>No contracts tracked yet.</Empty>
            ) : (
              <ul className="studio-module-list">
                {contracts.map((contract) => (
                  <li className="studio-module-item" key={contract.id}>
                    <div>
                      <b>{contract.title}</b>
                      <small>
                        {[contract.counterparty, money(contract.value), contract.notes]
                          .filter(Boolean)
                          .join(' · ') || 'No counterparty'}
                      </small>
                    </div>
                    <div className="studio-module-actions">
                      <span className={`studio-pill ${contract.status === 'signed' ? 'done' : 'todo'}`}>
                        {contract.status}
                      </span>
                      <form action={deleteStudioContractAction}>
                        <input type="hidden" name="id" value={contract.id} />
                        <button className="studio-mini danger" type="submit">
                          Delete
                        </button>
                      </form>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <form className="studio-module-form" action={addStudioContractAction}>
              <div className="studio-field">
                <label>Title</label>
                <input name="title" required placeholder="Client agreement" />
              </div>
              <div className="studio-field">
                <label>Counterparty</label>
                <input name="counterparty" placeholder="Business name" />
              </div>
              <div className="studio-field">
                <label>Status</label>
                <select name="status" defaultValue="draft">
                  <option value="draft">Draft</option>
                  <option value="sent">Sent</option>
                  <option value="signed">Signed</option>
                </select>
              </div>
              <div className="studio-field">
                <label>Value</label>
                <input name="value" inputMode="decimal" placeholder="500.00" />
              </div>
              <div className="studio-field wide">
                <label>Notes</label>
                <input name="notes" placeholder="Optional note" />
              </div>
              <div className="studio-form-actions">
                <button className="studio-submit" type="submit">
                  Add contract
                </button>
              </div>
            </form>
          </div>
        ) : null}

        {active === 'People' ? (
          <div className="studio-module">
            <div className="studio-module-head">
              <h3>People</h3>
              <span>{contacts.length} saved</span>
            </div>
            {contacts.length === 0 ? (
              <Empty>No contacts saved yet.</Empty>
            ) : (
              <ul className="studio-module-list">
                {contacts.map((contact) => (
                  <li className="studio-module-item" key={contact.id}>
                    <div>
                      <b>{contact.name}</b>
                      <small>
                        {[contact.role, contact.email, contact.phone]
                          .filter(Boolean)
                          .join(' · ') || 'No details'}
                      </small>
                      {contact.notes ? <small>{contact.notes}</small> : null}
                    </div>
                    <form action={deleteStudioContactAction}>
                      <input type="hidden" name="id" value={contact.id} />
                      <button className="studio-mini danger" type="submit">
                        Delete
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            )}

            <form className="studio-module-form" action={addStudioContactAction}>
              <div className="studio-field">
                <label>Name</label>
                <input name="name" required placeholder="Full name" />
              </div>
              <div className="studio-field">
                <label>Role</label>
                <input name="role" placeholder="Attorney, partner, client" />
              </div>
              <div className="studio-field">
                <label>Email</label>
                <input name="email" type="email" placeholder="name@example.com" />
              </div>
              <div className="studio-field">
                <label>Phone</label>
                <input name="phone" type="tel" placeholder="(214) 555-0100" />
              </div>
              <div className="studio-field wide">
                <label>Notes</label>
                <input name="notes" placeholder="Optional note" />
              </div>
              <div className="studio-form-actions">
                <button className="studio-submit" type="submit">
                  Add person
                </button>
              </div>
            </form>
          </div>
        ) : null}
      </div>
    </div>
  );
}
