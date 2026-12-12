import { useState, type ReactNode } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';

const repoUrl = 'https://github.com/ByteTheCookies/CookieFarm';

// ─── Nav ──────────────────────────────────────────────────────────────────────

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-(--surface-border) bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a href="/" className="font-mono text-[15px] font-bold tracking-tight text-(--green)">
          CookieFarm
        </a>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href="/docs" className="transition-colors hover:text-foreground">
            Docs
          </a>
          <a href="/docs/server/api-reference" className="hidden transition-colors hover:text-foreground sm:inline">
            API
          </a>
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <SiGithub size={14} />
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

const installCommands = [
  { label: 'server', command: 'bash -c "$(curl -sSL cookiefarm.bytethecookies.org/install.sh)"' },
  { label: 'client', command: 'pip install cookiefarm' },
];

function Install() {
  const [copied, setCopied] = useState<string | null>(null);

  return (
    <div className="divide-y divide-(--surface-border) rounded-lg border border-(--surface-border) bg-(--surface) font-mono text-[13px]">
      {installCommands.map(({ label, command }) => (
        <div key={label} className="flex items-center gap-3 py-2.5 ps-4 pe-2">
          <span className="w-12 shrink-0 text-muted-foreground">{label}</span>
          <code className="min-w-0 flex-1 truncate text-foreground" title={command}>
            {command}
          </code>
          <button
            type="button"
            aria-label={`Copy ${label} install command`}
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-(--surface-raised) hover:text-foreground"
            onClick={() => {
              void navigator.clipboard.writeText(command);
              setCopied(label);
              setTimeout(() => setCopied(null), 1500);
            }}
          >
            {copied === label ? <Check size={14} /> : <Copy size={14} />}
          </button>
        </div>
      ))}
    </div>
  );
}

const screens = [
  { id: 'dashboard', label: 'Dashboard', image: '/carousel/dashboard.png' },
  { id: 'flags', label: 'Flags', image: '/carousel/flags.png' },
  { id: 'charts', label: 'Charts', image: '/carousel/charts.png' },
  { id: 'config', label: 'Config', image: '/carousel/config.png' },
];

function Screens() {
  const [active, setActive] = useState(screens[0].id);

  return (
    <figure>
      <div className="mb-3 flex gap-1" role="tablist" aria-label="Dashboard views">
        {screens.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={active === s.id}
            onClick={() => setActive(s.id)}
            className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground aria-selected:bg-(--surface-raised) aria-selected:text-foreground"
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="relative aspect-video overflow-hidden rounded-lg border border-(--surface-border) bg-(--surface)">
        {screens.map((s, i) => (
          <img
            key={s.id}
            src={s.image}
            alt={`CookieFarm dashboard, ${s.label} view`}
            loading={i === 0 ? 'eager' : 'lazy'}
            className="absolute inset-0 size-full object-cover object-top"
            hidden={active !== s.id}
          />
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        The dashboard ships with the server: flag status, charts, live config and uploaded exploits.
      </figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 md:pt-28">
      <p className="mb-5 font-mono text-sm text-(--green)">Exploit farm for Attack/Defense CTFs</p>
      <h1 className="mb-6 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-balance md:text-6xl">
        Run every exploit against every team, every tick.
      </h1>
      <p className="mb-10 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
        You write one Python function per service. CookieFarm runs it against the whole game, collects the flags and
        submits them to the checker in batches, while you move on to the next service.
      </p>

      <div className="mb-16 grid gap-6 lg:grid-cols-[auto_1fr] lg:items-center">
        <div className="flex flex-wrap gap-3">
          <a
            href="/docs/getting-started/quick-start"
            className="inline-flex items-center gap-2 rounded-md bg-(--green) px-4 py-2.5 text-sm font-medium text-(--primary-foreground) transition-colors hover:bg-(--green-glow)"
          >
            Quick start
            <ArrowRight size={14} />
          </a>
          <a
            href="/docs"
            className="inline-flex items-center rounded-md border border-(--surface-border) px-4 py-2.5 text-sm font-medium transition-colors hover:bg-(--surface-raised)"
          >
            Documentation
          </a>
        </div>
        <div className="max-w-xl lg:justify-self-end lg:w-full">
          <Install />
        </div>
      </div>

      <Screens />
    </section>
  );
}

// ─── How a round works ────────────────────────────────────────────────────────

const steps: { title: string; command: string; body: ReactNode; href: string }[] = [
  {
    title: 'Write',
    command: 'ckc exploit create -n notes',
    body: 'Creates a template with one function. It gets the target IP, port, service name and the flag IDs for that team.',
    href: '/docs/exploits/creating',
  },
  {
    title: 'Test',
    command: 'ckc exploit test -e notes -n NotesService',
    body: 'Runs it once against the NOP team, so you see its output before it touches anyone else.',
    href: '/docs/exploits/running',
  },
  {
    title: 'Run',
    command: 'ckc exploit run -e notes -n NotesService -t 60 -W 20',
    body: 'Runs it every 60 seconds against every team, 20 targets at a time. Flags stream to the server over TCP.',
    href: '/docs/exploits/running',
  },
  {
    title: 'Submit',
    command: 'cks',
    body: 'The server drops duplicates, sends flags to the checker in batches and records ACCEPTED or DENIED for each.',
    href: '/docs/architecture/flag-pipeline',
  },
];

function Round() {
  return (
    <section className="border-t border-(--surface-border)">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-3 text-2xl font-semibold tracking-tight md:text-3xl">How a round works</h2>
        <p className="mb-12 max-w-2xl text-muted-foreground">
          <code className="font-mono text-sm text-foreground">ckc</code> runs your exploits,{' '}
          <code className="font-mono text-sm text-foreground">cks</code> collects and submits the flags.
        </p>
        <ol className="grid gap-px overflow-hidden rounded-lg border border-(--surface-border) bg-(--surface-border) md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-col bg-background p-6">
              <span className="mb-4 font-mono text-xs text-muted-foreground">0{i + 1}</span>
              <h3 className="mb-2 font-medium">{s.title}</h3>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              <code className="mb-4 block overflow-x-auto rounded-md bg-(--surface) px-3 py-2 font-mono text-xs whitespace-nowrap text-foreground">
                {s.command}
              </code>
              <a href={s.href} className="text-sm text-(--green) hover:underline">
                Read more
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ─── Exploit code ─────────────────────────────────────────────────────────────

function Exploit({ code }: { code: ReactNode }) {
  return (
    <section className="border-t border-(--surface-border)">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[2fr_3fr] lg:items-start">
        <div>
          <h2 className="mb-4 text-2xl font-semibold tracking-tight md:text-3xl">An exploit is a function</h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Decorate it with <code className="font-mono text-sm text-foreground">@exploit_manager</code> and print
              what you find. Anything in the output that matches the game&apos;s flag regex is picked up; the rest is
              ignored.
            </p>
            <p>
              The runtime handles the list of targets, the worker threads, the flag IDs and the timing between rounds. If a library is not
              thread-safe, such as Sage, add <code className="font-mono text-sm text-foreground">--process_mode</code>{' '}
              to run workers as processes.
            </p>
          </div>
        </div>
        <div className="min-w-0 overflow-hidden rounded-lg border border-(--surface-border) bg-(--surface)">
          <div className="border-b border-(--surface-border) px-4 py-2.5 font-mono text-xs text-muted-foreground">
            ~/.config/cookiefarm/exploits/notes.py
          </div>
          <div className="overflow-x-auto p-5 text-[13px] leading-relaxed [&_pre]:bg-transparent!">{code}</div>
        </div>
      </div>
    </section>
  );
}

// ─── Details ──────────────────────────────────────────────────────────────────

const details = [
  {
    term: 'Flag transport',
    body: 'CKP, a small binary protocol over TCP on port 7777. Pass -S to fall back to plain HTTP.',
    href: '/docs/architecture/flag-pipeline',
  },
  {
    term: 'Duplicates',
    body: 'The flag itself is the primary key in SQLite, so a flag captured twice is stored and submitted once.',
    href: '/docs/server/overview',
  },
  {
    term: 'Checker protocols',
    body: 'Submission goes through a Go plugin. Write one for your game in a single function.',
    href: '/docs/server/protocol-development',
  },
  {
    term: 'Flag IDs',
    body: 'flagids_format describes where flag IDs sit in the game’s JSON, so each exploit only gets those of its target.',
    href: '/docs/server/configuration',
  },
  {
    term: 'Live config',
    body: 'Change tick time, regex or services from the dashboard. Connected clients receive the new config at once.',
    href: '/docs/dashboard/config-management',
  },
  {
    term: 'Exploit history',
    body: 'Upload exploits to the dashboard to keep every version and share them with the team.',
    href: '/docs/dashboard/exploit-management',
  },
];

function Details() {
  return (
    <section className="border-t border-(--surface-border)">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-12 text-2xl font-semibold tracking-tight md:text-3xl">Details that matter during a game</h2>
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((d) => (
            <div key={d.term} className="border-t border-(--surface-border) pt-5">
              <dt className="mb-2 font-medium">
                <a href={d.href} className="hover:text-(--green)">
                  {d.term}
                </a>
              </dt>
              <dd className="text-sm leading-relaxed text-muted-foreground">{d.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-(--surface-border)">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-mono font-bold text-(--green)">CookieFarm</span> · GPL-3.0 · made by{' '}
          <a href="https://github.com/ByteTheCookies" className="text-foreground hover:text-(--green)">
            ByteTheCookies
          </a>
        </p>
        <nav className="flex gap-6">
          <a href="/docs/getting-started/quick-start" className="hover:text-foreground">
            Quick start
          </a>
          <a href="/docs/faq" className="hover:text-foreground">
            FAQ
          </a>
          <a href={repoUrl} className="hover:text-foreground">
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

/** `code` is the highlighted exploit example, rendered by Astro */
export default function Landing({ code }: { code: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main>
        <Hero />
        <Round />
        <Exploit code={code} />
        <Details />
      </main>
      <Footer />
    </div>
  );
}
