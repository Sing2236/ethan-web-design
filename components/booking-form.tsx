'use client';

import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';

const EMAIL = 'ethan@huynhdigitaldfw.com';

export function BookingForm() {
  const [status, setStatus] = useState('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const business = String(data.get('business') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const project = String(data.get('project') ?? '').trim();
    const notes = String(data.get('notes') ?? '').trim();

    const subject = business
      ? `Website project inquiry — ${business}`
      : `Website project inquiry — ${name || 'new project'}`;

    const body = [
      `Hi Ethan,`,
      ``,
      `Name: ${name}`,
      `Business: ${business || '—'}`,
      `Email: ${email}`,
      `Project type: ${project}`,
      ``,
      `A little about what I need:`,
      notes || '—',
      ``,
      `I'd like to book a free 15-minute call.`,
    ].join('\n');

    setStatus('Opening your email app with everything filled in…');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h3>Book a free 15-minute call</h3>
      <p className="form-sub">
        Tell me a little about your business. No pitch deck, no pressure — just
        a straight answer on what your site needs.
      </p>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" placeholder="Ethan Huynh" required />
        </div>
        <div className="field">
          <label htmlFor="business">Business name</label>
          <input id="business" name="business" type="text" placeholder="Rosa's Bakehouse" />
        </div>
        <div className="field full">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@yourbusiness.com"
            autoComplete="email"
            required
          />
        </div>
        <div className="field full">
          <label htmlFor="project">What do you need?</label>
          <select id="project" name="project" defaultValue="New website">
            <option>New website</option>
            <option>Redesign of my current site</option>
            <option>Help maintaining my site</option>
            <option>SEO or content help</option>
            <option>Not sure yet — let&apos;s talk</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="notes">Anything else? (optional)</label>
          <textarea
            id="notes"
            name="notes"
            placeholder="A few sentences about your business and what you're hoping for."
          />
        </div>
      </div>

      <button className="btn btn-primary" type="submit">
        <Mail aria-hidden="true" />
        Send &amp; book my call
        <ArrowRight aria-hidden="true" />
      </button>
      <p className="form-note">
        This opens your email app with the details filled in — nothing is stored
        on this site, and you can edit the message before sending.
      </p>
      {status ? (
        <p className="form-status" role="status">
          {status}
        </p>
      ) : null}
    </form>
  );
}
