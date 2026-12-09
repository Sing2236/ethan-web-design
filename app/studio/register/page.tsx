import Link from 'next/link';
import { redirect } from 'next/navigation';
import { HddMark } from '@/components/hdd-logo';
import { OWNER_EMAIL, getStudioUser } from '@/lib/studio-auth';
import { getStudioUserCount } from '@/lib/studio-db';
import { registerStudioAction } from '../actions';

export const metadata = {
  title: 'Create owner account · HDD Studio',
  robots: { index: false, follow: false },
};

export default async function StudioRegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await getStudioUser()) redirect('/studio');
  const { error } = await searchParams;
  const alreadyRegistered = (await getStudioUserCount()) > 0;

  return (
    <div className="studio-auth-wrap">
      <div className="studio-auth-card">
        <HddMark className="studio-logo" id="studio-register" />
        <p className="studio-kicker">Owner setup</p>
        <h1>
          {alreadyRegistered ? 'The studio is already set up' : 'Create your account'}
        </h1>
        <p className="studio-auth-sub">
          {alreadyRegistered
            ? 'An owner account already exists. Sign in to open the dashboard.'
            : `Registration is limited to ${OWNER_EMAIL}. No other email can create an account.`}
        </p>

        {error ? <p className="studio-alert">{error}</p> : null}

        {alreadyRegistered ? (
          <p className="studio-auth-alt">
            <Link href="/studio/login">Go to sign in</Link>
          </p>
        ) : (
          <form className="studio-form" action={registerStudioAction}>
            <div className="studio-field">
              <label htmlFor="email">Owner email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                defaultValue={OWNER_EMAIL}
                readOnly
              />
            </div>
            <div className="studio-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={10}
                placeholder="At least 10 characters"
                required
              />
            </div>
            <div className="studio-field">
              <label htmlFor="confirm">Confirm password</label>
              <input
                id="confirm"
                name="confirm"
                type="password"
                autoComplete="new-password"
                minLength={10}
                required
              />
            </div>
            <button className="studio-submit" type="submit">
              Create owner account
            </button>
          </form>
        )}

        <p className="studio-auth-alt">
          Already set up? <Link href="/studio/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
