/**
 * PrivacyPolicy — ExamNexa
 *
 * Self-contained page component. No dependencies beyond Tailwind CSS.
 *
 * Route: /privacy-policy
 * NOTE: Renders WITHOUT site Header/Footer — standalone page linked from
 *       Google Play Console and in-app Privacy Policy screen.
 */

const SECTIONS = [
  {
    id: 'information',
    heading: '1. Information we collect',
    body: [
      { kind: 'lead', text: 'Information you provide' },
      {
        kind: 'list',
        items: [
          'Email address — used as your account identifier and to send one-time verification codes for passwordless sign-in.',
          'Mobile number — collected when you complete your profile.',
          'Profile details — full name, gender, and education level.',
          'Exam category — the exam you are preparing for. This is a device preference and is not part of your account.',
        ],
      },
      { kind: 'lead', text: 'Information collected as you use the app' },
      {
        kind: 'list',
        items: [
          'Mock test activity — the tests you attempt, your answers, scores, and percentages.',
          'Result history — your past results, so you can review your progress over time.',
          'App preferences — your theme (light or dark) choice, stored on your device.',
        ],
      },
      {
        kind: 'p',
        text: 'We do not collect your precise location, contacts, photos, microphone or camera data, or advertising identifiers. The app requests no device permissions.',
      },
    ],
  },
  {
    id: 'usage',
    heading: '2. How we use your information',
    body: [
      {
        kind: 'list',
        items: [
          'To create and authenticate your account and deliver one-time verification codes.',
          'To deliver courses, mock tests, and your results.',
          'To remember your exam category and theme preferences on your device.',
          'To respond to your questions and support requests.',
          'To understand how the app is used so we can improve it.',
        ],
      },
    ],
  },
  {
    id: 'storage',
    heading: '3. How we store and protect it',
    body: [
      {
        kind: 'list',
        items: [
          'Account and test data is stored on our backend servers and is associated with your user account.',
          "Your session tokens are stored in your device's encrypted secure storage (the Android Keystore-backed store on Android), not in plain text.",
          "Your theme and exam category are kept in the app's local storage on your device only.",
          'All communication between the app and our servers is encrypted in transit using HTTPS/TLS.',
          'We use reasonable administrative and technical measures to protect your information, but no method of transmission or storage is completely secure.',
        ],
      },
    ],
  },
  {
    id: 'sharing',
    heading: '4. Third parties and sharing',
    body: [
      {
        kind: 'list',
        items: [
          'Service providers — we use a backend hosting/API provider to store account and test data. It processes data on our behalf and under our instructions.',
          'We do not sell or rent your personal information to anyone.',
          'We may disclose information where required by law, regulation, or valid legal process.',
          "The app is distributed through Google Play. Google's own privacy practices apply to the store service itself; this policy covers the data the app handles.",
        ],
      },
    ],
  },
  {
    id: 'retention',
    heading: '5. Data retention',
    body: [
      { kind: 'lead', text: 'Account data — kept while your account is active.' },
      {
        kind: 'p',
        text: 'Test results — retained so you can review your progress over time.',
      },
      {
        kind: 'p',
        text: 'If you ask us to delete your account, we remove your profile and test history from our active systems within 30 days, except where we are required to retain information for legal or legitimate business reasons.',
      },
    ],
  },
  {
    id: 'rights',
    heading: '6. Your rights and choices',
    body: [
      {
        kind: 'list',
        items: [
          'You can view your details any time on the Profile screen in the app.',
          'You can email us to correct your information, close your account, or request deletion of your personal data.',
          'We will respond to requests within a reasonable time.',
        ],
      },
    ],
  },
  {
    id: 'children',
    heading: "7. Children's privacy",
    body: [
      {
        kind: 'p',
        text: 'ExamNexa is intended for exam aspirants. We do not knowingly collect personal information from children under 13. If you believe a child has provided us personal information, contact us and we will delete it.',
      },
    ],
  },
  {
    id: 'changes',
    heading: '8. Changes to this policy',
    body: [
      {
        kind: 'p',
        text: 'We may update this policy from time to time. The current version is always available at this URL and from the Privacy Policy screen inside the app. We will notify you of material changes through the app.',
      },
    ],
  },
  {
    id: 'contact',
    heading: '9. Contact us',
    body: [
      {
        kind: 'list',
        items: [
          'Email: Examnexa2@gmail.com',
          'Developer: ExamNexa',
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Block renderer                                                       */
/* ------------------------------------------------------------------ */

function Block({ block }) {
  if (block.kind === 'lead') {
    return (
      <p className="mt-4 text-sm font-semibold text-slate-800 sm:text-base">
        {block.text}
      </p>
    );
  }

  if (block.kind === 'list') {
    return (
      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  return (
    <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
      {block.text}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased">
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">

        {/* Brand */}
        <div className="mb-6">
          <span className="text-xl font-extrabold tracking-tight text-blue-600">
            Exam<span className="text-slate-800">Nexa</span>
          </span>
        </div>

        {/* Page header */}
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Effective date: 15 November 2026
          </p>
        </header>

        {/* Table of contents */}
        <nav
          aria-label="Table of contents"
          className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            On this page
          </p>
          <ul className="mt-3 grid gap-1 sm:grid-cols-2 sm:gap-x-6">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-sm text-slate-600 underline-offset-2 transition-colors hover:text-blue-600 hover:underline"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sections */}
        <main className="mt-8">
          {SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-6 border-b border-slate-200 pb-8 pt-2 sm:pt-4"
            >
              <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
                {section.heading}
              </h2>
              {section.body.map((block, index) => (
                <Block key={index} block={block} />
              ))}
            </section>
          ))}
        </main>

        {/* Footer */}
        <footer className="pt-8 text-sm text-slate-500">
          <p>
            Questions about this policy? Email{' '}
            <a
              href="mailto:Examnexa2@gmail.com"
              className="font-medium text-blue-600 underline-offset-2 hover:underline"
            >
              Examnexa2@gmail.com
            </a>
            .
          </p>
        </footer>
      </div>
    </div>
  );
}
