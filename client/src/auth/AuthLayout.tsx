import { ReactNode } from 'react';

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export default function AuthLayout({ title, subtitle, children, footer }: Props) {
  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-indigo-500 text-white">
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,white_2px,transparent_2px),radial-gradient(circle_at_80%_60%,white_1px,transparent_1px)] [background-size:60px_60px,40px_40px]" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/15 backdrop-blur grid place-items-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-6 w-6"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6l8-3 8 3-8 3-8-3z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 10v6c0 1 4 3 8 3s8-2 8-3v-6" />
              </svg>
            </div>
            <span className="text-xl font-semibold tracking-tight">TeachTeam</span>
          </div>

          <div className="max-w-md space-y-4">
            <h2 className="text-4xl font-bold leading-tight">
              Hire the right tutors, faster.
            </h2>
            <p className="text-white/80 text-lg">
              A single place for candidates, lecturers, and admins to manage
              tutor and lab-assistant hiring end to end.
            </p>
            <ul className="space-y-2 pt-4 text-white/90">
              <Feature>Role-aware dashboards out of the box</Feature>
              <Feature>Lecturer-driven shortlisting and ranking</Feature>
              <Feature>Admin reporting and oversight</Feature>
            </ul>
          </div>

          <p className="text-sm text-white/60">
            &copy; {new Date().getFullYear()} TeachTeam
          </p>
        </div>
      </aside>

      <main className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex items-center gap-2 text-brand-700">
            <div className="h-9 w-9 rounded-lg bg-brand-600 text-white grid place-items-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6l8-3 8 3-8 3-8-3z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 10v6c0 1 4 3 8 3s8-2 8-3v-6" />
              </svg>
            </div>
            <span className="text-lg font-semibold">TeachTeam</span>
          </div>

          <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 ring-1 ring-slate-100 p-8 sm:p-10">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
              <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
            </div>
            {children}
          </div>

          <div className="mt-6 text-center text-sm text-slate-600">{footer}</div>
        </div>
      </main>
    </div>
  );
}

function Feature({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2">
      <svg
        viewBox="0 0 20 20"
        fill="currentColor"
        className="h-5 w-5 mt-0.5 text-white/80 shrink-0"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0l4-4z"
          clipRule="evenodd"
        />
      </svg>
      <span>{children}</span>
    </li>
  );
}
