import { useState } from 'react';

/**
 * DeleteAccount — self-contained "delete my data" page for ExamNexa.
 *
 * This is the link you put in Google Play Console → Data safety →
 * "User data can be deleted" / deletion URL. It lets a user prove ownership
 * of their email with a one-time code and then delete their account.
 *
 * The whole API lives in this file so it can be dropped into another project
 * unchanged — only the constants at the top should need editing.
 *
 * Route: /delete-account
 * NOTE: This page renders WITHOUT the site Header/Footer intentionally —
 *       it is a standalone page linked from Google Play Console.
 */

/* ------------------------------------------------------------------ */
/* Configuration                                                       */
/* ------------------------------------------------------------------ */

const API_BASE_URL = 'https://api.examnexa.net/api/v1';

const SEND_OTP_PATH    = '/auth/send-otp';
const VERIFY_OTP_PATH  = '/auth/verify-otp';
const DELETE_ACCOUNT_PATH   = '/users/me';
const DELETE_ACCOUNT_METHOD = 'DELETE';

const SUPPORT_EMAIL = 'Examnexa2@gmail.com';

/* ------------------------------------------------------------------ */
/* API helper                                                          */
/* ------------------------------------------------------------------ */

async function apiRequest(path, { method = 'GET', body, token } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok || !payload?.success) {
    throw new Error(payload?.message ?? 'Something went wrong. Please try again.');
  }

  return payload.data;
}

/* ------------------------------------------------------------------ */
/* Small presentational pieces                                         */
/* ------------------------------------------------------------------ */

function StepIndicator({ step }) {
  const steps = ['Email', 'Code', 'Done'];
  const active = step === 'done' ? 2 : step === 'code' ? 1 : 0;

  return (
    <ol className="flex items-center gap-2 text-xs font-medium text-slate-500">
      {steps.map((label, index) => (
        <li key={label} className="flex items-center gap-2">
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition-colors ${
              index <= active
                ? 'bg-blue-600 text-white'
                : 'bg-slate-200 text-slate-500'
            }`}
          >
            {index + 1}
          </span>
          <span className={index <= active ? 'text-slate-800 font-semibold' : ''}>
            {label}
          </span>
          {index < steps.length - 1 && (
            <span
              className={`h-px w-6 transition-colors ${
                index < active ? 'bg-blue-400' : 'bg-slate-200'
              }`}
            />
          )}
        </li>
      ))}
    </ol>
  );
}

const inputClass =
  'mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

const labelClass = 'block text-sm font-semibold text-slate-800';

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function DeleteAccount() {
  const [step, setStep]   = useState('email'); // 'email' | 'code' | 'done'
  const [email, setEmail] = useState('');
  const [code, setCode]   = useState('');
  const [busy, setBusy]   = useState(false);
  const [error, setError] = useState('');

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const codeValid  = /^\d{6}$/.test(code.trim());

  /* Send OTP -------------------------------------------------------- */
  async function sendCode(event) {
    event?.preventDefault();
    if (!emailValid || busy) return;

    setError('');
    setBusy(true);
    try {
      await apiRequest(SEND_OTP_PATH, {
        method: 'POST',
        body: { identifier: email.trim(), channel: 'EMAIL' },
      });
      setStep('code');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  /* Verify OTP → Delete --------------------------------------------- */
  async function deleteAccount(event) {
    event.preventDefault();
    if (!codeValid || busy) return;

    setError('');
    setBusy(true);
    try {
      // 1. Verify the code — proves the user owns the email.
      const session = await apiRequest(VERIFY_OTP_PATH, {
        method: 'POST',
        body: { identifier: email.trim(), channel: 'EMAIL', otp: code.trim() },
      });

      if (session?.registrationRequired || !session?.accessToken) {
        throw new Error('No account is registered with this email address.');
      }

      // 2. Delete the account and all its data.
      await apiRequest(DELETE_ACCOUNT_PATH, {
        method: DELETE_ACCOUNT_METHOD,
        token: session.accessToken,
      });

      setStep('done');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  /* Render ---------------------------------------------------------- */
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased">
      <div className="mx-auto w-full max-w-md px-4 py-10 sm:py-16">

        {/* Logo / Brand */}
        <div className="mb-6 text-center">
          <span className="text-2xl font-extrabold tracking-tight text-blue-600">
            Exam<span className="text-slate-800">Nexa</span>
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <StepIndicator step={step} />

          {/* ---- DONE STATE ---- */}
          {step === 'done' ? (
            <div className="mt-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl">
                ✓
              </div>
              <h1 className="mt-4 text-2xl font-bold text-slate-900">Account deleted</h1>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                The account for{' '}
                <span className="font-semibold text-slate-800">{email}</span> —
                including its profile and test history — has been removed from our
                active systems. It can take up to&nbsp;30&nbsp;days to finish
                propagating across all backups.
              </p>
              <p className="mt-4 text-sm text-slate-500">
                Something wrong? Email{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-medium text-blue-600 hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </div>

          ) : (
            <>
              <h1 className="mt-6 text-2xl font-bold text-slate-900">
                Delete your account
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Enter your account email and we will send a one-time code to
                prove it is yours. Once verified, your account, profile and test
                history will be permanently deleted.
              </p>

              {/* Warning banner */}
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                <strong className="font-semibold">This cannot be undone.</strong>{' '}
                Your test results and progress will be removed permanently.
              </div>

              {/* ---- EMAIL STEP ---- */}
              {step === 'email' && (
                <form onSubmit={sendCode} className="mt-6" noValidate>
                  <label htmlFor="email" className={labelClass}>
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />

                  <button
                    type="submit"
                    disabled={!emailValid || busy}
                    className="mt-5 w-full rounded-xl bg-blue-600 px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    {busy ? 'Sending code…' : 'Send verification code'}
                  </button>
                </form>
              )}

              {/* ---- CODE STEP ---- */}
              {step === 'code' && (
                <form onSubmit={deleteAccount} className="mt-6" noValidate>
                  <label htmlFor="code" className={labelClass}>
                    Verification code
                  </label>
                  <input
                    id="code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="6-digit code"
                    maxLength={6}
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                    className={`${inputClass} tracking-[0.4em]`}
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    Sent to{' '}
                    <span className="font-medium text-slate-700">{email}</span>.
                    Check spam if it has not arrived.
                  </p>

                  <button
                    type="submit"
                    disabled={!codeValid || busy}
                    className="mt-5 w-full rounded-xl bg-red-600 px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    {busy ? 'Deleting…' : 'Delete my account'}
                  </button>

                  <div className="mt-4 flex items-center justify-between text-sm">
                    <button
                      type="button"
                      onClick={() => {
                        setStep('email');
                        setCode('');
                        setError('');
                      }}
                      className="font-medium text-slate-600 hover:underline"
                    >
                      ← Use a different email
                    </button>
                    <button
                      type="button"
                      onClick={sendCode}
                      disabled={busy}
                      className="font-medium text-blue-600 hover:underline disabled:text-slate-400"
                    >
                      Resend code
                    </button>
                  </div>
                </form>
              )}

              {/* Error message */}
              {error && (
                <p className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700">
                  {error}
                </p>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs leading-5 text-slate-400">
          ExamNexa · Account deletion request ·{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:underline">
            {SUPPORT_EMAIL}
          </a>
        </p>
      </div>
    </div>
  );
}
