import { cookies } from "next/headers";
import { Counter } from "./counter";

export default async function DestinationPage() {
  const cookieStore = await cookies();
  const visited = cookieStore.get("canary-visited");

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-6 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Destination (Canary)
        </h1>
        <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          You were successfully redirected here via a server action.
          {visited ? " Cookie was set by the canary server action." : ""}
        </p>
        <Counter />
        <a
          href="/"
          className="flex h-12 items-center justify-center rounded-full border border-solid border-black/[.08] px-5 text-base font-medium transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
        >
          Go back
        </a>
      </main>
    </div>
  );
}
