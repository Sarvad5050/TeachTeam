import axios from 'axios';
import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../auth/AuthLayout';
import { dashboardPathFor, UserRole, useAuth } from '../auth/AuthContext';

const ROLES: { value: UserRole; label: string; hint: string }[] = [
  { value: 'candidate', label: 'Candidate', hint: 'Apply for tutor roles' },
  { value: 'lecturer', label: 'Lecturer', hint: 'Review and rank applicants' },
  { value: 'admin', label: 'Admin', hint: 'Manage the platform' },
];

export default function SignUp() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('candidate');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function validate(): string | null {
    if (name.trim().length === 0) return 'Name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email.';
    if (password.length < 8) return 'Password must be at least 8 characters.';
    return null;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const v = validate();
    if (v) return setError(v);
    setSubmitting(true);
    try {
      const user = await signUp({ name, email, password, role });
      navigate(dashboardPathFor(user.role), { replace: true });
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(humanize(err.response?.data?.error) ?? 'Sign up failed.');
      } else {
        setError('Sign up failed.');
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join TeachTeam to get started."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/signin" className="font-medium text-brand-600 hover:text-brand-700">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <Field label="Full name" value={name} onChange={setName} placeholder="Alex Tutor" />
        <Field
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
          placeholder="you@uni.edu"
        />
        <Field
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
          placeholder="At least 8 characters"
          hint={password.length > 0 && password.length < 8 ? 'A bit longer…' : undefined}
        />

        <fieldset>
          <legend className="text-sm font-medium text-slate-700 mb-2">I am a…</legend>
          <div className="grid grid-cols-3 gap-2">
            {ROLES.map((r) => {
              const active = role === r.value;
              return (
                <button
                  type="button"
                  key={r.value}
                  onClick={() => setRole(r.value)}
                  className={
                    'rounded-xl border px-3 py-2.5 text-left transition focus:outline-none focus:ring-2 focus:ring-brand-100 ' +
                    (active
                      ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-100'
                      : 'border-slate-200 bg-white hover:border-slate-300')
                  }
                  aria-pressed={active}
                >
                  <span
                    className={
                      'block text-sm font-medium ' +
                      (active ? 'text-brand-700' : 'text-slate-800')
                    }
                  >
                    {r.label}
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5">{r.hint}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {error && <FormError message={error} />}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-brand-600 px-4 py-2.5 text-white font-medium shadow-sm hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-60 disabled:cursor-not-allowed transition"
        >
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  );
}

function Field({
  label,
  type = 'text',
  value,
  onChange,
  autoComplete,
  placeholder,
  hint,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required
        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none transition"
      />
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

function FormError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700"
    >
      {message}
    </div>
  );
}

function humanize(code?: string): string | undefined {
  switch (code) {
    case 'EmailAlreadyRegistered':
      return 'That email is already registered.';
    case 'ValidationError':
      return 'Please check the fields above.';
    case undefined:
      return undefined;
    default:
      return code;
  }
}
