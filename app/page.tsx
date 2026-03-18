import { navigateToDestination } from "./actions";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-8 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Canary Skew Protection Repro
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Click the button below to trigger a server action that calls{" "}
          <code className="rounded bg-zinc-200 px-1.5 py-0.5 text-sm dark:bg-zinc-800">
            redirect()
          </code>
          . On canary deployments with skew protection, this may cause the page
          to freeze instead of redirecting.
        </p>
        <form action={navigateToDestination}>
          <button
            type="submit"
            className="flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-8 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
          >
            Redirect via Server Action
          </button>
        </form>
        <div className="max-w-md rounded-lg border border-zinc-200 p-4 text-left text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          <p className="mb-2 font-semibold text-zinc-800 dark:text-zinc-200">
            How to reproduce:
          </p>
          <ol className="list-inside list-decimal space-y-1">
            <li>Deploy this app to Vercel</li>
            <li>Set up a canary deployment at 0% traffic</li>
            <li>
              Visit with <code className="text-xs">?vcrrForceCanary=true</code> to
              force canary
            </li>
            <li>Click the redirect button above</li>
            <li>Observe: page freezes instead of redirecting</li>
          </ol>
        </div>
      </main>
    </div>
  );
}
