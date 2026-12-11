'use client';

import { useEffect, useRef, useState } from 'react';
import type { ComponentType, SVGProps } from 'react';
import {
  ArrowUpRight,
  CalendarCheck,
  Calculator,
  ChartColumn,
  Check,
  Cloud,
  CreditCard,
  Database,
  FileText,
  Image,
  PenLine,
  Sparkles,
  Workflow,
  X,
  Zap,
} from 'lucide-react';

const bookingHref = 'https://calendar.app.google/TNwu7TYF88mhythV8';
const emailHref = 'mailto:ethan@huynhdigitaldfw.com';

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

type AddOn = {
  title: string;
  price: string;
  copy: string;
  detail: string;
  points: string[];
  note?: string;
  icon: IconType;
};

const addOns: AddOn[] = [
  {
    title: 'Online booking',
    price: '+$100–150',
    copy: 'Appointments, tables, or service calls booked straight from your site.',
    detail:
      'Customers pick a time that works and it lands on your calendar — no phone tag. I connect the booking tool, style it to match your site, and test the whole flow on mobile.',
    points: ['Calendar sync', 'Email + text reminders', 'Mobile-friendly flow'],
    icon: CalendarCheck,
  },
  {
    title: 'Payments / shop',
    price: '+$150–250',
    copy: 'Sell products, take deposits, or accept payment online.',
    detail:
      'A simple checkout tied to your site. The payment processor stays in your name, so money goes straight to your account — not through me.',
    points: ['Secure checkout', 'Deposits or full payment', 'Order notifications'],
    icon: CreditCard,
  },
  {
    title: 'Blog / content',
    price: '+$75–125',
    copy: 'A news, guide, or menu section you can update yourself.',
    detail:
      'Add a section for posts, specials, or seasonal updates without rebuilding anything. Writing a post feels like filling out a short form.',
    points: ['Simple post editor', 'Images + categories', 'SEO-friendly pages'],
    icon: FileText,
  },
  {
    title: 'Database / accounts',
    price: '+$250–400',
    copy: 'Logins, saved customer data, and a small admin area.',
    detail:
      'When the site needs to remember customers, bookings, orders, or inventory, it needs a database and secure accounts. This is the foundation the $75/mo Scale plan maintains.',
    points: ['Secure sign-in', 'Customer records', 'Managed via Scale ($75/mo)'],
    note: 'Pair with the $75/mo Scale plan for backups, monitoring, and changes.',
    icon: Database,
  },
  {
    title: 'Premium design',
    price: '+$75–125',
    copy: 'Custom motion, art direction, and a one-of-a-kind look.',
    detail:
      'For businesses where the site is the first impression. Custom animation, a bespoke layout, and art direction beyond the standard build.',
    points: ['Custom motion', 'Bespoke layout', 'Art direction'],
    icon: Sparkles,
  },
  {
    title: 'Copywriting',
    price: '+$40–75',
    copy: 'I write the homepage and service copy for you.',
    detail:
      'Clear, human copy that explains what you do and why someone should call. Written from a short interview with you — not a template.',
    points: ['Homepage + service pages', 'SEO-aware wording', 'One revision round'],
    icon: PenLine,
  },
  {
    title: 'Photo sourcing',
    price: '+$25–50',
    copy: 'Clean, licensed images if you don’t have usable photos.',
    detail:
      'I source and place licensed images that fit your business, so the site never launches with blurry phone shots or empty gray boxes.',
    points: ['Licensed images', 'Cropped + optimized', 'Matched to your brand'],
    icon: Image,
  },
  {
    title: 'Cloud & domain setup',
    price: '+$150',
    copy: 'Domain, Microsoft 365 email, DNS, and mailboxes — set up and tested.',
    detail:
      'I connect your domain to Microsoft 365, configure MX, SPF, DKIM, and DMARC, create your mailboxes, and test sending and receiving on desktop and mobile. Microsoft 365 licenses are billed separately by Microsoft.',
    points: ['Domain + DNS configuration', 'Microsoft 365 mailboxes', 'Send/receive testing'],
    note: 'Flat $150 for up to 3 mailboxes. Migration from an old provider is quoted separately.',
    icon: Cloud,
  },
  {
    title: 'QuickBooks setup & automation',
    price: '+$350',
    copy: 'Chart of accounts, bank feeds, invoices, and the automations that remove double entry.',
    detail:
      'I set up QuickBooks Online around how your business actually runs — chart of accounts, bank and card feeds, invoice templates, sales tax if needed, and the reports you will use. Then I connect it to your other tools with automations, so invoices, payments, and expenses stop being entered twice.',
    points: [
      'Chart of accounts + bank feeds',
      'Invoice + payment sync',
      'Automation with your tools',
    ],
    note: 'Flat $350 for setup after a short discovery call. Ongoing automation management is covered by the Scale plan ($75/mo).',
    icon: Calculator,
  },
  {
    title: 'Data analytics & reporting',
    price: '+$300–500',
    copy: 'Dashboards and reports that pull from your site, QuickBooks, and ads.',
    detail:
      'I connect your data sources — website analytics, QuickBooks, ads, and spreadsheets — into one dashboard that answers the questions you actually ask: where leads come from, what they cost, and what closes. Reports can be scheduled and delivered automatically.',
    points: ['KPI dashboard', 'Automated scheduled reports', 'Source connections'],
    note: 'Setup from $300 after a discovery call. Ongoing data upkeep is covered by the Scale plan ($75/mo).',
    icon: ChartColumn,
  },
  {
    title: 'Automation & integrations',
    price: '+$250–400',
    copy: 'Connect your site, CRM, email, and accounting so leads and invoices flow without copy-paste.',
    detail:
      'I build the plumbing between your tools — forms to CRM, invoices to QuickBooks, payments to bookkeeping — using APIs, webhooks, and automation platforms. Includes error alerts so a failed sync does not silently lose a lead.',
    points: ['API / CRM sync', 'Zapier or Make workflows', 'Error monitoring'],
    note: 'Setup from $250. Ongoing automation management is covered by the Scale plan ($75/mo).',
    icon: Workflow,
  },
  {
    title: 'Rush delivery',
    price: '+$75–150',
    copy: 'Need it live for an opening or event? Jump the queue.',
    detail:
      'Most sites take a few weeks. If you have an opening, event, or hard date, I reorder the schedule and prioritize your build.',
    points: ['Priority schedule', 'Fixed launch date', 'Same scope, faster'],
    note: 'Subject to availability — ask before you count on it.',
    icon: Zap,
  },
];

export function AddOns() {
  const [active, setActive] = useState<AddOn | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!active) return;

    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setActive(null);
    }

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previous?.focus();
    };
  }, [active]);

  const ActiveIcon = active?.icon;

  return (
    <section className="section" id="services">
      <div className="shell">
        <div className="section-head">
          <div>
            <p className="eyebrow">Add-ons</p>
            <h2 className="display">
              Start with the site.
              <br />
              Add only what you need.
            </h2>
          </div>
          <p className="lede">
            The base build covers 1–7 pages. Everything below is a flat, one-time
            extra you can add now or later — quoted up front, with no hourly
            surprises.
          </p>
        </div>

        <div className="service-grid addon-grid">
          {addOns.map((addOn) => {
            const Icon = addOn.icon;
            return (
              <article className="service-card addon-card" key={addOn.title}>
                <button
                  className="addon-hit"
                  type="button"
                  onClick={() => setActive(addOn)}
                  aria-label={`View details for ${addOn.title}`}
                  aria-haspopup="dialog"
                />
                <span className="icon-tile">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{addOn.title}</h3>
                <p>{addOn.copy}</p>
                <span className="addon-foot">
                  <span className="addon-price">{addOn.price}</span>
                  <span className="addon-more">
                    Details <ArrowUpRight aria-hidden="true" />
                  </span>
                </span>
              </article>
            );
          })}
        </div>

        <p className="addon-note-line">
          Add-ons are one-time build costs. Monthly support stays $35–$75
          depending on what you need. Not sure what fits?{' '}
          <a href={bookingHref} target="_blank" rel="noopener noreferrer">
            Book a free call
          </a>{' '}
          and I&rsquo;ll tell you honestly.
        </p>
      </div>

      {active && ActiveIcon ? (
        <div
          className="addon-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
        >
          <div
            className="addon-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="addon-title"
          >
            <button
              className="addon-close"
              type="button"
              aria-label="Close"
              onClick={() => setActive(null)}
              ref={closeRef}
            >
              <X aria-hidden="true" />
            </button>

            <span className="icon-tile">
              <ActiveIcon aria-hidden="true" />
            </span>
            <p className="price-eyebrow">Add-on</p>
            <h3 id="addon-title">{active.title}</h3>
            <div className="addon-modal-price">
              {active.price} <span>one time</span>
            </div>
            <p className="addon-copy">{active.detail}</p>
            <ul className="addon-points">
              {active.points.map((point) => (
                <li key={point}>
                  <Check aria-hidden="true" /> {point}
                </li>
              ))}
            </ul>
            {active.note ? <p className="addon-note">{active.note}</p> : null}
            <div className="addon-actions">
              <a
                className="btn btn-primary"
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarCheck aria-hidden="true" />
                Book a call
              </a>
              <a
                className="btn btn-ghost"
                href={`${emailHref}?subject=${encodeURIComponent(
                  `Website add-on: ${active.title}`,
                )}`}
              >
                Email about this
              </a>
            </div>
            <p className="addon-base">
              Base website: 1–7 pages from $100. Add-ons are one-time build
              costs.
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
