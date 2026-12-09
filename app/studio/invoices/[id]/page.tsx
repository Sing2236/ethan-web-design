import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PrintButton } from '@/components/print-button';
import { requireStudioUser } from '@/lib/studio-auth';
import { getStudioApplication, getStudioInvoice } from '@/lib/studio-db';

export const metadata = {
  title: 'Invoice · HDD Studio',
  robots: { index: false, follow: false },
};

function money(value: string | number | null) {
  const number = Number(value ?? 0);
  if (!Number.isFinite(number)) return '—';
  return number.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

function date(value: string | Date | null) {
  if (!value) return '';
  if (value instanceof Date) {
    return value.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);
  if (!year || !month || !day) return value;
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default async function InvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireStudioUser();
  const { id } = await params;
  const invoiceId = Number(id);
  if (!Number.isFinite(invoiceId) || invoiceId <= 0) notFound();

  const [invoice, application] = await Promise.all([
    getStudioInvoice(invoiceId),
    getStudioApplication(),
  ]);

  if (!invoice) notFound();

  const businessName = application?.business_name || 'Huynh Digital DFW';
  const businessEmail = application?.email || 'ethan@huynhdigitaldfw.com';
  const businessPhone = application?.phone || '';
  const businessAddress = application?.address || '';

  return (
    <div className="invoice-page">
      <div className="invoice-actions">
        <Link className="invoice-back" href="/studio#invoices">
          ← Back to studio
        </Link>
        <PrintButton />
      </div>

      <article className="invoice-sheet">
        <header className="invoice-top">
          <div>
            <p className="invoice-brand">{businessName}</p>
            <p className="invoice-brand-sub">Websites for local business</p>
          </div>
          <div className="invoice-id">
            <span>Invoice</span>
            <strong>{invoice.number || `#${invoice.id}`}</strong>
          </div>
        </header>

        <div className="invoice-meta">
          <div>
            <span>Billed to</span>
            <p>
              {invoice.client_name}
              {invoice.client_email ? `\n${invoice.client_email}` : ''}
              {invoice.client_address ? `\n${invoice.client_address}` : ''}
            </p>
          </div>
          <div>
            <span>Issued</span>
            <p>{date(invoice.issue_date) || '—'}</p>
            <span>Due</span>
            <p>{date(invoice.due_date) || 'On receipt'}</p>
          </div>
        </div>

        <table className="invoice-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Billing</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, index) => (
              <tr key={`${item.description}-${index}`}>
                <td>{item.description}</td>
                <td className="cadence">{item.cadence}</td>
                <td>{money(item.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="invoice-total">
          <span>Total due</span>
          <b>{money(invoice.total)}</b>
        </div>

        {invoice.notes ? (
          <div className="invoice-notes">
            <b>Notes</b>
            {invoice.notes}
          </div>
        ) : null}

        <footer className="invoice-foot">
          <p>
            Payment by card through the Stripe link sent with this invoice, or
            by Zelle or check by arrangement. Questions? Reply to this email or
            write to {businessEmail}.
          </p>
          <p>
            {businessName}
            {businessPhone ? ` · ${businessPhone}` : ''}
            {businessAddress ? ` · ${businessAddress}` : ''}
          </p>
        </footer>
      </article>
    </div>
  );
}
