"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setCount((c) => c - 1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-lg transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          -
        </button>
        <span className="min-w-[3ch] text-center text-2xl font-semibold tabular-nums text-black dark:text-zinc-50">
          {count}
        </span>
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-lg transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900"
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={() => setCount(0)}
        className="text-sm text-zinc-500 underline transition-colors hover:text-zinc-800 dark:hover:text-zinc-300"
      >
        Reset
      </button>
    </div>
  );
}
