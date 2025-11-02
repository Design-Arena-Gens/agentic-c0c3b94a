import Link from "next/link";

const LOVABLE_PROJECT_URL =
  "https://lovable.dev/projects/1b4afbf4-9a33-44c5-8729-12137c6bf0da";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-zinc-100 dark:from-black dark:to-zinc-900">
      <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center gap-10 px-6 py-24 sm:px-12">
        <header className="flex w-full items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Agentic Demo
          </h1>
          <nav className="flex items-center gap-3 text-sm">
            <Link
              href="/api/status"
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              API Status
            </Link>
            <a
              href={LOVABLE_PROJECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-zinc-900 px-3 py-1.5 text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              View Lovable Project
            </a>
          </nav>
        </header>

        <section className="mt-6 w-full rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Ship to Vercel in minutes
          </h2>
          <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
            This Next.js app is ready for production on Vercel. Explore the
            linked Lovable project, hit the health endpoint, and deploy.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Card
              title="Lovable Project"
              description="Open the source project referenced by this demo."
              href={LOVABLE_PROJECT_URL}
            />
            <Card
              title="Health Check API"
              description="GET /api/status returns deployment and time info."
              href="/api/status"
            />
          </div>
        </section>

        <footer className="mt-auto w-full text-center text-sm text-zinc-500 dark:text-zinc-400">
          Deployed to Vercel at <code>agentic-c0c3b94a.vercel.app</code>
        </footer>
      </main>
    </div>
  );
}

function Card({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group block rounded-xl border border-zinc-200 p-5 transition hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
    >
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
        {title}
      </h3>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
      <span className="mt-3 inline-block text-sm text-zinc-900 underline decoration-zinc-300 decoration-2 underline-offset-4 transition group-hover:decoration-zinc-500 dark:text-zinc-100 dark:decoration-zinc-700 dark:group-hover:decoration-zinc-500">
        Open
      </span>
    </a>
  );
}
