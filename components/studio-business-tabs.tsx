'use client';

import { useState } from 'react';
import type { StudioEntry } from '@/lib/studio-db';

const TABS = ['Plan & payment', 'Documents', 'Contracts', 'People'] as const;

const statusLabel = {
  done: 'Done',
  active: 'In progress',
  todo: 'Upcoming',
} as const;

export function StudioBusinessTabs({ entries }: { entries: StudioEntry[] }) {
  const [active, setActive] = useState<(typeof TABS)[number]>(TABS[0]);
  const entry = entries.find((item) => item.title === active);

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
        {entry ? (
          <>
            <div className="studio-tab-head">
              <h3>{entry.title}</h3>
              <span className={`studio-pill ${entry.status}`}>
                {statusLabel[entry.status]}
              </span>
            </div>
            {entry.detail ? <p>{entry.detail}</p> : null}
            <small>
              Added{' '}
              {new Date(entry.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </small>
          </>
        ) : (
          <>
            <h3>{active}</h3>
            <p>Nothing tracked here yet.</p>
          </>
        )}
      </div>
    </div>
  );
}
