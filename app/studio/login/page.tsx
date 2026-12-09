import Link from 'next/link';
import { redirect } from 'next/navigation';
import { HddMark } from '@/components/hdd-logo';
import { getStudioUser } from '@/lib/studio-auth';
import { loginStudioAction } from '../actions';

export const metadata = {
  title: 'Sign in · HDD Studio',
  robots: { index: false, follow: false },
};

export default async function StudioLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await getStudioUser()) redirect('/studio');
  const { error } = await searchParams;

  return (
    <div className="studio-auth-wrap">
      <div className="studio-auth-card">
        <HddMark className="studio-logo" id="studio-login" />
        <p className="studio-kicker">Private workspace</p>
        <h1>Sign in to HDD Studio</h1>
        <p className="studio-auth-sub">
          This dashboard is private. Only the owner account can sign in and
          see the work log, business steps, and next actions.
        </p>

        {error ? <p className="studio-alert">{error}</p> : null}

        <form className="studio-form" action={loginStudioAction}>
          <div className="studio-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="ethan@huynhdigitaldfw.com"
              required
            />
          </div>
          <div className="studio-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </div>
          <button className="studio-submit" type="submit">
            Sign in
          </button>
        </form>

        <p className="studio-auth-alt">
          First time? <Link href="/studio/register">Create the owner account</Link>
        </p>
      </div>
    </div>
  );
}
