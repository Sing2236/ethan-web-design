import { ArrowUpRight } from 'lucide-react';
import { HddMark } from '@/components/hdd-logo';
import { StudioBusinessTabs } from '@/components/studio-business-tabs';
import { requireStudioUser } from '@/lib/studio-auth';
import { listStudioEntries } from '@/lib/studio-db';
import {
  addStudioEntryAction,
  logoutStudioAction,
  toggleStudioEntryAction,
} from './actions';

export const metadata = {
  title: 'Dashboard · HDD Studio',
  robots: { index: false, follow: false },
};

const statusLabel = {
  done: 'Done',
  active: 'In progress',
  todo: 'Upcoming',
} as const;

const links = [
  {
    label: 'Live site',
    note: 'huynhdigitaldfw.com',
    href: 'https://huynhdigitaldfw.com',
  },
  {
    label: 'Vercel project',
    note: 'Deployments and domains',
    href: 'https://vercel.com/centsys-projects/huynh-digital-dfw',
  },
  {
    label: 'Google Calendar',
    note: 'Public booking page',
    href: 'https://calendar.app.google/TNwu7TYF88mhythV8',
  },
  {
    label: 'Squarespace Domains',
    note: 'DNS and nameservers',
    href: 'https://domains.squarespace.com',
  },
  {
    label: 'GitHub repo',
    note: 'ethan-web-design',
    href: 'https://github.com/Sing2236/ethan-web-design',
  },
  {
    label: 'Google Ads',
    note: 'Campaigns and call assets',
    href: 'https://ads.google.com',
  },
];

export default async function StudioDashboardPage() {
  const user = await requireStudioUser();
  const entries = await listStudioEntries();

  const work = entries.filter((entry) => entry.kind === 'work');
  const business = entries.filter(
    (entry) => entry.kind === 'business' && entry.title !== 'State filing',
  );
  const application = business.find((entry) => entry.title === 'Application');
  const tasks = entries.filter((entry) => entry.kind === 'task');

  const shipped = work.filter((entry) => entry.status === 'done').length;
  const inProgress =
    tasks.filter((entry) => entry.status === 'active').length +
    business.filter((entry) => entry.status === 'active').length;
  const nextActions = tasks.filter((entry) => entry.status !== 'done').length;
  const businessDone = business.filter((entry) => entry.status === 'done').length;

  return (
    <div className="studio-app">
      <aside className="studio-side">
        <div>
          <HddMark className="studio-logo" id="studio-dash" />
          <span className="studio-side-tag">Private workspace</span>
        </div>

        <nav className="studio-nav" aria-label="Studio sections">
          <a href="#overview">Overview</a>
          <a href="#business">Business journey</a>
          <a href="#work">Work log</a>
          <a href="#tasks">Next actions</a>
          <a href="#add">Add entry</a>
          <a href="#links">Quick links</a>
        </nav>

        <div className="studio-side-foot">
          <span className="studio-user">{user.email}</span>
          <form action={logoutStudioAction}>
            <button className="studio-logout" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main className="studio-main" id="overview">
        <header className="studio-head">
          <div>
            <p className="studio-kicker">HDD Studio</p>
            <h1>Everything in one place.</h1>
            <p>
              The work shipped on the site, the business setup, and what comes
              next. Only this account can open this page.
            </p>
          </div>
          <span className="studio-pill done">Private</span>
        </header>

        <div className="studio-stats">
          <div className="studio-stat">
            <span>Shipped</span>
            <b>{shipped}</b>
          </div>
          <div className="studio-stat">
            <span>In progress</span>
            <b>{inProgress}</b>
          </div>
          <div className="studio-stat">
            <span>Next actions</span>
            <b>{nextActions}</b>
          </div>
          <div className="studio-stat">
            <span>Business steps</span>
            <b>
              {businessDone}/{business.length}
            </b>
          </div>
        </div>

        <section className="studio-section" id="business">
          <div className="studio-section-head">
            <h2>Business journey</h2>
            <span>Business setup</span>
          </div>

          {application ? (
            <div className="studio-current">
              <span className="studio-current-label">Current step</span>
              <div className="studio-tab-head">
                <h3>{application.title}</h3>
                <span className={`studio-pill ${application.status}`}>
                  {statusLabel[application.status]}
                </span>
              </div>
              {application.detail ? <p>{application.detail}</p> : null}
            </div>
          ) : null}

          <StudioBusinessTabs entries={business} />
        </section>

        <section className="studio-section" id="work">
          <div className="studio-section-head">
            <h2>Work log</h2>
            <span>{work.length} entries</span>
          </div>
          <ul className="studio-list">
            {work.map((entry) => (
              <li className="studio-item" key={entry.id}>
                <div>
                  <h3>{entry.title}</h3>
                  {entry.detail ? <p>{entry.detail}</p> : null}
                  <small>
                    {new Date(entry.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </small>
                </div>
                <span className={`studio-pill ${entry.status}`}>
                  {statusLabel[entry.status]}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="studio-section" id="tasks">
          <div className="studio-section-head">
            <h2>Next actions</h2>
            <span>{tasks.length} tracked</span>
          </div>
          <ul className="studio-list">
            {tasks.map((entry) => (
              <li className="studio-item" key={entry.id}>
                <div>
                  <h3>{entry.title}</h3>
                  {entry.detail ? <p>{entry.detail}</p> : null}
                </div>
                <form action={toggleStudioEntryAction}>
                  <input type="hidden" name="id" value={entry.id} />
                  <input type="hidden" name="status" value={entry.status} />
                  <button className="studio-mini" type="submit">
                    {entry.status === 'done' ? 'Reopen' : 'Mark done'}
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </section>

        <section className="studio-section" id="add">
          <div className="studio-section-head">
            <h2>Add an entry</h2>
            <span>Work, task, or business step</span>
          </div>
          <form className="studio-form-grid" action={addStudioEntryAction}>
            <div className="studio-field">
              <label htmlFor="title">Title</label>
              <input id="title" name="title" required placeholder="What happened?" />
            </div>
            <div className="studio-field">
              <label htmlFor="kind">Type</label>
              <select id="kind" name="kind" defaultValue="work">
                <option value="work">Work log</option>
                <option value="task">Next action</option>
                <option value="business">Business step</option>
              </select>
            </div>
            <div className="studio-field">
              <label htmlFor="status">Status</label>
              <select id="status" name="status" defaultValue="done">
                <option value="done">Done</option>
                <option value="active">In progress</option>
                <option value="todo">Upcoming</option>
              </select>
            </div>
            <div className="studio-field wide">
              <label htmlFor="detail">Detail (optional)</label>
              <textarea id="detail" name="detail" placeholder="Notes, outcome, next step…" />
            </div>
            <div className="studio-form-actions">
              <button className="studio-submit" type="submit">
                Add entry
              </button>
            </div>
          </form>
        </section>

        <section className="studio-section" id="links">
          <div className="studio-section-head">
            <h2>Quick links</h2>
            <span>Tools and accounts</span>
          </div>
          <ul className="studio-links">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  className="studio-link"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    {link.label}
                    <small>{link.note}</small>
                  </span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <p className="studio-footnote">
          HDD Studio · private dashboard · noindex
        </p>
      </main>
    </div>
  );
}
